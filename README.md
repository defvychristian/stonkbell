# StonkBell

> Paper trading, memed daily — on Base Sepolia.
>
> **Track:** Base Stocks Maxxing — Meme track
> **Network:** Base Sepolia testnet ONLY (Chain ID 84532)
> **Status:** Built December 5–12, 2026 for the Base Stocks Maxxing entry. Testnet only.

StonkBell turns paper trading into a daily meme game. Every day the app picks one **Stock of the Day** from a fixed set of well-known US stocks. The community turns that stock into memes, mints them as testnet collectibles, votes once per wallet per day, and builds a daily check-in streak. A 1080 × 1350 share card carries each meme to the feed.

Nothing here is real trading. No real stocks are bought or sold, no real money moves, and no meme minted in StonkBell is a share in any company.

## What it is

| Feature | What it does |
|---|---|
| Stock of the Day | One featured stock per day — Apple (AAPL), Nvidia (NVDA), Tesla (TSLA), Alphabet (GOOGL), Microsoft (MSFT), Amazon (AMZN), or Meta (META) — with an indicative reference value. Served through a Worker proxy, with a bundled static fallback if the data source is down. |
| Meme Studio | Pick the ticker, add a caption, and mint your meme as a testnet collectible on Base Sepolia. |
| Vote | One vote per wallet, per meme, per day. A second vote from the same wallet for the same meme on the same day is rejected. The leaderboard moves with every vote. |
| Check-in streak | Check in once a day to build a streak. The streak increments on consecutive days and resets to 1 after a missed day. |
| Leaderboard | Memes ranked by votes, with minter and vote count visible. |
| Share card | Every meme exports as a 1080 × 1350 card, made for mobile feeds. |
| Read-only mode | Stock of the Day, the gallery, and the leaderboard are readable without a wallet. Mint, vote, and check-in ask you to connect first. |

## How it works

1. **Open the app.** No wallet is needed to browse.
2. **See the Stock of the Day.** The reference value shown is an indicative reference value — not a live price and not a tradable price. If the data source is unavailable, the app shows saved reference data and says so, with the date of that data.
3. **Make a meme in Meme Studio.** Choose the ticker, write a caption in English, and mint. Minting sends one transaction to the StonkBell contract on Base Sepolia and costs testnet ETH only.
4. **Vote.** Connect a wallet on Base Sepolia and vote for your favourite meme. One vote per wallet, per meme, per day — a "day" is a UTC calendar day (see `docs/QC-CHECKLIST.md`, Section C3).
5. **Check in daily.** Each consecutive day adds 1 to your streak. Miss a day and the next check-in restarts the streak at 1.
6. **Share.** Export your meme as a 1080 × 1350 card and post it.

## Tech stack

| Layer | Technology |
|---|---|
| Frontend | _Fill in: framework and version, e.g. React / Next.js_ |
| Styling | _Fill in_ |
| Wallet | _Fill in: e.g. wagmi / RainbowKit / Coinbase Wallet SDK_ |
| Contract | Solidity — `mintMeme`, vote (1 wallet = 1 vote / day), check-in streak |
| Data proxy | Cloudflare Worker (Stock of the Day feed + static fallback) |
| Chain | Base Sepolia testnet (Chain ID 84532), RPC `https://sepolia.base.org` |
| Explorer | Sepolia Basescan — `https://sepolia.basescan.org` |
| Hosting | _Fill in: host + live URL_ |

## Contract

| Item | Value |
|---|---|
| Network | Base Sepolia (Chain ID 84532) |
| Contract address | `0x…` — **to be filled in after deployment; do not ship the README with a placeholder as the final version** |
| Explorer link | `https://sepolia.basescan.org/address/0x…` |
| Functions | `mintMeme`, `vote`, `checkIn` — exact names and signatures: _fill in from the deployed contract_ |

Verify the address above matches the address shown in the app and on Basescan before the demo is recorded. If they differ, stop and fix it — a mismatched address is a release blocker (see `docs/QC-CHECKLIST.md`, Section K).

## How to run locally

Prerequisites: Node.js (LTS), npm, and a test-only wallet with Base Sepolia testnet ETH.

```bash
# 1. Clone the repository
git clone <REPOSITORY_URL>
cd stonkbell

# 2. Install dependencies
npm install

# 3. Configure the environment (copy the example file and fill in the deployed addresses)
cp .env.example .env
# Required variables — see .env.example for the full list:
#   NEXT_PUBLIC_CONTRACT_ADDRESS=<deployed Base Sepolia contract address>
#   NEXT_PUBLIC_WORKER_URL=<Stock of the Day Worker URL>
#   NEXT_PUBLIC_CHAIN_ID=84532

# 4. Start the development server
npm run dev

# 5. Open http://localhost:3000
```

To run the Worker locally, follow the instructions in the Worker directory (`worker/`). The frontend must work with the Worker down: the static fallback serves the Stock of the Day in that case, and the fallback card must say so.

## Testnet faucets (Base Sepolia ETH — free, no real value)

- Coinbase faucet: `https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet`
- Alchemy faucet: `https://www.alchemy.com/faucets/base-sepolia`
- QuickNode faucet: `https://faucet.quicknode.com/base/sepolia`
- Base faucet directory: `https://docs.base.org/base-chain/tools/network-faucets`

Use a test-only wallet. Never use a wallet that holds real funds, and never enter a seed phrase or private key into the app, a faucet, or a form.

## Project structure

```text
stonkbell/
├── README.md                 # This file
├── docs/
│   ├── README.md             # Project README (same as root)
│   ├── QC-CHECKLIST.md       # End-to-end test plan with pass/fail boxes
│   ├── DEMO-SCRIPT.md        # Under-2-minute Loom script + X post copy
│   └── NIGHTLY-QC-PACKAGE.md # Nightly report format for the coordinator
├── qc/                       # QC evidence: screenshots, transaction hashes, test logs
├── frontend/                 # App source (built by the frontend agent)
├── contracts/                # Solidity source (built by the contract agent)
└── worker/                   # Cloudflare Worker — Stock of the Day proxy + fallback
```

## Documentation

- **QC Checklist** — `docs/QC-CHECKLIST.md` — the full end-to-end test plan. Nothing is "done" until its release blockers pass on the live URL.
- **Demo Script** — `docs/DEMO-SCRIPT.md` — shot-by-shot script for the under-2-minute Loom demo, full narration, and the X post copy.
- **Nightly QC Package** — `docs/NIGHTLY-QC-PACKAGE.md` — the format of the nightly report handed to Defvy at 22:00+ WIB.

## What was built during December 5–12, 2026

- **December 5:** Project scaffold, QC checklist, demo script, README, and nightly report format prepared in advance so verification could start the moment the first build landed.
- **December 5–12:** Frontend, contract, and Worker built in parallel by sibling agents — Stock of the Day (Worker proxy + static fallback), Meme Studio mint flow, one-wallet-one-vote-per-day, check-in streaks, leaderboard, 1080 × 1350 share cards, read-only mode, US-gate, and full disclaimers.
- **December 12:** Final full-QC pass on the production URL, demo recorded on the live app, public X post with video tagging @buildonbase, and submission before 23:59 UTC (internal deadline 18:00 WIB).

_If you are reading this after the build: the dated entries above should be replaced with the actual ship log — what landed, on which day, with the live URL and contract address. A build log written from memory after the fact is not a substitute for the nightly packages in `docs/`._

## Disclaimers — read before using

- **Paper / simulated only.** StonkBell is a paper-trading simulation. No real stocks are bought or sold.
- **Testnet only.** StonkBell runs on Base Sepolia (Chain ID 84532). All tokens, balances, and NFTs are testnet assets with no real value.
- **The token is not a share.** A minted meme is a testnet collectible. It is not a share, not equity, and not ownership in any company. It confers no dividend and no claim on any company.
- **No voting rights.** Minting or holding a meme gives no voting rights in any company. "Vote" in StonkBell means voting for a meme in a game, nothing else.
- **NAV is a reference value, not a live price.** Any NAV or price figure shown is an indicative reference value, not a live market price and not a tradable price.
- **Educational only — not investment advice.** StonkBell is an educational simulation. Nothing in it is investment advice or a recommendation to buy or sell any security.
- **No endorsement.** StonkBell is not affiliated with, sponsored by, or endorsed by Base, Coinbase, Apple, Nvidia, Tesla, Alphabet, Microsoft, Amazon, or Meta. Company names are used only as the subject of a paper reference.
- **No US trading.** StonkBell does not offer trading to users in the United States.
- **No real money, no custody.** StonkBell holds no user funds and never asks for real money. Never send real funds to any address associated with this project.

## License

_Fill in: e.g. MIT — add a LICENSE file at the project root before submission if the builders choose one._
