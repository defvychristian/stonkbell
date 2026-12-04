// Stock of the Day — data layer.
//
// Primary source: the StonkBell Worker proxy at /api/stock-of-day
// (VITE_WORKER_URL). The Worker adds CORS to the public Coinbase
// Tokenized Stocks API and caches for 5 minutes.
// Fallback 1: the static rotation bundled in ../worker/data/stock-of-the-day.json
//   (verified against the live API on 2026-12-05).
// Fallback 2: the hardcoded rotation below (same data, inlined so the app
//   still works when the Worker is not deployed yet).
//
// NAV is ALWAYS labelled "reference" — it is a Chainlink NAV reference
// value, never a live price.

import { WORKER_URL } from './config'

// Hardcoded rotation, Dec 6-12, 2026. Contract addresses, decimals,
// multipliers and NAV values verified against the live Coinbase
// Tokenized Stocks API on 2026-12-05. NAV is a snapshot and changes
// over time; the Worker enriches each entry with live data when available.
export const ROTATION = [
  {
    date: '2026-12-06',
    ticker: 'NVDAc',
    company: 'NVIDIA Corporation',
    fact: 'NVIDIA designs graphics processing units (GPUs) and AI computing platforms used in data centers, gaming, and professional visualization.',
    contract_address: '0xb20000000000000000000078ee7ce2fE4908108C',
    decimals: 8,
    multiplier: 1.0005379395763694,
    nav_price: 136.34330502,
    nav_price_updated_at: '2026-12-04T22:21:16Z',
  },
  {
    date: '2026-12-07',
    ticker: 'TSLAc',
    company: 'Tesla Inc.',
    fact: 'Tesla designs and manufactures electric vehicles, battery energy storage systems, and solar energy products.',
    contract_address: '0xb2000000000000000000001e800a7f5189430cD0',
    decimals: 8,
    multiplier: 1,
    nav_price: 412.264,
    nav_price_updated_at: '2026-12-04T20:51:32Z',
  },
  {
    date: '2026-12-08',
    ticker: 'AAPLc',
    company: 'Apple Inc.',
    fact: 'Apple designs and sells consumer electronics, software, and online services, including the iPhone, Mac, and iPad.',
    contract_address: '0xb200000000000000000000C2e324d24d7eEcd1fb',
    decimals: 8,
    multiplier: 1.0005003893019802,
    nav_price: 346.13313969,
    nav_price_updated_at: '2026-12-04T18:49:11Z',
  },
  {
    date: '2026-12-09',
    ticker: 'GOOGLc',
    company: 'Alphabet Inc.',
    fact: 'Alphabet is the parent company of Google and operates the Google search engine, YouTube, and the Android operating system.',
    contract_address: '0xb2000000000000000000002D0BA3164cc74f58B7',
    decimals: 8,
    multiplier: 1.0003771186767842,
    nav_price: 285.27181577,
    nav_price_updated_at: '2026-12-04T20:50:30Z',
  },
  {
    date: '2026-12-10',
    ticker: 'MSFTc',
    company: 'Microsoft Corporation',
    fact: 'Microsoft develops software, cloud computing services through Azure, and devices, including Windows and Microsoft 365.',
    contract_address: '0xB200000000000000000000Ab99cFa739E253872B',
    decimals: 8,
    multiplier: 1,
    nav_price: 450.1108,
    nav_price_updated_at: '2026-12-04T20:56:26Z',
  },
  {
    date: '2026-12-11',
    ticker: 'AMZNc',
    company: 'Amazon.com Inc.',
    fact: 'Amazon operates one of the world’s largest online retail marketplaces and the Amazon Web Services cloud computing platform.',
    contract_address: '0xb200000000000000000000d9192b6B456483C2E8',
    decimals: 8,
    multiplier: 1,
    nav_price: 253.76085,
    nav_price_updated_at: '2026-12-04T20:03:36Z',
  },
  {
    date: '2026-12-12',
    ticker: 'METAc',
    company: 'Meta Platforms Inc.',
    fact: 'Meta Platforms operates Facebook, Instagram, and WhatsApp, and develops virtual and augmented reality hardware.',
    contract_address: '0xb2000000000000000000008bC8786B856E61707C',
    decimals: 8,
    multiplier: 1.0003137922895982,
    nav_price: 624.3864912,
    nav_price_updated_at: '2026-12-04T20:03:59Z',
  },
]

function isoDateUTC(date) {
  return date.toISOString().slice(0, 10)
}

export function stockForDate(date = new Date()) {
  const key = isoDateUTC(date)
  const exact = ROTATION.find((s) => s.date === key)
  if (exact) return { ...exact, source: 'static-rotation' }
  // Outside Dec 6-12: cycle the rotation by day-of-year so the page
  // never renders empty. NAV is still labelled as a reference.
  const dayOfYear = Math.floor(
    (Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) -
      Date.UTC(date.getUTCFullYear(), 0, 0)) /
      86400000,
  )
  const entry = ROTATION[dayOfYear % ROTATION.length]
  return { ...entry, date: key, source: 'static-rotation' }
}

// Fetch from the Worker proxy. Returns { stock, source } or throws.
// The Worker response shape: the rotation entry plus `source: "live"` when
// enriched from the upstream API, or `source: "snapshot"` on fallback.
export async function fetchStockOfDay(date = new Date()) {
  if (!WORKER_URL) throw new Error('Worker URL not configured')
  const res = await fetch(`${WORKER_URL}/api/stock-of-day?date=${isoDateUTC(date)}`, {
    headers: { Accept: 'application/json' },
  })
  if (!res.ok) throw new Error(`Worker returned HTTP ${res.status}`)
  const data = await res.json()
  if (data.error) throw new Error(data.error)
  const stock = data.stock || data
  if (!stock || !stock.ticker) throw new Error('Worker response has no stock')
  return { stock, source: data.source || 'worker' }
}

// Best-effort load: Worker first, static rotation on any failure.
export async function loadStockOfDay(date = new Date()) {
  try {
    const live = await fetchStockOfDay(date)
    return { ...live, live: true }
  } catch {
    return { stock: stockForDate(date), source: 'static-rotation', live: false }
  }
}

export function formatNav(nav) {
  if (nav === null || nav === undefined) return '—'
  return `$${Number(nav).toFixed(2)}`
}
