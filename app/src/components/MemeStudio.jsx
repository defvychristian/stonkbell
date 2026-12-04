// Meme Studio — pick 1 of 6 templates, edit top/bottom captions, live
// preview, download PNG, then mint on-chain (or save locally in demo mode).
// Mint calls StonkBell.mintMeme(uri) exactly — no other function names.

import { useMemo, useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { TEMPLATES, saveLocalMeme } from '../lib/memes'
import { TemplateArt } from './TemplateArt'
import { downloadMemePng } from '../lib/shareCard'
import { CONTRACT_ADDRESS, STONKBELL_ABI, IS_DEMO_MODE } from '../lib/config'

const MAX_CAPTION = 42

export function MemeStudio({ stock, onMinted, gateConfirmed, onNeedGate }) {
  const { address, isConnected } = useAccount()
  const [templateId, setTemplateId] = useState('moon')
  const [top, setTop] = useState('WHEN THE BELL RINGS')
  const [bottom, setBottom] = useState('AND THE MEME IS GREEN')
  const [status, setStatus] = useState('')
  const [mintedId, setMintedId] = useState(null)

  const template = TEMPLATES.find((t) => t.id === templateId) || TEMPLATES[0]
  const meme = useMemo(
    () => ({ templateId, top: top.trim() || '…', bottom: bottom.trim() || '…', ticker: stock?.ticker || 'STONK' }),
    [templateId, top, bottom, stock],
  )

  const { data: hash, writeContract, isPending, error } = useWriteContract()
  const { isLoading: confirming, isSuccess: confirmed } = useWaitForTransactionReceipt({ hash })

  function requireGate() {
    if (!gateConfirmed) {
      onNeedGate && onNeedGate()
      return false
    }
    return true
  }

  function handleDownload() {
    downloadMemePng({ meme, stock })
    setStatus('PNG downloaded. Share it anywhere — it is labelled testnet + paper only.')
  }

  function handleMint() {
    if (!requireGate()) return
    const uri = `stonkbell:${stock?.ticker || 'STONK'}:${templateId}:${encodeURIComponent(top)}|${encodeURIComponent(bottom)}`
    if (IS_DEMO_MODE) {
      const local = {
        id: `local-${Date.now()}`,
        templateId,
        top: top.trim(),
        bottom: bottom.trim(),
        ticker: stock?.ticker,
        author: address ? `${address.slice(0, 6)}…${address.slice(-4)}` : 'Demo Ringer',
        votes: 0,
        day: new Date().toISOString().slice(0, 10),
        seed: false,
      }
      saveLocalMeme(local)
      setMintedId('demo')
      setStatus('Saved locally in demo mode — no transaction was sent. Connect the deployed contract to mint on-chain.')
      onMinted && onMinted(local)
      return
    }
    if (!isConnected) {
      setStatus('Connect a wallet first — minting writes to Base Sepolia.')
      return
    }
    setStatus('')
    setMintedId(null)
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: STONKBELL_ABI,
      functionName: 'mintMeme',
      args: [uri],
    })
  }

  return (
    <section className="rounded-3xl border border-line bg-panel">
      <div className="border-b border-line px-5 py-4">
        <h2 className="font-display text-xl font-black tracking-tight">Meme Studio</h2>
        <p className="mt-1 text-sm text-muted">
          One stock a day, one meme at a time. Pick a template, write the joke, mint it free on Base Sepolia.
        </p>
      </div>

      <div className="grid gap-6 p-5 lg:grid-cols-2">
        {/* Live preview */}
        <div>
          <p className="mb-2 text-xs font-bold tracking-widest text-muted">LIVE PREVIEW</p>
          <div
            className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-3xl p-5"
            style={{ background: template.gradient }}
          >
            <p className="meme-text px-2 pt-9 text-center text-[28px] sm:text-[32px]">{meme.top}</p>
            <div className="mx-auto w-full max-w-[240px]">
              <TemplateArt shape={template.shape} accent={template.accent} className="h-auto w-full" />
            </div>
            <p className="meme-text px-2 pb-1 text-center text-[28px] sm:text-[32px]">{meme.bottom}</p>
            <span
              className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-black tracking-wide text-black"
              style={{ background: template.accent }}
            >
              {meme.ticker}
            </span>
          </div>
          <p className="mt-2 text-center text-xs text-muted">
            {template.name} · {template.tagline}
          </p>
        </div>

        {/* Editor */}
        <div className="flex flex-col gap-4">
          <div>
            <p className="mb-2 text-xs font-bold tracking-widest text-muted">1 · PICK A TEMPLATE</p>
            <div className="grid grid-cols-3 gap-2">
              {TEMPLATES.map((t) => (
                <button
                  key={t.id}
                  type="button"
                  onClick={() => setTemplateId(t.id)}
                  className={`rounded-2xl border-2 p-2 text-left transition ${
                    t.id === templateId ? 'border-neon bg-panel2' : 'border-line bg-ink hover:border-muted'
                  }`}
                >
                  <span className="block h-12 overflow-hidden rounded-xl" style={{ background: t.gradient }}>
                    <TemplateArt shape={t.shape} accent={t.accent} className="h-full w-full" />
                  </span>
                  <span className="mt-1.5 block truncate text-xs font-bold">{t.name}</span>
                </button>
              ))}
            </div>
          </div>

          <div>
            <label htmlFor="meme-top" className="mb-1.5 block text-xs font-bold tracking-widest text-muted">
              2 · TOP TEXT
            </label>
            <input
              id="meme-top"
              value={top}
              maxLength={MAX_CAPTION}
              onChange={(e) => setTop(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm font-bold text-white outline-none focus:border-neon"
              placeholder="WHEN THE BELL RINGS"
            />
          </div>
          <div>
            <label htmlFor="meme-bottom" className="mb-1.5 block text-xs font-bold tracking-widest text-muted">
              3 · BOTTOM TEXT
            </label>
            <input
              id="meme-bottom"
              value={bottom}
              maxLength={MAX_CAPTION}
              onChange={(e) => setBottom(e.target.value.toUpperCase())}
              className="w-full rounded-xl border border-line bg-ink px-3 py-2.5 text-sm font-bold text-white outline-none focus:border-neon"
              placeholder="AND THE MEME IS GREEN"
            />
          </div>

          <div className="mt-auto flex flex-col gap-2">
            <button
              type="button"
              onClick={handleDownload}
              className="w-full rounded-2xl border border-neon/60 bg-neon/10 px-5 py-3 font-display text-sm font-black tracking-wide text-neon transition hover:bg-neon/20"
            >
              DOWNLOAD PNG
            </button>
            <button
              type="button"
              onClick={handleMint}
              disabled={isPending || confirming}
              className="w-full rounded-2xl bg-neon px-5 py-3.5 font-display text-base font-black tracking-wide text-black transition hover:bg-[#b8ff33] disabled:opacity-60"
            >
              {IS_DEMO_MODE
                ? 'SAVE MEME (DEMO MODE)'
                : isPending
                  ? 'CONFIRM IN WALLET…'
                  : confirming
                    ? 'MINTING ON SEPOLIA…'
                    : 'MINT MEME — FREE ON SEPOLIA'}
            </button>
            {IS_DEMO_MODE && (
              <p className="text-center text-xs leading-relaxed text-gold">
                Contract deploying — demo mode. No transaction is sent and nothing is faked on-chain.
              </p>
            )}
            {confirmed && (
              <p className="rounded-xl bg-neon/10 px-3 py-2 text-center text-sm font-semibold text-neon">
                Mint confirmed on Base Sepolia. Your meme is on-chain.
              </p>
            )}
            {mintedId === 'demo' && status && (
              <p className="rounded-xl bg-neon/10 px-3 py-2 text-center text-sm font-semibold text-neon">{status}</p>
            )}
            {error && (
              <p className="rounded-xl bg-red-500/10 px-3 py-2 text-center text-sm font-semibold text-red-300">
                Mint failed: {error.shortMessage || error.message}
              </p>
            )}
            {!IS_DEMO_MODE && status && !confirmed && (
              <p className="text-center text-xs text-muted">{status}</p>
            )}
            {hash && (
              <p className="text-center text-xs text-muted">
                Tx:{' '}
                <a
                  className="font-mono text-neon underline-offset-2 hover:underline"
                  href={`https://sepolia.basescan.org/tx/${hash}`}
                  target="_blank"
                  rel="noreferrer"
                >
                  {hash.slice(0, 10)}…{hash.slice(-6)}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}
