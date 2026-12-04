// Stock of the Day card — name, ticker, NAV reference (labelled as a
// reference, never a live price), one fact, short contract address.
import { shortAddress, BASE_SEPOLIA_EXPLORER } from '../lib/config'
import { formatNav } from '../lib/stockOfDay'

export function StockOfDayCard({ stock, source, live, onMakeMeme }) {
  if (!stock) {
    return (
      <section className="rounded-3xl border border-line bg-panel p-5">
        <p className="text-sm text-muted">Loading Stock of the Day…</p>
      </section>
    )
  }
  const tokenAddress = stock.contract_address
  const basescanToken = `https://basescan.org/token/${tokenAddress}`
  return (
    <section className="overflow-hidden rounded-3xl border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line bg-panel2 px-5 py-3">
        <p className="whitespace-nowrap text-[11px] font-bold tracking-[0.18em] text-neon sm:text-xs">STOCK OF THE DAY</p>
        <span className="whitespace-nowrap rounded-full border border-line bg-ink px-2.5 py-1 text-[11px] font-semibold text-muted">
          {live ? 'Live via Worker proxy' : 'Static rotation · Dec 6–12'}
        </span>
      </div>

      <div className="p-5 sm:p-6">
        <div className="flex items-start justify-between gap-4">
          <div className="min-w-0">
            <h2 className="font-display text-3xl font-black leading-none tracking-tight sm:text-4xl">
              {stock.company}
            </h2>
            <p className="mt-2 text-lg font-bold text-neon">{stock.ticker}</p>
          </div>
          <div className="shrink-0 rounded-2xl border border-neon/40 bg-neon/10 px-3 py-2 text-center">
            <p className="text-[10px] font-bold tracking-widest text-muted">NAV · REFERENCE</p>
            <p className="font-display text-2xl font-black leading-tight">{formatNav(stock.nav_price)}</p>
            <p className="text-[10px] font-medium text-muted">not a live price</p>
          </div>
        </div>

        <p className="mt-4 text-[15px] leading-relaxed text-[#d7e2d7]">{stock.fact}</p>

        <dl className="mt-5 space-y-2 border-t border-line pt-4 text-sm">
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Token contract (Base)</dt>
            <dd>
              <a
                href={basescanToken}
                target="_blank"
                rel="noreferrer"
                className="font-mono font-semibold text-neon underline-offset-2 hover:underline"
                title={tokenAddress}
              >
                {shortAddress(tokenAddress)}
              </a>
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Decimals / Multiplier</dt>
            <dd className="font-mono font-semibold">
              {stock.decimals ?? 8} / {stock.multiplier != null ? Number(stock.multiplier).toFixed(4) : '—'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">NAV updated</dt>
            <dd className="font-semibold">
              {stock.nav_price_updated_at ? new Date(stock.nav_price_updated_at).toUTCString().slice(0, 16) + ' UTC' : '—'}
            </dd>
          </div>
          <div className="flex items-center justify-between gap-3">
            <dt className="text-muted">Data source</dt>
            <dd className="text-right font-semibold">
              Coinbase Tokenized Stocks API
              <span className="block text-xs font-normal text-muted">via StonkBell Worker proxy</span>
            </dd>
          </div>
        </dl>

        <button
          type="button"
          onClick={onMakeMeme}
          className="mt-5 w-full rounded-2xl bg-neon px-5 py-3.5 font-display text-base font-black tracking-wide text-black transition hover:bg-[#b8ff33] active:scale-[0.99]"
        >
          MAKE TODAY&apos;S MEME →
        </button>
        <p className="mt-2 text-center text-xs text-muted">
          Free on Base Sepolia testnet. No real money, no trading.
        </p>
      </div>
    </section>
  )
}
