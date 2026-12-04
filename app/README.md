# StonkBell — Base Stocks Maxxing, Meme Track

**Duolingo streaks meet stock memes.** Every market open, make or vote a meme about one
tokenized stock, then mint your Bell Ringer streak — free on Base Sepolia testnet.

> Paper / simulated only. Testnet only. A tokenized stock token is not a share. No voting
> rights. NAV is a reference value, not a live price. Educational only, not investment
> advice. No endorsement by Base, Coinbase, Apple, Nvidia, Tesla, Alphabet, Microsoft,
> Amazon, or Meta.

## What it is

- **Stock of the Day** — one tokenized stock per day (Dec 6–12, 2026 rotation:
  NVDAc, TSLAc, AAPLc, GOOGLc, MSFTc, AMZNc, METAc), with NAV labelled as a
  **reference value, not a live price**, one fact, and the token contract address.
  Data comes from the StonkBell Worker proxy (`/api/stock-of-day`) over the public
  Coinbase Tokenized Stocks API; a verified static snapshot is the fallback.
- **Meme Studio** — 6 templates (vector art drawn in code, no emoji), top/bottom
  caption editor, live preview, PNG download, and on-chain mint via
  `StonkBell.mintMeme(uri)`.
- **Meme of the Day** — most-voted meme of the day; one wallet, one vote per meme
  per day via `StonkBell.vote(memeId)`.
- **Opening-bell check-in** — daily streak via `StonkBell.checkIn()`, read with
  `getStreak(address)` / `lastCheckIn(address)`, plus a leaderboard (longest streak
  + most memes).
- **Share card** — 1080 × 1350 PNG rendered on canvas (stock, meme text, NAV stamp,
  date, testnet line, full disclaimer in small print) with an X post draft tagging
  @buildonbase.
- **US gate** — no trading for US users. Mint / vote / check-in require confirming
  you are not a US resident. Browsing is read-only and works without a wallet.

## Stack

Vite + React 18 + Tailwind CSS 3, wagmi v2 + viem, Base Sepolia (chain 84532).
No backend of its own — the Worker proxy (`../worker/`) supplies stock data.

## Run locally

```bash
cd app
npm install
cp .env.example .env.local   # fill in VITE_WORKER_URL + VITE_STONKBELL_CONTRACT_ADDRESS when live
npm run dev                  # http://localhost:5173
npm run build                # production build in dist/
npm run preview              # serve the production build locally
```

## Configuration

| Variable | Required | Purpose |
|---|---|---|
| `VITE_WORKER_URL` | No | Worker proxy base URL, e.g. `https://stonkbell.<sub>.workers.dev`. Without it the app uses the bundled static Dec 6–12 rotation and labels it as such. |
| `VITE_STONKBELL_CONTRACT_ADDRESS` | No | Deployed `StonkBell.sol` address on Base Sepolia. Without it the app runs in **demo mode**: memes, votes, and streaks are stored in localStorage, the UI says "Contract deploying — demo mode", and no transaction is ever faked. |
| `VITE_WALLETCONNECT_PROJECT_ID` | No | Only if WalletConnect is added later. Injected wallets + Coinbase Wallet work without it. |

## Contract interface (must match `StonkBell.sol` exactly)

```
mintMeme(string uri) returns (uint256)
vote(uint256 memeId)
checkIn()
totalMemes() view returns (uint256)
memes(uint256) view returns (address creator, string uri, uint256 votes, uint256 day)
getStreak(address) view returns (uint256)
lastCheckIn(address) view returns (uint256)
hasVotedToday(address, uint256) view returns (bool)
Events: MemeMinted, Voted, CheckedIn
```

## Deploy (free)

### Vercel (recommended)

```bash
npm i -g vercel   # or use the Vercel dashboard import
vercel            # link the repo / this folder, then:
vercel --prod
```

Or in the dashboard: **Add New → Project → import the repo → root directory
`base-stocks-maxxing/stonkbell/app` → framework Vite → Build Command `npm run build`
→ Output Directory `dist`**. Add env vars `VITE_WORKER_URL` and
`VITE_STONKBELL_CONTRACT_ADDRESS` in Project Settings → Environment Variables,
then redeploy. No payment method is needed on the free Hobby plan.

### Cloudflare Pages (alternative)

```bash
npx wrangler pages deploy dist --project-name stonkbell
```

or dashboard: **Workers & Pages → Create → Pages → import repo → root
`base-stocks-maxxing/stonkbell/app` → build `npm run build`, output `dist`**.
Set the same two env vars in Pages → Settings → Environment variables.

## What is mocked vs live

| Feature | Status |
|---|---|
| Stock of the Day data | **Live-ready**: Worker proxy first, verified static rotation fallback. Worker URL is not deployed yet — set `VITE_WORKER_URL` once it is. |
| Wallet connect | **Live**: wagmi injected + Coinbase Wallet, Base Sepolia only. |
| Mint / vote / check-in | **Demo mode until the contract deploys**: localStorage mock, clearly labelled, never fakes a tx. Wiring is complete — set `VITE_STONKBELL_CONTRACT_ADDRESS` and the same buttons call the real contract. |
| Leaderboard + seed memes | **Seed examples** until on-chain reads are live; labelled as community examples. |
| Share card PNG | **Live**: real 1080 × 1350 canvas render + download. |
| Meme Studio PNG | **Live**: real canvas render + download. |

## Known gaps

- Contract not deployed yet (sibling track) → demo mode until the address is set.
- Worker proxy not deployed yet (sibling track) → static rotation fallback; NAV
  snapshots are from Dec 4, 2026 and are labelled as reference snapshots.
- No real QR code on the share card — the link box is a labelled placeholder, never
  a fake scannable code.
- `hasVotedToday` is not yet wired into the vote button state (local one-vote-per-
  meme guard is used instead); wire it once the contract is live.
- No WalletConnect (needs a free project id); injected + Coinbase Wallet cover the
  demo and submission flow.

## Design

Premium dark theme, high contrast, neon-green accent `#A6FF00`, mobile-first.
Composition QC: hero fills the viewport (no dead space), no floating elements,
no overlapping badges, CTAs clear of card edges, small text checked at 100%.
