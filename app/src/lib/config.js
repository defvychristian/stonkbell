// StonkBell — shared constants, contract interface, and disclaimers.
// Everything in this file is public config. No private keys, no secrets.

// ---------------------------------------------------------------------------
// Disclaimers — shown on every page (header strip + footer) and on every
// share card. Keep the wording identical everywhere.
// ---------------------------------------------------------------------------
export const DISCLAIMER =
  'Paper / simulated only. Testnet only. A meme collectible is not a share. ' +
  'No voting rights. NAV is a reference value, not a live price. Educational only, ' +
  'not investment advice. No endorsement by Base, Coinbase, Apple, Nvidia, Tesla, ' +
  'Alphabet, Microsoft, Amazon, or Meta.'

export const US_GATE_NOTICE =
  'StonkBell does not enable trading for users in the United States. ' +
  'By connecting a wallet and using check-in, mint, or vote, you confirm you are ' +
  'not a US resident and not located in the United States.'

// ---------------------------------------------------------------------------
// Environment config
// ---------------------------------------------------------------------------
export const CONTRACT_ADDRESS = (import.meta.env.VITE_STONKBELL_CONTRACT_ADDRESS || '').trim()
export const WORKER_URL = (import.meta.env.VITE_WORKER_URL || '').replace(/\/$/, '')
export const IS_DEMO_MODE = !CONTRACT_ADDRESS

export const BASE_SEPOLIA_CHAIN_ID = 84532
export const BASE_SEPOLIA_EXPLORER = 'https://sepolia.basescan.org'
export const FAUCET_URL = 'https://www.coinbase.com/faucets/base-ethereum-goerli-faucet'

// ---------------------------------------------------------------------------
// StonkBell.sol — EXACT interface. Do not invent other function names.
// Functions: mintMeme(string uri) -> uint256; vote(uint256 memeId);
// checkIn(); Views: totalMemes() uint256; memes(uint256) -> (creator, uri,
// votes, day); getStreak(address) uint256; lastCheckIn(address) uint256;
// hasVotedToday(address, uint256) bool.
// Events: MemeMinted, Voted, CheckedIn.
// ---------------------------------------------------------------------------
export const STONKBELL_ABI = [
  {
    type: 'function',
    name: 'mintMeme',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'uri', type: 'string' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'vote',
    stateMutability: 'nonpayable',
    inputs: [{ name: 'memeId', type: 'uint256' }],
    outputs: [],
  },
  {
    type: 'function',
    name: 'checkIn',
    stateMutability: 'nonpayable',
    inputs: [],
    outputs: [],
  },
  {
    type: 'function',
    name: 'totalMemes',
    stateMutability: 'view',
    inputs: [],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'memes',
    stateMutability: 'view',
    inputs: [{ name: '', type: 'uint256' }],
    outputs: [
      { name: 'creator', type: 'address' },
      { name: 'uri', type: 'string' },
      { name: 'votes', type: 'uint256' },
      { name: 'day', type: 'uint256' },
    ],
  },
  {
    type: 'function',
    name: 'getStreak',
    stateMutability: 'view',
    inputs: [{ name: '', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'lastCheckIn',
    stateMutability: 'view',
    inputs: [{ name: '', type: 'address' }],
    outputs: [{ name: '', type: 'uint256' }],
  },
  {
    type: 'function',
    name: 'hasVotedToday',
    stateMutability: 'view',
    inputs: [
      { name: '', type: 'address' },
      { name: '', type: 'uint256' },
    ],
    outputs: [{ name: '', type: 'bool' }],
  },
  {
    type: 'event',
    name: 'MemeMinted',
    inputs: [
      { name: 'memeId', type: 'uint256', indexed: true },
      { name: 'creator', type: 'address', indexed: true },
      { name: 'uri', type: 'string', indexed: false },
      { name: 'day', type: 'uint256', indexed: false },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'Voted',
    inputs: [
      { name: 'memeId', type: 'uint256', indexed: true },
      { name: 'voter', type: 'address', indexed: true },
    ],
    anonymous: false,
  },
  {
    type: 'event',
    name: 'CheckedIn',
    inputs: [
      { name: 'user', type: 'address', indexed: true },
      { name: 'streak', type: 'uint256', indexed: false },
      { name: 'day', type: 'uint256', indexed: false },
    ],
    anonymous: false,
  },
]

// Shorten an address or contract address for display: 0xb200…8108C
export function shortAddress(addr) {
  if (!addr || addr.length < 10) return addr || '—'
  return `${addr.slice(0, 6)}…${addr.slice(-5)}`
}

// Day number used by the contract: days since Unix epoch (UTC).
export function todayDayNumber(date = new Date()) {
  return Math.floor(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()) / 86400000)
}

export function formatDateLong(date = new Date()) {
  return date.toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
    timeZone: 'UTC',
  })
}
