// Meme Studio — templates, seed memes, and local demo state.
//
// Templates are clean CSS/gradient cards with vector-style SVG shapes
// drawn in code (no emoji, no external images). Pre-generated AI art is
// a separate asset track; these templates ship with the app and always work.
//
// Demo mode (no contract deployed yet): memes, votes, and streaks live in
// localStorage under `stonkbell:*` so the full loop can be tried without a
// wallet. Nothing in demo mode pretends to be an on-chain transaction.

export const TEMPLATES = [
  {
    id: 'moon',
    name: 'To The Moon',
    tagline: 'Classic rocket ramp',
    gradient: 'linear-gradient(160deg, #0b1e3a 0%, #123a6b 45%, #0a0f0a 100%)',
    accent: '#a6ff00',
    shape: 'rocket',
    caption: 'HODL THE BELL',
  },
  {
    id: 'bell',
    name: 'Bell Ringer',
    tagline: 'Golden bell, dark stage',
    gradient: 'linear-gradient(160deg, #2a1e00 0%, #7a5b00 45%, #0a0f0a 100%)',
    accent: '#ffd60a',
    shape: 'bell',
    caption: 'RING IT EVERY DAY',
  },
  {
    id: 'chart',
    name: 'Chart Go Brrr',
    tagline: 'Green candles only',
    gradient: 'linear-gradient(160deg, #032b16 0%, #065f2e 50%, #0a0f0a 100%)',
    accent: '#a6ff00',
    shape: 'chart',
    caption: 'UP ONLY (PAPER)',
  },
  {
    id: 'laser',
    name: 'Laser Eyes',
    tagline: 'Neon grid, max energy',
    gradient: 'linear-gradient(160deg, #2b0a3d 0%, #7c1d5e 45%, #0a0f0a 100%)',
    accent: '#ff4ecd',
    shape: 'laser',
    caption: 'LASER FOCUS',
  },
  {
    id: 'vault',
    name: 'The Vault',
    tagline: 'Testnet treasure chest',
    gradient: 'linear-gradient(160deg, #12202b 0%, #1d4e5f 50%, #0a0f0a 100%)',
    accent: '#5eead4',
    shape: 'vault',
    caption: 'TESTNET ONLY',
  },
  {
    id: 'streak',
    name: 'Streak Fire',
    tagline: 'Never break the chain',
    gradient: 'linear-gradient(160deg, #3d0a0a 0%, #b91c1c 45%, #0a0f0a 100%)',
    accent: '#fb923c',
    shape: 'flame',
    caption: 'DAY 7 OR BUST',
  },
]

// Seed memes shown before any real mint exists. Clearly labelled as
// community examples, not on-chain records. Votes on seeds are local only.
export const SEED_MEMES = [
  {
    id: 'seed-1',
    templateId: 'moon',
    top: 'WHEN NVDA',
    bottom: 'PRINTS ANOTHER GREEN DAY',
    ticker: 'NVDAc',
    author: '0xBell…Ringer',
    votes: 128,
    day: '2026-12-06',
    seed: true,
  },
  {
    id: 'seed-2',
    templateId: 'chart',
    top: 'ME: IT IS ONLY PAPER',
    bottom: 'ALSO ME: RING THE BELL',
    ticker: 'NVDAc',
    author: '0xPaper…Hands',
    votes: 97,
    day: '2026-12-06',
    seed: true,
  },
  {
    id: 'seed-3',
    templateId: 'bell',
    top: 'NO ALARM NEEDED',
    bottom: 'THE BELL IS MY ALARM',
    ticker: 'NVDAc',
    author: '0xStreak…Queen',
    votes: 84,
    day: '2026-12-06',
    seed: true,
  },
  {
    id: 'seed-4',
    templateId: 'laser',
    top: 'TESLA FANS AT OPEN',
    bottom: 'LASER EYES ACTIVATED',
    ticker: 'TSLAc',
    author: '0xLaser…Bull',
    votes: 76,
    day: '2026-12-07',
    seed: true,
  },
]

// Seed leaderboard. Local demo data until on-chain reads are live.
export const SEED_LEADERBOARD_STREAKS = [
  { rank: 1, name: '0xStreak…Queen', streak: 7, memes: 12 },
  { rank: 2, name: '0xBell…Ringer', streak: 6, memes: 9 },
  { rank: 3, name: '0xPaper…Hands', streak: 5, memes: 14 },
  { rank: 4, name: '0xLaser…Bull', streak: 4, memes: 6 },
  { rank: 5, name: '0xMoon…Boy', streak: 3, memes: 8 },
]

export const SEED_LEADERBOARD_MEMES = [...SEED_LEADERBOARD_STREAKS].sort((a, b) => b.memes - a.memes)

// --- Local demo state (localStorage) ---------------------------------------
function readJson(key, fallback) {
  try {
    const raw = localStorage.getItem(key)
    return raw ? JSON.parse(raw) : fallback
  } catch {
    return fallback
  }
}
function writeJson(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value))
  } catch {
    // Storage full or unavailable — demo state simply does not persist.
  }
}

export function loadLocalMemes() {
  return readJson('stonkbell:memes', [])
}
export function saveLocalMeme(meme) {
  const all = loadLocalMemes()
  all.unshift(meme)
  writeJson('stonkbell:memes', all)
  return all
}
export function loadLocalVotes() {
  return readJson('stonkbell:votes', {})
}
export function saveLocalVote(memeId) {
  const votes = loadLocalVotes()
  votes[memeId] = (votes[memeId] || 0) + 1
  writeJson('stonkbell:votes', votes)
  return votes
}
export function loadLocalStreak() {
  return readJson('stonkbell:streak', { count: 0, lastDay: null })
}
export function saveLocalCheckIn(dayKey) {
  const prev = loadLocalStreak()
  const yesterday = new Date(Date.now() - 86400000).toISOString().slice(0, 10)
  const count = prev.lastDay === dayKey ? prev.count : prev.lastDay === yesterday ? prev.count + 1 : 1
  const next = { count, lastDay: dayKey }
  writeJson('stonkbell:streak', next)
  return next
}
export function hasCheckedInToday(dayKey) {
  return loadLocalStreak().lastDay === dayKey
}
