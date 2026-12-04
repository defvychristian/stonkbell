// Chrome — header, disclaimer strip, footer, and the US gate modal.
// The disclaimer appears on every page (top strip + footer) and the US
// gate blocks mint / vote / check-in until the user confirms they are
// not a US resident. No US trading is enabled anywhere in this app.

import { DISCLAIMER, US_GATE_NOTICE } from '../lib/config'

export function BellLogo({ className = 'h-9 w-9' }) {
  return (
    <svg viewBox="0 0 64 64" className={className} aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#a6ff00" />
      <path
        d="M32 12c-9 0-15 7-15 16v4l-4 6h38l-4-6v-4c0-9-6-16-15-16z"
        fill="#0a0f0a"
      />
      <rect x="28" y="8" width="8" height="5" rx="2.5" fill="#0a0f0a" />
      <circle cx="32" cy="44" r="4" fill="#0a0f0a" />
      <rect x="18" y="50" width="28" height="3.5" rx="1.75" fill="#0a0f0a" />
    </svg>
  )
}

export function DisclaimerBar() {
  return (
    <div className="border-b border-line bg-[#131a13] px-4 py-2">
      <p className="mx-auto max-w-6xl text-center text-[11px] leading-relaxed text-muted sm:text-xs">
        {DISCLAIMER}
      </p>
    </div>
  )
}

export function Header({ view, onNavigate, demoMode }) {
  const tabs = [
    { id: 'home', label: 'Today' },
    { id: 'studio', label: 'Meme Studio' },
    { id: 'board', label: 'Leaderboard' },
  ]
  return (
    <header className="sticky top-0 z-40 border-b border-line bg-ink/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-2 px-4 py-3">
        <button type="button" onClick={() => onNavigate('home')} className="flex min-w-0 items-center gap-2">
          <BellLogo className="h-8 w-8 shrink-0 sm:h-9 sm:w-9" />
          <span className="min-w-0 text-left leading-none">
            <span className="block font-display text-lg font-black tracking-tight sm:text-xl">STONKBELL</span>
            <span className="mt-0.5 hidden text-[10px] font-bold tracking-[0.18em] text-neon min-[420px]:block">
              BASE SEPOLIA · TESTNET
            </span>
          </span>
        </button>
        <nav className="flex w-full shrink-0 items-center justify-center gap-0.5 rounded-full border border-line bg-panel p-1 min-[480px]:w-auto min-[480px]:justify-start">
          {tabs.map((t) => (
            <button
              key={t.id}
              type="button"
              onClick={() => onNavigate(t.id)}
              className={`whitespace-nowrap rounded-full px-2.5 py-1.5 text-[11px] font-bold transition sm:px-4 sm:text-sm ${
                view === t.id ? 'bg-neon text-black' : 'text-muted hover:text-white'
              }`}
            >
              {t.label}
            </button>
          ))}
        </nav>
      </div>
      {demoMode && (
        <p className="border-t border-line bg-gold/10 px-4 py-1.5 text-center text-xs font-semibold text-gold">
          Contract deploying — demo mode. Browsing, memes, and local streaks work; no transaction is sent.
        </p>
      )}
    </header>
  )
}

export function Footer() {
  return (
    <footer className="mt-10 border-t border-line bg-panel">
      <div className="mx-auto max-w-6xl px-4 py-8">
        <div className="flex flex-col gap-6 sm:flex-row sm:items-start sm:justify-between">
          <div className="max-w-md">
            <div className="flex items-center gap-2.5">
              <BellLogo className="h-8 w-8" />
              <p className="font-display text-lg font-black">STONKBELL</p>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              Daily stock memes, built as a streak game. Each day, make or vote a meme about one
              stock, then mint your Bell Ringer streak — free on Base Sepolia testnet.
            </p>
          </div>
          <div className="text-sm">
            <p className="font-bold">How it works</p>
            <ol className="mt-2 list-decimal space-y-1 pl-5 text-muted">
              <li>Read today&apos;s stock.</li>
              <li>Make a meme in the Studio.</li>
              <li>Ring the bell — check in daily.</li>
              <li>Vote for Meme of the Day.</li>
            </ol>
          </div>
          <div className="text-sm">
            <p className="font-bold">Links</p>
            <ul className="mt-2 space-y-1 text-muted">
              <li>
                <a className="text-neon underline-offset-2 hover:underline" href="https://base.org/stocksmaxxing" target="_blank" rel="noreferrer">
                  Base Stocks Maxxing
                </a>
              </li>
              <li>
                <a className="text-neon underline-offset-2 hover:underline" href="https://sepolia.basescan.org" target="_blank" rel="noreferrer">
                  Sepolia Basescan
                </a>
              </li>
              <li>
                <a className="text-neon underline-offset-2 hover:underline" href="https://www.coinbase.com/faucets/base-ethereum-goerli-faucet" target="_blank" rel="noreferrer">
                  Sepolia faucet (free test ETH)
                </a>
              </li>
            </ul>
          </div>
        </div>
        <p className="mt-8 border-t border-line pt-4 text-xs leading-relaxed text-muted">{DISCLAIMER}</p>
        <p className="mt-2 text-xs text-muted">
          StonkBell is a community meme project for the Base Stocks Maxxing quest (Meme track). No token
          launch. No custody. No real money. Built for the Dec 12, 2026 submission.
        </p>
      </div>
    </footer>
  )
}

export function UsGateModal({ open, onConfirm, onClose }) {
  if (!open) return null
  return (
    <div className="fixed inset-0 z-50 flex items-end justify-center bg-black/70 p-4 sm:items-center" role="dialog" aria-modal="true" aria-labelledby="us-gate-title">
      <div className="pop-in w-full max-w-md rounded-3xl border border-line bg-panel p-6">
        <h2 id="us-gate-title" className="font-display text-2xl font-black tracking-tight">
          Before you ring the bell
        </h2>
        <p className="mt-3 text-sm leading-relaxed text-[#d7e2d7]">{US_GATE_NOTICE}</p>
        <p className="mt-3 text-sm leading-relaxed text-muted">
          StonkBell is paper / simulated only, on testnet only. It does not offer trading, shares, or
          investment advice to anyone, anywhere.
        </p>
        <div className="mt-5 flex flex-col gap-2">
          <button
            type="button"
            onClick={onConfirm}
            className="w-full rounded-2xl bg-neon px-5 py-3 font-display text-sm font-black tracking-wide text-black transition hover:bg-[#b8ff33]"
          >
            I CONFIRM — I AM NOT A US RESIDENT
          </button>
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl border border-line bg-panel2 px-5 py-3 text-sm font-bold transition hover:border-muted"
          >
            Cancel — keep browsing read-only
          </button>
        </div>
      </div>
    </div>
  )
}
