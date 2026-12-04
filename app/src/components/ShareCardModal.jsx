// ShareCardModal — previews the 1080 x 1350 share card and downloads it.
// The preview is the real canvas output (not a mock), rendered at display
// size. Includes the X post draft with @buildonbase tag.

import { useEffect, useRef, useState } from 'react'
import { renderShareCard } from '../lib/shareCard'
import { formatDateLong } from '../lib/config'

export function ShareCardModal({ open, meme, stock, streak, onClose }) {
  const canvasRef = useRef(null)
  const [dataUrl, setDataUrl] = useState('')
  const dateLabel = new Date().toISOString().slice(0, 10)

  useEffect(() => {
    if (!open || !meme || !stock) return
    const canvas = renderShareCard({ stock, meme, streak, dateLabel })
    setDataUrl(canvas.toDataURL('image/png'))
    if (canvasRef.current) {
      const ctx = canvasRef.current.getContext('2d')
      ctx.clearRect(0, 0, canvasRef.current.width, canvasRef.current.height)
      ctx.drawImage(canvas, 0, 0, canvasRef.current.width, canvasRef.current.height)
    }
  }, [open, meme, stock, streak, dateLabel])

  if (!open || !meme || !stock) return null

  const xText = `Meme of the Day: ${stock.ticker} — "${meme.top} / ${meme.bottom}"\n\nI rang the bell on StonkBell (Base Sepolia testnet, paper only). @buildonbase #StocksMaxxing`
  const xUrl = `https://x.com/intent/post?text=${encodeURIComponent(xText)}`

  function handleDownload() {
    const a = document.createElement('a')
    a.download = `stonkbell-${stock.ticker.toLowerCase()}-${dateLabel}.png`
    a.href = dataUrl
    a.click()
  }

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-black/80 p-4" role="dialog" aria-modal="true" aria-label="Share card">
      <div className="pop-in mx-auto w-full max-w-lg rounded-3xl border border-line bg-panel p-5">
        <div className="flex items-start justify-between gap-3">
          <div>
            <h2 className="font-display text-2xl font-black tracking-tight">Share card</h2>
            <p className="mt-1 text-sm text-muted">1080 × 1350 PNG · {formatDateLong()}</p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="shrink-0 rounded-full border border-line bg-panel2 px-3 py-1.5 text-sm font-bold"
            aria-label="Close"
          >
            ✕
          </button>
        </div>

        <div className="mt-4 overflow-hidden rounded-2xl border border-line bg-ink">
          <canvas ref={canvasRef} width={1080} height={1350} className="h-auto w-full" />
        </div>

        <div className="mt-4 flex flex-col gap-2">
          <button
            type="button"
            onClick={handleDownload}
            className="w-full rounded-2xl bg-neon px-5 py-3 font-display text-sm font-black tracking-wide text-black transition hover:bg-[#b8ff33]"
          >
            DOWNLOAD 1080 × 1350 PNG
          </button>
          <a
            href={xUrl}
            target="_blank"
            rel="noreferrer"
            className="w-full rounded-2xl border border-line bg-panel2 px-5 py-3 text-center text-sm font-bold transition hover:border-neon/60"
          >
            Post on X — draft with @buildonbase
          </a>
          <p className="text-center text-xs leading-relaxed text-muted">
            The card carries the NAV reference stamp, the testnet line, and the full disclaimer in
            small print. The link box is a placeholder — it is labelled as a link, never a fake QR code.
          </p>
        </div>
      </div>
    </div>
  )
}
