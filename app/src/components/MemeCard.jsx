// MemeCard — one meme: template art, top/bottom caption, author, votes.
// Voting is one wallet = one vote per meme per day on-chain; in demo mode
// it is one local vote per meme and is labelled as such.
import { TEMPLATES } from '../lib/memes'
import { TemplateArt } from './TemplateArt'

export function MemeCard({ meme, onVote, onShare, voted, voting }) {
  const template = TEMPLATES.find((t) => t.id === meme.templateId) || TEMPLATES[0]
  return (
    <article className="pop-in overflow-hidden rounded-3xl border border-line bg-panel">
      <div
        className="relative flex aspect-square flex-col justify-between p-5"
        style={{ background: template.gradient }}
      >
        <p className="meme-text px-2 pt-9 text-center text-[26px] sm:text-[28px]">{meme.top}</p>
        <div className="mx-auto w-full max-w-[220px]">
          <TemplateArt shape={template.shape} accent={template.accent} className="h-auto w-full" />
        </div>
        <p className="meme-text px-2 pb-1 text-center text-[26px] sm:text-[28px]">{meme.bottom}</p>
        <span
          className="absolute left-3 top-3 rounded-full px-2.5 py-1 text-[11px] font-black tracking-wide text-black"
          style={{ background: template.accent }}
        >
          {meme.ticker}
        </span>
        {meme.seed && (
          <span className="absolute right-3 top-3 rounded-full border border-white/30 bg-black/50 px-2.5 py-1 text-[11px] font-semibold text-white">
            Community example
          </span>
        )}
      </div>

      <div className="flex flex-col gap-2 px-4 py-3">
        <div className="min-w-0">
          <p className="truncate text-sm font-bold">{meme.author}</p>
          <p className="truncate text-xs text-muted">
            {meme.day} · {template.name}
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={() => onShare && onShare(meme)}
            className="flex-1 rounded-full border border-line bg-panel2 px-3 py-2 text-center text-xs font-bold text-white transition hover:border-neon/60"
          >
            Share card
          </button>
          <button
            type="button"
            onClick={() => onVote && onVote(meme)}
            disabled={voted || voting}
            className={`flex-1 rounded-full px-4 py-2 text-center text-xs font-black transition ${
              voted
                ? 'cursor-default bg-neon/20 text-neon'
                : 'bg-neon text-black hover:bg-[#b8ff33] active:scale-95'
            }`}
          >
            {voted ? `✓ ${meme.votes} votes` : `▲ Vote · ${meme.votes}`}
          </button>
        </div>
      </div>
    </article>
  )
}
