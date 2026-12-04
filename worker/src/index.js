// StonkBell Worker — Cloudflare Worker proxy for the Coinbase Tokenized Stocks API.
// The upstream API is public and read-only (no API key), but it sends no CORS
// header, so browsers cannot call it directly. This Worker adds CORS, caches
// responses for 5 minutes, and returns a slimmed payload.
//
// Endpoints:
//   GET /health                              -> { ok: true }
//   GET /api/stocks                         -> full slimmed token list
//   GET /api/stocks/:ticker                 -> single ticker metadata
//   GET /api/stock-of-day?date=YYYY-MM-DD  -> Stock of the Day for that date
//
// No secrets are used or exposed anywhere in this Worker.

import stockOfDayData from "../data/stock-of-the-day.json";

const UPSTREAM_BASE = "https://api.coinbase.com/v1/tokenized-stocks";
const PAGE_SIZE = 500;
const CACHE_TTL_SECONDS = 300; // 5 minutes

// Stock of the Day rotation, Dec 6-12, 2026. Source of truth lives in
// data/stock-of-the-day.json (verified against the live API on 2026-12-05).
const ROTATION = new Map(
  stockOfDayData.rotation.map((entry) => [entry.date, entry])
);
const ROTATION_DATES = [...ROTATION.keys()].sort();

const CORS_HEADERS = {
  "Access-Control-Allow-Origin": "*",
  "Access-Control-Allow-Methods": "GET, OPTIONS",
  "Access-Control-Allow-Headers": "Content-Type",
  "Access-Control-Max-Age": "86400",
};

function jsonResponse(data, status = 200, cacheControl = null) {
  const headers = { "Content-Type": "application/json", ...CORS_HEADERS };
  if (cacheControl) headers["Cache-Control"] = cacheControl;
  return new Response(JSON.stringify(data), { status, headers });
}

function errorResponse(message, status, extra = {}) {
  return jsonResponse({ error: message, ...extra }, status);
}

// Keep only the fields the frontend needs.
function slimToken(token) {
  return {
    symbol: token.symbol ?? null,
    name: token.name ?? null,
    contract_address: token.contract_address ?? null,
    decimals: token.decimals ?? null,
    multiplier: token.multiplier ?? null,
    nav_price: token.nav_price ?? null,
    nav_price_updated_at: token.nav_price_updated_at ?? null,
    icon_url: token.icon_url ?? null,
  };
}

// Fetch every page of the upstream list endpoint and return slimmed tokens.
async function fetchAllStocksFromUpstream() {
  const stocks = [];
  let pageToken = null;

  do {
    const url = new URL(UPSTREAM_BASE);
    url.searchParams.set("page_size", String(PAGE_SIZE));
    if (pageToken) url.searchParams.set("page_token", pageToken);

    const res = await fetch(url.toString(), {
      headers: { Accept: "application/json" },
    });
    if (!res.ok) {
      throw new Error(`Upstream API returned HTTP ${res.status}`);
    }
    const data = await res.json();
    for (const token of data.tokens ?? []) {
      stocks.push(slimToken(token));
    }
    pageToken = data.next_page_token ?? null;
  } while (pageToken);

  return stocks;
}

// Fetch the stock list through the Cache API so the upstream API is hit at
// most once every 5 minutes, no matter how many endpoints are called.
async function getStocksCached(ctx) {
  const cache = caches.default;
  const cacheKey = new Request(
    "https://stonkbell.internal/api/stocks",
    { method: "GET" }
  );
  const cached = await cache.match(cacheKey);
  if (cached) return cached.json();

  const stocks = await fetchAllStocksFromUpstream();
  const payload = {
    updated_at: new Date().toISOString(),
    count: stocks.length,
    stocks,
  };
  const response = new Response(JSON.stringify(payload), {
    headers: {
      "Content-Type": "application/json",
      "Cache-Control": `public, max-age=${CACHE_TTL_SECONDS}`,
    },
  });
  // Store a clone in the cache without blocking the response.
  ctx.waitUntil(cache.put(cacheKey, response.clone()));
  return payload;
}

function handleHealth() {
  return jsonResponse({ ok: true });
}

async function handleStocks(ctx) {
  try {
    const payload = await getStocksCached(ctx);
    return jsonResponse(payload, 200, `public, max-age=${CACHE_TTL_SECONDS}`);
  } catch (err) {
    return errorResponse(`Failed to fetch stock list: ${err.message}`, 502);
  }
}

async function handleSingleStock(ctx, ticker) {
  const symbol = ticker.toUpperCase();
  try {
    const { stocks } = await getStocksCached(ctx);
    const stock = stocks.find((s) => s.symbol === symbol);
    if (!stock) {
      return errorResponse(`Ticker ${symbol} not found`, 404, { ticker: symbol });
    }
    return jsonResponse(stock, 200, `public, max-age=${CACHE_TTL_SECONDS}`);
  } catch (err) {
    return errorResponse(`Failed to fetch stock data: ${err.message}`, 502);
  }
}

async function handleStockOfDay(ctx, request) {
  const url = new URL(request.url);
  const date = url.searchParams.get("date") ?? new Date().toISOString().slice(0, 10);

  if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) {
    return errorResponse("Query parameter 'date' must be YYYY-MM-DD", 400, { date });
  }

  const entry = ROTATION.get(date);
  if (!entry) {
    return errorResponse("No Stock of the Day for this date", 404, {
      date,
      valid_range: [`${ROTATION_DATES[0]}`, `${ROTATION_DATES[ROTATION_DATES.length - 1]}`],
      available_dates: ROTATION_DATES,
    });
  }

  // Enrich the static entry with live API data when available; fall back to
  // the verified static values when the API is down or the ticker is missing.
  let enriched = { ...entry, source: "static" };
  try {
    const { stocks } = await getStocksCached(ctx);
    const live = stocks.find((s) => s.symbol === entry.ticker);
    if (live) {
      enriched = {
        ...entry,
        contract_address: live.contract_address ?? entry.contract_address,
        decimals: live.decimals ?? entry.decimals,
        multiplier: live.multiplier ?? entry.multiplier,
        nav_price: live.nav_price ?? entry.nav_price,
        nav_price_updated_at: live.nav_price_updated_at ?? entry.nav_price_updated_at,
        icon_url: live.icon_url ?? entry.icon_url,
        source: "live",
      };
    }
  } catch {
    // Live enrichment failed — the static fallback below is still returned.
  }

  return jsonResponse(enriched, 200, `public, max-age=${CACHE_TTL_SECONDS}`);
}

export default {
  async fetch(request, env, ctx) {
    // CORS preflight.
    if (request.method === "OPTIONS") {
      return new Response(null, { status: 204, headers: CORS_HEADERS });
    }
    if (request.method !== "GET") {
      return errorResponse("Method not allowed", 405);
    }

    const url = new URL(request.url);
    const path = url.pathname.replace(/\/+$/, "") || "/";

    if (path === "/health") return handleHealth();
    if (path === "/api/stocks") return handleStocks(ctx);

    const singleMatch = path.match(/^\/api\/stocks\/([A-Za-z0-9]+)$/);
    if (singleMatch) return handleSingleStock(ctx, singleMatch[1]);

    if (path === "/api/stock-of-day") return handleStockOfDay(ctx, request);

    return errorResponse("Not found", 404, {
      endpoints: [
        "GET /health",
        "GET /api/stocks",
        "GET /api/stocks/:ticker",
        "GET /api/stock-of-day?date=YYYY-MM-DD",
      ],
    });
  },
};
