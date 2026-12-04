# StonkBell — Smart Contract

StonkBell is the on-chain core of **StonkBell — Base Stocks Maxxing** (Meme track).
A minimal ERC-721 collectible for minted memes, with one-vote-per-wallet-per-day
voting and a daily check-in streak. Built for the hackathon submission deadline
**December 12, 2026, 23:59 UTC**.

## Disclaimers — read first

- **Testnet only.** This contract is deployed (or intended to be deployed) on
  **Base Sepolia (chain ID 84532)** only. It is a hackathon demo. Never deploy it
  to mainnet with real funds unless it is re-audited.
- **No real money.** No fees, no payments, no custody, no token launch, no
  financial advice. Minting, voting, and check-ins are free (apart from testnet
  gas, which is worthless Sepolia ETH from a free faucet).
- **Not a security, not an investment.** Meme NFTs minted here are collectibles
  for a game/demo. They represent no equity, no share in any company, no
  dividend, and no claim on any real-world stock.
- **No US trading.** Nothing in this contract trades, lists, or settles US
  stocks or any real securities. Any stock names, tickers, or prices shown in
  the frontend are fictional/demo data for the meme game only.
- **No owner privileges.** There is no owner, no admin, no pause, no upgrade,
  and no backdoor. Once deployed, nobody — including the deployer — can change
  the rules, mint on behalf of others, or freeze tokens.
- ** DYOR / use at your own risk.** Smart contracts are experimental software.
  Do not connect a wallet holding real assets to any demo frontend.

## Contract

- **File:** `src/StonkBell.sol`
- **Solidity:** 0.8.24
- **Base:** OpenZeppelin Contracts v5.4.0 — `ERC721` + `ERC721URIStorage`
  (installed via Foundry; see `lib/openzeppelin-contracts`)
- **Name / symbol:** `StonkBell` / `BELL`
- **Token IDs:** start at `0`, increment by 1 per mint.
- **Days:** a "day" is `block.timestamp / 1 days` (UTC day number).
  `lastCheckIn` returns a day number, not a timestamp.
- **No proxy, no upgradeability, no fees, no owner mint.**

### Functions (exact names — the frontend depends on them)

| Function | Description |
|---|---|
| `mintMeme(string calldata uri) external returns (uint256 tokenId)` | Mint a meme NFT to the caller with the given metadata URI (e.g. an IPFS URI). Emits `MemeMinted`. |
| `vote(uint256 memeId) external` | Vote for a meme. One vote per wallet per meme per day. Reverts with `StonkBell: already voted today` on a double vote, and `StonkBell: meme does not exist` for an unknown meme. Emits `Voted`. |
| `checkIn() external` | Daily check-in. Streak increments on consecutive days, resets to `1` after a missed day. Reverts with `StonkBell: already checked in today` on a double check-in. Emits `CheckedIn`. |
| `totalMemes() external view returns (uint256)` | Total memes minted. |
| `memes(uint256 memeId) external view returns (address creator, string uri, uint256 votes, uint256 day)` | Meme data by token ID (public mapping getter). |
| `getStreak(address user) external view returns (uint256)` | Current check-in streak of a wallet. |
| `lastCheckIn(address user) external view returns (uint256)` | Last check-in **day number** (`block.timestamp / 1 days`) of a wallet; `0` if never checked in. |
| `hasVotedToday(address user, uint256 memeId) external view returns (bool)` | Whether a wallet already voted for a meme today. |

Standard ERC-721 views are also available (`ownerOf`, `balanceOf`, `tokenURI`,
`name`, `symbol`, `supportsInterface`, transfers and approvals).

### Events

```solidity
event MemeMinted(uint256 indexed tokenId, address indexed creator, string uri, uint256 day);
event Voted(uint256 indexed memeId, address indexed voter, uint256 day);
event CheckedIn(address indexed user, uint256 streak, uint256 day);
```

### Known implementation detail

Day `0` (timestamps before 1970-01-02) is a valid day number, and Solidity
mappings default to `0`. The contract therefore tracks explicit
`_hasVoted` / `_hasCheckedIn` flags so a first vote/check-in on day `0` is
never mistaken for a repeat. This was caught by the test suite (see below)
and fixed before deployment.

## Build & test

Requires [Foundry](https://getfoundry.sh/) (`forge` 1.10.1 used here).

```bash
cd contracts
forge build
forge test
```

Test results (Foundry, `forge test`): **11 passed, 0 failed, 0 skipped.**

Covered: mint creates a token with the correct URI/creator; second mint
increments the token ID; vote increments once and reverts on a second vote
the same day; vote works again the next day (`vm.warp`); vote reverts on a
nonexistent meme; check-in streak increments on consecutive days; streak
resets to 1 after a missed day; check-in reverts on a double check-in the
same day; fresh wallet has a zero streak.

## Deploy (Base Sepolia, chain 84532)

See [`DEPLOY.md`](DEPLOY.md) for the deployment status and the exact manual
steps. Deploy script: `script/Deploy.s.sol`.

```bash
forge script script/Deploy.s.sol --rpc-url https://sepolia.base.org \
  --private-key $PRIVATE_KEY --broadcast
```

The deployer key must be a **fresh testnet-only wallet** generated for this
quest only. Never reuse a personal or mainnet key. The deployer private key
lives in a local gitignored `.env` (see `.env.example`) and must never be
committed or shared.

## Frontend integration

- **ABI:** [`abi.json`](abi.json) (extracted from the Foundry build output).
- **Deployment record:** [`deploy-sepolia.json`](deploy-sepolia.json)
  (contract address, transaction hash, Basescan link — filled in once deployed).
- **Network:** Base Sepolia, chain ID `84532`, RPC `https://sepolia.base.org`,
  explorer `https://sepolia.basescan.org`.
- Call `totalMemes()` then `memes(i)` for `i` in `0..totalMemes()-1` to list
  memes. Use `hasVotedToday(user, memeId)` to disable the vote button, and
  `getStreak(user)` / `lastCheckIn(user)` for the streak UI. Note that
  `lastCheckIn` is a day number — compare it with
  `Math.floor(Date.now() / 86400000)` in the frontend, not with a timestamp.
