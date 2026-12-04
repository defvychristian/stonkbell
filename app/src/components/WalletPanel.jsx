// WalletPanel — connect (wagmi), opening-bell check-in, streak counter.
// Check-in calls StonkBell.checkIn() exactly. Reads getStreak(address)
// and lastCheckIn(address) when the contract is live; in demo mode the
// streak is local (localStorage) and labelled as such. Read-only browsing
// works with no wallet at all.

import { useEffect, useState } from 'react'
import { useAccount, useConnect, useDisconnect, useReadContract, useWriteContract, useWaitForTransactionReceipt } from 'wagmi'
import { CONTRACT_ADDRESS, STONKBELL_ABI, IS_DEMO_MODE, FAUCET_URL, todayDayNumber } from '../lib/config'
import { loadLocalStreak, saveLocalCheckIn, hasCheckedInToday } from '../lib/memes'

export function WalletPanel({ gateConfirmed, onNeedGate }) {
  const { address, isConnected, chain } = useAccount()
  const { connect, connectors, isPending: connecting, error: connectError } = useConnect()
  const { disconnect } = useDisconnect()
  const [demoStreak, setDemoStreak] = useState(() => loadLocalStreak())
  const [demoCheckedIn, setDemoCheckedIn] = useState(() =>
    hasCheckedInToday(new Date().toISOString().slice(0, 10)),
  )

  const contractArgs = address ? [address] : undefined
  const { data: onchainStreak } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: STONKBELL_ABI,
    functionName: 'getStreak',
    args: contractArgs,
    query: { enabled: !IS_DEMO_MODE && isConnected && !!address },
  })
  const { data: onchainLastCheckIn } = useReadContract({
    address: CONTRACT_ADDRESS,
    abi: STONKBELL_ABI,
    functionName: 'lastCheckIn',
    args: contractArgs,
    query: { enabled: !IS_DEMO_MODE && isConnected && !!address },
  })

  const { data: hash, writeContract, isPending: checkInPending, error: checkInError } = useWriteContract()
  const { isLoading: confirming, isSuccess: confirmed } = useWaitForTransactionReceipt({ hash })

  const dayKey = new Date().toISOString().slice(0, 10)
  const todayNum = todayDayNumber()
  const checkedInOnchain =
    !IS_DEMO_MODE && onchainLastCheckIn !== undefined && Number(onchainLastCheckIn) === todayNum
  const checkedIn = IS_DEMO_MODE ? demoCheckedIn : checkedInOnchain
  const streak = IS_DEMO_MODE ? demoStreak.count : onchainStreak !== undefined ? Number(onchainStreak) : 0
  const wrongChain = isConnected && chain && chain.id !== 84532

  useEffect(() => {
    if (confirmed) setDemoStreak(loadLocalStreak())
  }, [confirmed])

  function handleCheckIn() {
    if (!gateConfirmed) {
      onNeedGate && onNeedGate()
      return
    }
    if (IS_DEMO_MODE) {
      const next = saveLocalCheckIn(dayKey)
      setDemoStreak(next)
      setDemoCheckedIn(true)
      return
    }
    if (!isConnected) return
    writeContract({ address: CONTRACT_ADDRESS, abi: STONKBELL_ABI, functionName: 'checkIn', args: [] })
  }

  return (
    <section className="rounded-3xl border border-line bg-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-line px-5 py-4">
        <h2 className="whitespace-nowrap font-display text-xl font-black tracking-tight">Bell Ringer streak</h2>
        <span className="whitespace-nowrap rounded-full border border-line bg-ink px-2.5 py-1 text-[11px] font-semibold text-muted">
          Base Sepolia · 84532
        </span>
      </div>

      <div className="p-5">
        {/* Streak counter */}
        <div className="flex items-center gap-4">
          <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-3xl bg-neon/10">
            <svg viewBox="0 0 64 64" className={`h-11 w-11 ${streak > 0 ? 'flame' : ''}`} aria-hidden="true">
              <path
                d="M32 6c5 11 17 16 17 31a17 17 0 11-34 0c0-8 4-13 7-18 1 4 4 7 7 7-1-8 0-15 3-20z"
                fill="#a6ff00"
              />
              <path d="M32 34c3 5 8 8 8 14a8 8 0 11-16 0c0-4 2-7 3-9 1 2 2 3 5 3-1-3 0-6 0-8z" fill="#0a0f0a" />
            </svg>
          </div>
          <div className="min-w-0">
            <p className="font-display text-4xl font-black leading-none">
              {streak} <span className="text-lg font-bold text-muted">day{streak === 1 ? '' : 's'}</span>
            </p>
            <p className="mt-1 text-sm text-muted">
              {checkedIn
                ? 'Checked in today. Come back at the next market open.'
                : 'Ring the opening bell to start or keep your streak.'}
            </p>
          </div>
        </div>

        {/* Check-in CTA */}
        <button
          type="button"
          onClick={handleCheckIn}
          disabled={checkedIn || checkInPending || confirming || (!IS_DEMO_MODE && !isConnected)}
          className="bell-ring mt-5 w-full rounded-2xl bg-neon px-5 py-3.5 font-display text-base font-black tracking-wide text-black transition hover:bg-[#b8ff33] disabled:cursor-default disabled:opacity-60"
        >
          <svg viewBox="0 0 24 24" className="bell-icon mr-2 inline-block h-5 w-5 align-[-3px]" aria-hidden="true">
            <path
              d="M12 2.5a6.5 6.5 0 0 0-6.5 6.5v2.2L3.8 14h16.4l-1.7-2.8V9A6.5 6.5 0 0 0 12 2.5zM10 1.2h4v1.6h-4zM10.2 17.5a1.8 1.8 0 0 0 3.6 0h-3.6zM5 19.5h14v1.5H5z"
              fill="currentColor"
            />
          </svg>
          {checkedIn
            ? 'CHECKED IN TODAY ✓'
            : IS_DEMO_MODE
              ? 'RING THE BELL — CHECK IN (DEMO)'
              : checkInPending
                ? 'CONFIRM IN WALLET…'
                : confirming
                  ? 'CHECKING IN ON SEPOLIA…'
                  : 'RING THE BELL — CHECK IN'}
        </button>
        {confirmed && (
          <p className="mt-2 text-center text-sm font-semibold text-neon">
            Checked in on Base Sepolia. Streak updated on-chain.
          </p>
        )}
        {checkInError && (
          <p className="mt-2 text-center text-sm font-semibold text-red-300">
            Check-in failed: {checkInError.shortMessage || checkInError.message}
          </p>
        )}
        {IS_DEMO_MODE && (
          <p className="mt-2 text-center text-xs leading-relaxed text-gold">
            Demo mode — your streak is stored only in this browser until the contract deploys.
          </p>
        )}
        {!IS_DEMO_MODE && !isConnected && (
          <p className="mt-2 text-center text-xs text-muted">Connect a wallet to check in on-chain.</p>
        )}
        {wrongChain && (
          <p className="mt-2 rounded-xl bg-red-500/10 px-3 py-2 text-center text-sm font-semibold text-red-300">
            Wrong network — switch your wallet to Base Sepolia (84532).
          </p>
        )}

        {/* Wallet */}
        <div className="mt-5 border-t border-line pt-4">
          {isConnected ? (
            <div className="flex items-center justify-between gap-3">
              <div className="min-w-0">
                <p className="text-xs font-bold tracking-widest text-muted">CONNECTED</p>
                <p className="truncate font-mono text-sm font-bold">{address}</p>
                <p className="text-xs text-muted">{chain ? chain.name : 'Base Sepolia'}</p>
              </div>
              <button
                type="button"
                onClick={() => disconnect()}
                className="shrink-0 rounded-full border border-line bg-panel2 px-4 py-2 text-xs font-bold transition hover:border-red-400/60 hover:text-red-300"
              >
                Disconnect
              </button>
            </div>
          ) : (
            <div className="flex flex-col gap-2">
              {connectors.map((c) => (
                <button
                  key={c.uid}
                  type="button"
                  disabled={connecting}
                  onClick={() => connect({ connector: c })}
                  className="w-full rounded-2xl border border-line bg-panel2 px-4 py-3 text-sm font-bold transition hover:border-neon/60"
                >
                  Connect with {c.name}
                </button>
              ))}
              {connectError && (
                <p className="text-center text-xs font-semibold text-red-300">
                  Connection failed: {connectError.shortMessage || connectError.message}
                </p>
              )}
              <p className="text-center text-xs leading-relaxed text-muted">
                No wallet? You can still browse, read Stock of the Day, and make memes.{' '}
                <a href={FAUCET_URL} target="_blank" rel="noreferrer" className="font-semibold text-neon underline-offset-2 hover:underline">
                  Get free Sepolia ETH from the faucet →
                </a>
              </p>
            </div>
          )}
        </div>
      </div>
    </section>
  )
}
