# StonkBell Worker

Cloudflare Worker proxy for the Coinbase Tokenized Stocks API, built for the
StonkBell — Base Stocks Maxxing (Meme track) submission.

## Why a proxy?

The Tokenized Stocks API (`https://api.coinbase.com/v1/tokenized-stocks`) is
public, read-only, and needs **no API key** — but it sends **no CORS header**,
so a browser site cannot call it directly. This Worker sits in front of it,
adds `Access-Control-Allow-Origin: *`, caches responses for 5 minutes, and
returns a slimmed payload. No secrets are used or stored anywhere.

## Endpoints

| Method | Path | Description |
|--------|------|-------------|
| GET | `/health` | Liveness check, returns `{ "ok": true }` |
| GET | `/api/stocks` | Full slimmed token list (478 tokens at last snapshot) |
| GET | `/api/stocks/:ticker` | Single ticker metadata, e.g. `/api/stocks/NVDAc` |
| GET | `/api/stock-of-day?date=YYYY-MM-DD` | Stock of the Day for Dec 6–12, 2026, enriched with live data when available |

### Example — `GET /api/stock-of-day?date=2026-12-06`

```json
{
  "date": "2026-12-06",
  "ticker": "NVDAc",
  "company": "NVIDIA Corporation",
  "fact": "NVIDIA designs graphics processing units (GPUs) and AI computing platforms used in data centers, gaming, and professional visualization.",
  "contract_address": "0xb20000000000000000000078ee7ce2fE4908108C",
  "decimals": 8,
  "multiplier": 1.0005379395763694,
  "nav_price": 136.34330502,
  "nav_price_updated_at": "2026-12-04T22:21:16Z",
  "icon_url": "https://metadata.coinbase.com/equity_icons/...",
  "source": "live"
}
```

`source` is `"live"` when the entry was enriched from the API and `"static"`
when the API was unreachable and the verified snapshot values were used.
NAV values change over time; the static values in
`data/stock-of-the-day.json` are a snapshot verified on 2026-12-05.

### Example — `GET /api/stocks/NVDAc`

```json
{
  "symbol": "NVDAc",
  "name": "NVIDIA Corporation",
  "contract_address": "0xb20000000000000000000078ee7ce2fE4908108C",
  "decimals": 8,
  "multiplier": 1.0005379395763694,
  "nav_price": 136.34330502,
  "nav_price_updated_at": "2026-12-04T22:21:16Z",
  "icon_url": "https://metadata.coinbase.com/equity_icons/..."
}
```

## Stock of the Day rotation (Dec 6–12, 2026)

| Date | Ticker | Company |
|------|--------|---------|
| 2026-12-06 | NVDAc | NVIDIA Corporation |
| 2026-12-07 | TSLAc | Tesla Inc. |
| 2026-12-08 | AAPLc | Apple Inc. |
| 2026-12-09 | GOOGLc | Alphabet Inc. |
| 2026-12-10 | MSFTc | Microsoft Corporation |
| 2026-12-11 | AMZNc | Amazon.com Inc. |
| 2026-12-12 | METAc | Meta Platforms Inc. |

All 7 tickers were verified against the live API on 2026-12-05. **None were
missing.** Contract addresses, decimals, and multipliers are recorded in
`data/stock-of-the-day.json`.

## Data files

- `data/stocks-snapshot.json` — slimmed snapshot of the full token list
  (478 tokens), generated from a real API call on **2026-12-04T22:31:43Z**.
  Frontend fallback if the API is down.
- `data/stock-of-the-day.json` — rotation + one verified English fact per
  ticker + verified contract data.

## Local development

```bash
cd worker
npm install
npm run dev        # starts wrangler dev on http://localhost:8787
curl http://localhost:8787/health
curl "http://localhost:8787/api/stock-of-day?date=2026-12-06"
```

## Deploy (free tier, no payment)

Requires a free Cloudflare account login — one-time, interactive:

```bash
cd worker
npx wrangler login          # opens the browser once to authorize
npx wrangler deploy         # deploys to https://stonkbell.<your-subdomain>.workers.dev
```

Notes:

- The free Workers plan includes the `*.workers.dev` subdomain at no cost.
- `wrangler deploy` with no login fails with an auth error — that is the
  only blocker; the code itself is deploy-ready.
- No secrets, bindings, or environment variables are needed.

## Files

```
worker/
├── wrangler.toml              # Worker config (name: stonkbell)
├── package.json
├── src/
│   └── index.js               # Worker source (all endpoints, CORS, 5-min cache)
├── data/
│   ├── stocks-snapshot.json   # Full-list fallback snapshot (2026-12-04)
│   └── stock-of-the-day.json  # Rotation + verified facts + contract data
└── README.md
```
