// StonkBell — App.
// Views: Today (Stock of the Day + Meme of the Day + check-in + leaderboard),
// Meme Studio, Leaderboard. Read-only browsing works without a wallet.
// Mint / Vote / Check-in call the StonkBell contract exactly
// (mintMeme / vote / checkIn); in demo mode they use local mock state
// and say so — they never fake a transaction.

import { useCallback, useEffect, useMemo, useState } from 'react'
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { loadStockOfDay } from './lib/stockOfDay'
import {
  SEED_MEMES,
  loadLocalMemes,
  loadLocalVotes,
  saveLocalVote,
} from './lib/memes'
import { CONTRACT_ADDRESS, STONKBELL_ABI, IS_DEMO_MODE, formatDateLong } from './lib/config'
import { DisclaimerBar, Header, Footer, UsGateModal } from './components/Chrome'
import { StockOfDayCard } from './components/StockOfDayCard'
import { MemeCard } from './components/MemeCard'
import { Leaderboard } from './components/Leaderboard'
import { MemeStudio } from './components/MemeStudio'
import { WalletPanel } from './components/WalletPanel'
import { ShareCardModal } from './components/ShareCardModal'
import { TemplateArt } from './components/TemplateArt'

const GATE_KEY = 'stonkbell:non-us-confirmed'

export default function App() {
  const { address, isConnected } = useAccount()
  const [view, setView] = useState('home')
  const [stock, setStock] = useState(null)
  const [stockSource, setStockSource] = useState('static-rotation')
  const [stockLive, setStockLive] = useState(false)
  const [localMemes, setLocalMemes] = useState(() => loadLocalMemes())
  const [localVotes, setLocalVotes] = useState(() => loadLocalVotes())
  const [votedIds, setVotedIds] = useState(() => new Set())
  const [shareMeme, setShareMeme] = useState(null)
  const [gateOpen, setGateOpen] = useState(false)
  const [gateConfirmed, setGateConfirmed] = useState(() => {
    try {
      return localStorage.getItem(GATE_KEY) === 'yes'
    } catch {
      return false
    }
  })
  const [voteNote, setVoteNote] = useState('')
  const [votingId, setVotingId] = useState(null)

  const { writeContract, data: voteHash, isPending: votePending } = useWriteContract()
  const { isSuccess: voteConfirmed } = useWaitForTransactionReceipt({ hash: voteHash })

  useEffect(() => {
    let cancelled = false
    loadStockOfDay(new Date()).then(({ stock: s, source, live }) => {
      if (cancelled) return
      setStock(s)
      setStockSource(source)
      setStockLive(live)
    })
    return () => {
      cancelled = true
    }
  }, [])

  useEffect(() => {
    if (voteConfirmed) {
      setVoteNote('Vote confirmed on Base Sepolia. One wallet, one vote per meme per day.')
      setVotingId(null)
    }
  }, [voteConfirmed])

  // All memes: local (demo-minted) first, then seeds, with local vote counts applied.
  const memes = useMemo(() => {
    const all = [...localMemes, ...SEED_MEMES]
    return all.map((m) => ({ ...m, votes: m.votes + (localVotes[m.id] || 0) }))
  }, [localMemes, localVotes])

  const memeOfTheDay = useMemo(() => {
    if (memes.length === 0) return null
    return [...memes].sort((a, b) => b.votes - a.votes)[0]
  }, [memes])

  const streakForShare = useMemo(() => {
    try {
      return JSON.parse(localStorage.getItem('stonkbell:streak') || '{"count":0}').count || 0
    } catch {
      return 0
    }
  }, [view])

  const confirmGate = useCallback(() => {
    try {
      localStorage.setItem(GATE_KEY, 'yes')
    } catch {
      // Non-US confirmation simply does not persist.
    }
    setGateConfirmed(true)
    setGateOpen(false)
  }, [])

  function handleVote(meme) {
    if (votedIds.has(meme.id)) return
    if (!gateConfirmed) {
      setGateOpen(true)
      return
    }
    if (IS_DEMO_MODE) {
      const votes = saveLocalVote(meme.id)
      setLocalVotes(votes)
      setVotedIds((prev) => new Set(prev).add(meme.id))
      setVoteNote('Vote saved locally in demo mode — no transaction was sent.')
      return
    }
    if (!isConnected) {
      setVoteNote('Connect a wallet first — voting writes to Base Sepolia.')
      return
    }
    const numericId = Number(String(meme.id).replace(/\D/g, '')) || 0
    setVotingId(meme.id)
    setVoteNote('')
    writeContract({
      address: CONTRACT_ADDRESS,
      abi: STONKBELL_ABI,
      functionName: 'vote',
      args: [BigInt(numericId)],
    })
    setVotedIds((prev) => new Set(prev).add(meme.id))
  }

  function handleMinted(localMeme) {
    setLocalMemes((prev) => [localMeme, ...prev])
  }

  function goStudio() {
    setView('studio')
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-ink text-white">
      <DisclaimerBar />
      <Header view={view} onNavigate={setView} demoMode={IS_DEMO_MODE} />

      <main className="mx-auto max-w-6xl px-4 pb-4 pt-6">
        {view === 'home' && (
          <div className="flex flex-col gap-6">
            {/* Hero — fills the viewport, no dead space */}
            <section className="flex flex-col items-start gap-6 rounded-3xl border border-line bg-gradient-to-br from-panel2 via-panel to-ink p-6 sm:p-8 lg:flex-row lg:items-center lg:justify-between">
              <div className="max-w-xl">
                <p className="text-xs font-black tracking-[0.22em] text-neon">DAILY STOCK MEMES · KEEP THE STREAK</p>
                <h1 className="mt-3 font-display text-4xl font-black leading-[1.02] tracking-tight sm:text-5xl">
                  Ring the bell.
                  <br />
                  Make the meme.
                  <br />
                  <span className="text-neon">Keep the streak.</span>
                </h1>
                <p className="mt-4 text-[15px] leading-relaxed text-[#d7e2d7]">
                  Every day, one stock gets the spotlight. Make a meme about it, vote
                  for the best one, and mint your Bell Ringer streak — free on Base Sepolia testnet.
                  Paper / simulated only. No real money, no trading.
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  <button
                    type="button"
                    onClick={goStudio}
                    className="rounded-2xl bg-neon px-5 py-3 font-display text-sm font-black tracking-wide text-black transition hover:bg-[#b8ff33]"
                  >
                    OPEN MEME STUDIO →
                  </button>
                  <button
                    type="button"
                    onClick={() => setView('board')}
                    className="rounded-2xl border border-line bg-panel2 px-5 py-3 text-sm font-bold transition hover:border-neon/60"
                  >
                    See the leaderboard
                  </button>
                  <span className="flex items-center rounded-2xl border border-line bg-panel2 px-4 py-3 text-sm font-semibold text-muted">
                    {formatDateLong()} · {stock ? stock.ticker : '…'}
                  </span>
                </div>
              </div>

              {/* Hero visual — a live mini meme card so the right half is product, not void */}
              <div className="w-full max-w-[300px] shrink-0 rotate-2 self-center rounded-3xl border border-line bg-panel shadow-2xl shadow-black/60 transition-transform hover:rotate-0">
                <div
                  className="relative flex aspect-square flex-col justify-between overflow-hidden rounded-t-3xl p-4"
                  style={{ background: 'linear-gradient(160deg, #0b1e3a 0%, #123a6b 45%, #0a0f0a 100%)' }}
                >
                  <p className="meme-text px-2 pt-8 text-center text-[22px]">WHEN NVDA</p>
                  <div className="mx-auto w-full max-w-[150px]">
                    <TemplateArt shape="rocket" accent="#a6ff00" className="h-auto w-full" />
                  </div>
                  <p className="meme-text px-2 pb-1 text-center text-[22px]">PRINTS ANOTHER GREEN DAY</p>
                  <span className="absolute left-3 top-3 rounded-full bg-neon px-2.5 py-1 text-[11px] font-black tracking-wide text-black">
                    NVDAc
                  </span>
                </div>
                <div className="flex items-center justify-between px-4 py-3">
                  <p className="text-xs font-bold">Meme of the Day</p>
                  <span className="rounded-full bg-neon px-3 py-1 text-xs font-black text-black">▲ 128 votes</span>
                </div>
              </div>
            </section>

            <div className="grid gap-6 lg:grid-cols-5">
              <div className="lg:col-span-3">
                <StockOfDayCard stock={stock} source={stockSource} live={stockLive} onMakeMeme={goStudio} />
              </div>
              <div className="lg:col-span-2">
                <WalletPanel gateConfirmed={gateConfirmed} onNeedGate={() => setGateOpen(true)} />
              </div>
            </div>

            {/* Meme of the Day */}
            <section>
              <div className="mb-3 flex items-end justify-between gap-3">
                <div>
                  <h2 className="font-display text-2xl font-black tracking-tight">Meme of the Day</h2>
                  <p className="mt-1 text-sm text-muted">
                    Most-voted meme for {stock ? `${stock.ticker} — ${stock.company}` : 'today'}. One wallet,
                    one vote per meme per day.
                  </p>
                </div>
                <button
                  type="button"
                  onClick={goStudio}
                  className="shrink-0 rounded-full border border-neon/60 bg-neon/10 px-4 py-2 text-xs font-black text-neon transition hover:bg-neon/20"
                >
                  + MAKE YOURS
                </button>
              </div>
              {memeOfTheDay ? (
                <div className="grid items-start gap-4 sm:grid-cols-2 lg:grid-cols-3">
                  <MemeCard
                    meme={memeOfTheDay}
                    voted={votedIds.has(memeOfTheDay.id)}
                    voting={votingId === memeOfTheDay.id && votePending}
                    onVote={handleVote}
                    onShare={setShareMeme}
                  />
                  <div className="rounded-3xl border border-dashed border-line bg-panel/60 p-5">
                    <p className="font-display text-lg font-black">Your meme could be here.</p>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      The top-voted meme each day becomes Meme of the Day and gets the share card with
                      the NAV reference stamp. No prize money — the prize is the leaderboard and the
                      streak.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2">
                      {['To The Moon', 'Bell Ringer', 'Chart Go Brrr', 'Laser Eyes', 'The Vault', 'Streak Fire'].map((name) => (
                        <span key={name} className="rounded-full border border-line bg-ink px-3 py-1.5 text-xs font-bold text-[#d7e2d7]">
                          {name}
                        </span>
                      ))}
                    </div>
                    <button
                      type="button"
                      onClick={goStudio}
                      className="mt-4 w-full rounded-2xl bg-neon px-4 py-3 font-display text-sm font-black text-black transition hover:bg-[#b8ff33]"
                    >
                      MAKE TODAY&apos;S MEME →
                    </button>
                  </div>
                </div>
              ) : (
                <p className="rounded-3xl border border-line bg-panel p-5 text-sm text-muted">
                  No memes yet today — be the first to make one.
                </p>
              )}
              {voteNote && (
                <p className="mt-3 rounded-xl bg-neon/10 px-4 py-2.5 text-sm font-semibold text-neon">{voteNote}</p>
              )}
            </section>

            {/* Today's memes */}
            <section>
              <h2 className="mb-3 font-display text-2xl font-black tracking-tight">Today&apos;s memes</h2>
              <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
                {memes.map((m) => (
                  <MemeCard
                    key={m.id}
                    meme={m}
                    voted={votedIds.has(m.id)}
                    voting={votingId === m.id && votePending}
                    onVote={handleVote}
                    onShare={setShareMeme}
                  />
                ))}
              </div>
            </section>

            <Leaderboard />
          </div>
        )}

        {view === 'studio' && (
          <div className="flex flex-col gap-6">
            <MemeStudio stock={stock} onMinted={handleMinted} gateConfirmed={gateConfirmed} onNeedGate={() => setGateOpen(true)} />
            <div className="rounded-3xl border border-line bg-panel p-5">
              <h2 className="font-display text-xl font-black tracking-tight">What happens when you mint?</h2>
              <ol className="mt-3 list-decimal space-y-2 pl-5 text-sm leading-relaxed text-[#d7e2d7]">
                <li>Your meme caption is stored as the token URI — <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-neon">mintMeme(uri)</code> on Base Sepolia.</li>
                <li>It costs testnet gas only (free Sepolia ETH from the faucet). No real money.</li>
                <li>Anyone can vote once per day per meme — <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-neon">vote(memeId)</code>.</li>
                <li>The most-voted meme becomes Meme of the Day and gets a share card.</li>
              </ol>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                A meme collectible is not a share. No voting rights. NAV is a reference value, not
                a live price. Educational only, not investment advice.
              </p>
            </div>
          </div>
        )}

        {view === 'board' && (
          <div className="flex flex-col gap-6">
            <Leaderboard />
            <section className="rounded-3xl border border-line bg-panel p-5 sm:p-6">
              <h2 className="font-display text-xl font-black tracking-tight">How the streak works</h2>
              <p className="mt-2 text-sm leading-relaxed text-[#d7e2d7]">
                Check in once per market-open day with <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-neon">checkIn()</code>.
                Your streak is the number of consecutive days you checked in, read on-chain with{' '}
                <code className="rounded bg-ink px-1.5 py-0.5 font-mono text-neon">getStreak(address)</code>.
                Miss a day and the streak resets to one on your next check-in. The leaderboard ranks the
                longest streaks and the most prolific meme makers.
              </p>
              <p className="mt-3 text-xs leading-relaxed text-muted">
                Streaks are a game mechanic for a testnet meme project. They are not a financial product
                and they are worth nothing.
              </p>
            </section>
          </div>
        )}
      </main>

      <Footer />

      <ShareCardModal
        open={!!shareMeme}
        meme={shareMeme}
        stock={stock}
        streak={streakForShare}
        onClose={() => setShareMeme(null)}
      />
      <UsGateModal open={gateOpen} onConfirm={confirmGate} onClose={() => setGateOpen(false)} />
    </div>
  )
}
