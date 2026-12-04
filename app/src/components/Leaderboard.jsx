// Leaderboard — longest streaks and most memes. Two tabs, one list.
// Data is seeded community examples until on-chain reads are live;
// the source line under the list says so honestly.

import { useState } from 'react'
import { SEED_LEADERBOARD_STREAKS, SEED_LEADERBOARD_MEMES } from '../lib/memes'

function Medal({ rank }) {
  const style =
    rank === 1
      ? 'bg-gold text-black'
      : rank === 2
        ? 'bg-[#d7dce2] text-black'
        : rank === 3
          ? 'bg-[#e0a070] text-black'
          : 'bg-panel2 text-muted'
  return (
    <span className={`flex h-8 w-8 shrink-0 items-center justify-center rounded-full text-sm font-black ${style}`}>
      {rank}
    </span>
  )
}

export function Leaderboard() {
  const [tab, setTab] = useState('streak')
  const rows = tab === 'streak' ? SEED_LEADERBOARD_STREAKS : SEED_LEADERBOARD_MEMES
  return (
    <section className="rounded-3xl border border-line bg-panel">
      <div className="flex items-center justify-between gap-3 border-b border-line px-5 py-4">
        <h2 className="font-display text-xl font-black tracking-tight">Leaderboard</h2>
        <div className="flex rounded-full border border-line bg-ink p-1 text-xs font-bold">
          <button
            type="button"
            onClick={() => setTab('streak')}
            className={`rounded-full px-3 py-1.5 transition ${tab === 'streak' ? 'bg-neon text-black' : 'text-muted'}`}
          >
            Longest streak
          </button>
          <button
            type="button"
            onClick={() => setTab('memes')}
            className={`rounded-full px-3 py-1.5 transition ${tab === 'memes' ? 'bg-neon text-black' : 'text-muted'}`}
          >
            Most memes
          </button>
        </div>
      </div>

      <ol className="divide-y divide-line">
        {rows.map((row, i) => (
          <li key={row.name} className="flex items-center gap-3 px-5 py-3.5">
            <Medal rank={i + 1} />
            <span className="min-w-0 flex-1 truncate font-mono text-sm font-bold">{row.name}</span>
            <span className="shrink-0 rounded-full bg-panel2 px-3 py-1 text-xs font-bold text-neon">
              {tab === 'streak' ? `${row.streak}-day streak` : `${row.memes} memes`}
            </span>
            <span className="hidden w-24 shrink-0 text-right text-xs text-muted sm:block">
              {tab === 'streak' ? `${row.memes} memes` : `${row.streak}-day streak`}
            </span>
          </li>
        ))}
      </ol>
      <p className="border-t border-line px-5 py-3 text-xs leading-relaxed text-muted">
        Community examples shown until the contract is live. Once deployed, this board reads
        streaks and meme counts on-chain from Base Sepolia — no fake numbers.
      </p>
    </section>
  )
}
