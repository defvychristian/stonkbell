# StonkBell — QC Checklist

> **Track:** Base Stocks Maxxing — Meme track
> **Network:** Base Sepolia testnet ONLY — Chain ID `84532`
> **Deadline:** Submit December 12, 2026, 23:59 UTC (internal deadline December 12, 2026, 18:00 WIB)
> **Status of this document:** Prepared in advance on December 5, 2026, so verification can run the moment the frontend, contract, and Worker land. Nothing in this checklist is a claim that a test has already passed.
> **Budget:** Zero. Testnet only. No real money, no custody, no token launch, no US trading.

## How to use this checklist

1. Work top to bottom. Do not skip a section because an earlier section passed.
2. Every item has a checkbox. Mark `[x]` only after the exact expected result was observed, not after it "looked fine."
3. Record evidence for every FAIL and every BLOCKED item: URL, wallet address used, transaction hash, screenshot file name, and the exact error text.
4. A single FAIL in Section A (Release Blockers) blocks the demo recording and the submission. A FAIL anywhere else must be listed in the Nightly QC Package as a known issue with an owner and a fix date.
5. Re-run the full checklist after every deploy. A deploy that was not re-checked is treated as untested.

### Test environment (fill in before every run)

| Field | Value |
|---|---|
| Date / time (WIB) | _YYYY-MM-DD HH:MM WIB_ |
| Tester | _name_ |
| Live URL tested | _https://…_ |
| Commit / deploy tested | _commit hash or deploy ID_ |
| Contract address tested | `0x…` (Base Sepolia) |
| Worker URL tested | _https://…_ |
| Browser + version | _e.g. Chrome 142 on Android / desktop_ |
| Wallet used | _e.g. MetaMask test-only wallet_ |
| Test wallet address | `0x…` |
| Base Sepolia ETH balance at start | _… ETH_ |

### Test wallets

- Use a **test-only wallet** created for this project. Never use a wallet that holds real funds.
- Keep at least **two** test wallets funded: Wallet A (primary tester) and Wallet B (second voter, to prove one-wallet-one-vote isolation).
- Never paste a seed phrase or private key into the app, a faucet, a form, or a chat.

### Reference links

- Base Sepolia RPC: `https://sepolia.base.org`
- Base Sepolia explorer: `https://sepolia.basescan.org`
- Base Sepolia faucets:
  - Coinbase faucet: `https://www.coinbase.com/faucets/base-ethereum-sepolia-faucet`
  - Alchemy faucet: `https://www.alchemy.com/faucets/base-sepolia`
  - QuickNode faucet: `https://faucet.quicknode.com/base/sepolia`
  - Base faucet directory: `https://docs.base.org/base-chain/tools/network-faucets`
- Base docs (network details): `https://docs.base.org`

---

## A. Release Blockers — all must PASS before demo recording or submission

| # | Check | Expected result | Result |
|---|---|---|---|
| A1 | Live URL returns HTTP 200 | The production URL loads with status 200 (check with `curl -s -o /dev/null -w "%{http_code}" <LIVE_URL>`). No 404, no 500, no blank page, no hosting placeholder. | ☐ PASS / ☐ FAIL |
| A2 | App renders on first load | Hero, Stock of the Day, Meme Studio, leaderboard, and footer all render within 5 seconds on a normal connection. No infinite spinner. | ☐ PASS / ☐ FAIL |
| A3 | No console errors on load | Browser console shows zero uncaught errors and zero failed asset requests on the home page. | ☐ PASS / ☐ FAIL |
| A4 | Wallet connect on Base Sepolia | Connect prompts the wallet, switches (or asks to switch) to Base Sepolia, Chain ID `84532`, and shows the connected address. | ☐ PASS / ☐ FAIL |
| A5 | Wrong-network handling | With the wallet on another network (e.g. Ethereum mainnet), the app shows a clear "Switch to Base Sepolia" prompt and does not let a transaction be sent on the wrong chain. | ☐ PASS / ☐ FAIL |
| A6 | `mintMeme` transaction succeeds | A mint completes on-chain, the wallet shows a confirmed transaction, and the transaction appears on Sepolia Basescan with status Success. Record the hash: `0x…` | ☐ PASS / ☐ FAIL |
| A7 | Minted meme appears in the app | After confirmation, the new meme appears in the gallery / leaderboard with the correct image, caption, and minter address. | ☐ PASS / ☐ FAIL |
| A8 | Vote enforces 1 wallet = 1 vote / day | Wallet A votes once: success. Wallet A votes again the same day on the same meme: the transaction reverts (or the UI blocks it with a clear message) and the vote count does not increase. | ☐ PASS / ☐ FAIL |
| A9 | Second wallet can still vote | Wallet B votes on the same meme the same day: success, and the vote count increases by exactly 1. This proves the limit is per wallet, not global. | ☐ PASS / ☐ FAIL |
| A10 | Check-in streak increments | A first check-in sets the streak to 1. A check-in on the next consecutive day sets it to 2. The streak number shown in the UI matches the on-chain / stored value. | ☐ PASS / ☐ FAIL |
| A11 | Streak resets after a missed day | After a missed calendar day, the next check-in resets the streak to 1 (not 3, not 0). If the builders have not yet shipped a time-travel test path, mark this BLOCKED and record the agreed verification method — do not mark it PASS on assumption. | ☐ PASS / ☐ FAIL / ☐ BLOCKED |
| A12 | Leaderboard updates | After a mint and a vote, the leaderboard order and counts update without a manual page reload (or after one reload at most) and match the on-chain counts. | ☐ PASS / ☐ FAIL |
| A13 | Share card renders 1080 × 1350 | The share card exports at exactly 1080 × 1350 px, opens correctly on mobile, and shows no clipped text, no cut-off logo, and no overlapping elements. | ☐ PASS / ☐ FAIL |
| A14 | Read-only mode works without a wallet | With no wallet connected, Stock of the Day, the gallery, and the leaderboard are all readable. Mint, vote, and check-in show a clear "Connect wallet to continue" state instead of crashing or silently failing. | ☐ PASS / ☐ FAIL |
| A15 | US-gate present | The US restriction notice is visible before any interactive feature is used (see Section F). | ☐ PASS / ☐ FAIL |
| A16 | All disclaimers present on every page | Every disclaimer in Section F appears on the home page and on every sub-page / view. | ☐ PASS / ☐ FAIL |
| A17 | All copy is English | The language scan in Section G returns zero matches in product copy. | ☐ PASS / ☐ FAIL |
| A18 | No real-money path exists | No fiat on-ramp, no real-token purchase, no custody flow, and no mainnet network option is reachable from the UI. | ☐ PASS / ☐ FAIL |

**Release-blocker verdict:** ☐ ALL PASS — cleared for demo recording · ☐ NOT CLEARED — see fails below

Fails / blockers (copy this block per failure):

```text
ID: A__
Observed:
Expected:
Evidence (URL / tx hash / screenshot):
Severity: Blocker
Owner:
Fix due:
```

---

## B. Stock of the Day — Worker proxy and static fallback

The Stock of the Day is the daily hero feature. It must never show a blank card, even when the data source is down.

| # | Check | Expected result | Result |
|---|---|---|---|
| B1 | Loads via Worker proxy (happy path) | With the Worker healthy, Stock of the Day loads with a company name, ticker symbol, and a reference NAV / price figure, plus the date it refers to. | ☐ PASS / ☐ FAIL |
| B2 | Data is labelled as a reference value | The figure is labelled as a reference / indicative value, never as a live price, a quote, or a tradable price. The words "live price" do not appear anywhere near it. | ☐ PASS / ☐ FAIL |
| B3 | Fallback when the Worker / API is down | With the Worker stopped or the upstream API unreachable, the page still shows a Stock of the Day from the bundled static fallback, with a visible "Offline data — showing saved reference data" (or equivalent) note. No blank card, no spinner forever, no error dump. | ☐ PASS / ☐ FAIL |
| B4 | Fallback data is dated | The fallback card shows the date of the saved data, so a reader can tell it is not today's data. | ☐ PASS / ☐ FAIL |
| B5 | No stale-data silent pass | If the fallback data is more than 7 days old, the card says so explicitly instead of presenting it as current. | ☐ PASS / ☐ FAIL |
| B6 | Ticker set is correct | The rotation only uses the approved set: Apple (AAPL), Nvidia (NVDA), Tesla (TSLA), Alphabet (GOOGL), Microsoft (MSFT), Amazon (AMZN), Meta (META). No other ticker appears. | ☐ PASS / ☐ FAIL |
| B7 | No endorsement implied | Company names and logos (where used) appear only as the subject of a paper/simulated reference, with the no-endorsement disclaimer adjacent. Nothing implies Apple, Nvidia, Tesla, Alphabet, Microsoft, Amazon, or Meta endorses StonkBell. | ☐ PASS / ☐ FAIL |
| B8 | Worker response is fast enough | Stock of the Day data arrives in under 3 seconds on a normal connection. Record the observed time: ___ s. | ☐ PASS / ☐ FAIL |

**How to simulate the API-down case:** stop / disable the Worker route (or point the frontend at an unreachable Worker URL in a staging build), reload, and confirm B3–B5. Do this on staging, never by breaking production.

---

## C. Wallet, Mint, Vote, Check-in — on-chain behaviour

Run these on Base Sepolia only. Record every transaction hash.

**Contract behaviour confirmed from the landed contract (`contracts/src/StonkBell.sol`, spot-checked December 5):** a "day" is a UTC calendar day (`block.timestamp / 1 days`); the vote limit is **one vote per wallet, per meme, per day** (a wallet may vote for a different meme the same day); check-in reverts if already checked in today and resets the streak to 1 after a missed day. The UI, the demo narration, and the README must describe exactly this rule — "one vote per wallet per day" without "per meme" is inaccurate and must not ship. If the builders change the contract rule, update this note, the README, and the demo script together.

### C1. Wallet connect

| # | Check | Expected result | Result |
|---|---|---|---|
| C1.1 | Connect button is visible and labelled | "Connect Wallet" (or equivalent) is visible in the header on desktop and mobile. | ☐ PASS / ☐ FAIL |
| C1.2 | Connect succeeds | After approval, the header shows a shortened address (e.g. `0x1234…abcd`). | ☐ PASS / ☐ FAIL |
| C1.3 | Disconnect works | Disconnect returns the app to read-only mode; mint / vote / check-in buttons revert to the connect prompt. | ☐ PASS / ☐ FAIL |
| C1.4 | Reconnect persists across reload | After a page reload, the wallet reconnects automatically (or after one click) without an error. | ☐ PASS / ☐ FAIL |
| C1.5 | No wallet installed | In a browser with no wallet extension, clicking Connect shows a clear message telling the user to install a wallet, instead of a blank error. | ☐ PASS / ☐ FAIL |

### C2. Mint (`mintMeme`)

| # | Check | Expected result | Result |
|---|---|---|---|
| C2.1 | Mint form validates input | An empty caption, or a missing image, is rejected with a clear inline message before any transaction is offered. | ☐ PASS / ☐ FAIL |
| C2.2 | Mint prompts exactly one transaction | The wallet shows one transaction, on Base Sepolia, to the StonkBell contract address. Gas is paid in testnet ETH only. | ☐ PASS / ☐ FAIL |
| C2.3 | Mint confirms on-chain | Transaction status on Sepolia Basescan is Success. Hash: `0x…` | ☐ PASS / ☐ FAIL |
| C2.4 | Minted meme is retrievable | The new token / meme can be found in the gallery by its caption or minter address. | ☐ PASS / ☐ FAIL |
| C2.5 | User rejects the transaction | Rejecting in the wallet leaves the app in a clean state: no phantom meme, no stuck spinner, and a message that the mint was cancelled. | ☐ PASS / ☐ FAIL |
| C2.6 | Mint without enough testnet ETH | With an unfunded wallet, the app shows a clear "You need Base Sepolia testnet ETH" message with a faucet link, instead of a raw RPC error. | ☐ PASS / ☐ FAIL |
| C2.7 | Contract address matches | The address the wallet transacts with matches the contract address published in the README and on Basescan. | ☐ PASS / ☐ FAIL |

### C3. Vote (1 wallet = 1 vote / day)

| # | Check | Expected result | Result |
|---|---|---|---|
| C3.1 | First vote succeeds | Wallet A votes on Meme X: success, count increases by 1. Hash: `0x…` | ☐ PASS / ☐ FAIL |
| C3.2 | Double vote same day reverts / is blocked | Wallet A votes again on Meme X the same day: the transaction reverts, or the UI blocks it before sending. The count does not change. Record the revert message if shown: ___ | ☐ PASS / ☐ FAIL |
| C3.3 | Vote on a different meme | Wallet A votes on Meme Y the same day: confirm whether the limit is per meme per day or per wallet per day, and record the actual rule here: ___ . The UI text must describe the actual rule, not a different one. | ☐ PASS / ☐ FAIL |
| C3.4 | Vote count matches on-chain | The count shown in the UI equals the count read from the contract / Basescan for that meme. | ☐ PASS / ☐ FAIL |
| C3.5 | Vote without a wallet | Logged-out user clicks Vote: clear "Connect wallet to vote" state, no transaction attempted. | ☐ PASS / ☐ FAIL |
| C3.6 | Vote resets the next day | On the next calendar day (UTC — record which timezone the contract uses: ___), Wallet A can vote again. If this cannot be tested before launch, mark BLOCKED with the planned verification date. | ☐ PASS / ☐ FAIL / ☐ BLOCKED |

### C4. Check-in and streak

| # | Check | Expected result | Result |
|---|---|---|---|
| C4.1 | First check-in | Streak shows 1 after the first check-in. Hash: `0x…` | ☐ PASS / ☐ FAIL |
| C4.2 | Second check-in same day | A second check-in on the same day is rejected or ignored with a clear message; the streak does not increase to 2. | ☐ PASS / ☐ FAIL |
| C4.3 | Consecutive-day check-in | Check-in on the next consecutive day increases the streak by exactly 1. | ☐ PASS / ☐ FAIL |
| C4.4 | Missed-day reset | After one missed calendar day, the next check-in resets the streak to 1. | ☐ PASS / ☐ FAIL / ☐ BLOCKED |
| C4.5 | Streak display matches state | The streak badge, the profile view, and the share card (if it shows a streak) all show the same number. | ☐ PASS / ☐ FAIL |
| C4.6 | Check-in without a wallet | Logged-out user clicks Check-in: clear "Connect wallet to check in" state, no transaction attempted. | ☐ PASS / ☐ FAIL |

**Open question for the builders — answer before the demo is recorded:**
Which timezone defines a "day" for votes and streaks (UTC or WIB)? The UI, the contract, and this checklist must all use the same answer. Current answer: ___

---

## D. Leaderboard and gallery

| # | Check | Expected result | Result |
|---|---|---|---|
| D1 | Leaderboard loads | Ranked list loads with meme, minter (shortened address), vote count, and rank. | ☐ PASS / ☐ FAIL |
| D2 | Ranking order is correct | Items are ordered by vote count descending. Ties are broken by a stated, stable rule (record it: ___). | ☐ PASS / ☐ FAIL |
| D3 | Leaderboard updates after a vote | Within 30 seconds of a confirmed vote (or after one reload), the leaderboard reflects the new count and order. | ☐ PASS / ☐ FAIL |
| D4 | Leaderboard updates after a mint | A newly minted meme appears on the leaderboard / gallery without requiring a redeploy. | ☐ PASS / ☐ FAIL |
| D5 | Empty state | If there are no memes yet, the gallery shows a friendly empty state with a call to action to mint the first one — not a blank page. | ☐ PASS / ☐ FAIL |
| D6 | No duplicate entries | The same meme never appears twice in the same list. | ☐ PASS / ☐ FAIL |
| D7 | Long captions do not break the layout | A caption of 200 characters wraps cleanly and does not overflow its card or push other cards out of alignment. | ☐ PASS / ☐ FAIL |

---

## E. Share card — 1080 × 1350

The share card is the main distribution asset for the X post. It must be flawless on a phone screen, because that is where it will be judged.

| # | Check | Expected result | Result |
|---|---|---|---|
| E1 | Exact dimensions | Exported image is exactly 1080 × 1350 px. Verify with `file share-card.png` or an image inspector. Actual: ___ × ___ px. | ☐ PASS / ☐ FAIL |
| E2 | No clipped text on mobile | Open the card on a phone (or a 390 px wide viewport). Every line of text is fully visible: title, caption, ticker, streak, and disclaimer line. | ☐ PASS / ☐ FAIL |
| E3 | No overlapping elements | No text overlaps a logo, badge, or image edge at 100% zoom. Check the bottom third of the card especially. | ☐ PASS / ☐ FAIL |
| E4 | Small text is legible at 100% zoom | Zoom to 100% on the smallest text (disclaimer, footer). Every word is readable; no blurry or cut-off glyphs. | ☐ PASS / ☐ FAIL |
| E5 | Branding is correct | "StonkBell" name and mark are spelled correctly and are not stretched, pixelated, or cropped. | ☐ PASS / ☐ FAIL |
| E6 | Disclaimer fits on the card | The card carries a short disclaimer line (paper / simulated, testnet only). It is fully visible and not truncated with "…". | ☐ PASS / ☐ FAIL |
| E7 | Card matches the meme it shares | The image, caption, ticker, and vote count on the card match the meme it was generated from. | ☐ PASS / ☐ FAIL |
| E8 | Download / share works on mobile | The download (or native share) action completes on a phone without an error, and the saved file is the 1080 × 1350 image. | ☐ PASS / ☐ FAIL |
| E9 | Card looks right in the X composer preview | Upload the card to a draft X post (do not publish). The preview crops nothing important. | ☐ PASS / ☐ FAIL |

---

## F. US-gate, disclaimers, and legal copy

Every disclaimer below must appear on **every page / view** of the app (home, Meme Studio, gallery, leaderboard, share view, footer). A disclaimer that exists only on the home page is a FAIL.

### F1. Required statements (exact meaning — wording may be tightened by the builders, but no element may be dropped)

| # | Required statement | Where checked |
|---|---|---|
| F1.1 | Paper / simulated only — no real trading. StonkBell is a paper-trading simulation. No real stocks are bought or sold. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.2 | Testnet only — Base Sepolia (Chain ID 84532). All tokens and balances are testnet assets with no real value. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.3 | The token / meme asset is not a share. It confers no ownership, no dividend, and no claim on any company. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.4 | No voting rights. Holding or minting a meme gives no voting rights in any company. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.5 | NAV is a reference value, not a live price. Any NAV or price figure shown is an indicative reference value, not a live market price and not a tradable price. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.6 | Educational only — not investment advice. StonkBell is an educational simulation, not investment advice, not a recommendation to buy or sell any security. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.7 | No endorsement by Base / Coinbase. StonkBell is not affiliated with, sponsored by, or endorsed by Base or Coinbase. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.8 | No endorsement by the named companies. No endorsement by Apple, Nvidia, Tesla, Alphabet, Microsoft, Amazon, or Meta. Company names are used only as the subject of a paper reference. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.9 | No US trading. StonkBell does not offer trading to users in the United States. US users are not eligible to trade through StonkBell. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |
| F1.10 | No real money, no custody. StonkBell holds no user funds and never asks for real money. | ☐ Home ☐ Studio ☐ Gallery ☐ Leaderboard ☐ Share |

### F2. US-gate behaviour

| # | Check | Expected result | Result |
|---|---|---|---|
| F2.1 | US notice is shown before interaction | A visitor sees the US restriction notice before minting, voting, or checking in — not only in the footer after scrolling. | ☐ PASS / ☐ FAIL |
| F2.2 | US notice is not dismissible into invisibility | If the notice can be dismissed, it returns on the next visit / session, or it remains permanently in the footer. It must not be dismissible forever with one click. | ☐ PASS / ☐ FAIL |
| F2.3 | No "trade" language for US users | Nowhere does the app invite a US user to "trade," "buy," or "invest" in a real stock. All action language is paper / simulated / meme language. | ☐ PASS / ☐ FAIL |

### F3. Forbidden claims (zero tolerance — any one of these is a release blocker)

| # | Forbidden claim | Found? |
|---|---|---|
| F3.1 | Any promise or implication of returns, profit, yield, or gains ("earn," "profit," "10x," "guaranteed"). | ☐ NOT FOUND / ☐ FOUND — FAIL |
| F3.2 | Any claim that a meme token is a share, equity, or ownership in a company. | ☐ NOT FOUND / ☐ FOUND — FAIL |
| F3.3 | Any "live price," "real-time price," or "current market price" label on a reference figure. | ☐ NOT FOUND / ☐ FOUND — FAIL |
| F3.4 | Any claim of endorsement, partnership, or affiliation with Base, Coinbase, Apple, Nvidia, Tesla, Alphabet, Microsoft, Amazon, or Meta. | ☐ NOT FOUND / ☐ FOUND — FAIL |
| F3.5 | Any invitation to trade with real money, deposit funds, or connect a mainnet wallet. | ☐ NOT FOUND / ☐ FOUND — FAIL |
| F3.6 | Any price prediction or investment recommendation. | ☐ NOT FOUND / ☐ FOUND — FAIL |

---

## G. Language check — all copy in English

Product-facing copy must be 100% English. Run this scan against the frontend source and the built output before every nightly package.

### G1. Automated scan

Run from the project root (adjust the path to the frontend source directory if it differs):

```bash
# Scan frontend source for non-English words (detection list only — these words must not appear in product copy)
grep -rniE "yang|dan|atau|dengan|untuk|dari|adalah|ini|itu|tidak|bisa|jangan|sudah|belum|kalau|karena|saat|hari|cek|lihat|bagikan|masuk|keluar|dompet|beli|jual|harga|untung|rugi|gratis|ayo|yuk|banget|dong|nya|kamu|kami|kita|anda|saya|gue|gw|lu|bro|sis|bos|gas|mantap|keren|seru|lucu|cepat|mudah|baru|lama|semua|juga|hanya|sangat|lebih|kurang|besar|kecil|baik|buruk|benar|salah|tunggu|sebentar|nanti|sekarang|kemarin|besok|pagi|siang|sore|malam|senin|selasa|rabu|kamis|jumat|sabtu|minggu|januari|februari|maret|april|mei|juni|juli|agustus|september|oktober|november|desember" \
  --include="*.tsx" --include="*.ts" --include="*.jsx" --include="*.js" \
  --include="*.html" --include="*.json" --include="*.md" \
  frontend/src frontend/public 2>/dev/null
```

Also scan the built output:

```bash
grep -rniE "yang|dan|atau|dengan|untuk|dari|adalah|ini|itu|tidak|bisa|jangan" \
  frontend/dist frontend/build 2>/dev/null | head -50
```

**Expected result:** zero matches in product copy. Any match must be triaged:

| # | Check | Result |
|---|---|---|
| G1.1 | Source scan returns zero matches in user-facing strings | ☐ PASS / ☐ FAIL |
| G1.2 | Built-output scan returns zero matches | ☐ PASS / ☐ FAIL |
| G1.3 | Every match found was fixed or documented as a false positive (e.g. a word inside a URL or a code identifier) with the file and line recorded | ☐ PASS / ☐ FAIL |

**Caution:** short words in the list (such as "ini", "itu", "mei") can match inside English words. Confirm each match in context before calling it a failure. Conversely, a clean grep does not excuse a manual read — see G2.

### G2. Manual read-through

| # | Check | Result |
|---|---|---|
| G2.1 | Home page read top to bottom: every heading, button, label, placeholder, tooltip, and error message is English. | ☐ PASS / ☐ FAIL |
| G2.2 | Meme Studio read top to bottom: every label, placeholder, and error message is English. | ☐ PASS / ☐ FAIL |
| G2.3 | Wallet / transaction states (connecting, confirming, success, rejected, failed, insufficient funds) are all English. | ☐ PASS / ☐ FAIL |
| G2.4 | Share card text is English. | ☐ PASS / ☐ FAIL |
| G2.5 | Footer, disclaimers, and the US notice are English. | ☐ PASS / ☐ FAIL |
| G2.6 | No placeholder / lorem ipsum text remains anywhere. | ☐ PASS / ☐ FAIL |

---

## H. Design QC (per project design standard)

A text-correct screen can still fail design QC. Run this pass on a real phone and on desktop, at 100% zoom, on the live URL — never from a chat thumbnail.

| # | Check | Expected result | Result |
|---|---|---|---|
| H1 | Dead space | No viewport has more than 15% empty, purposeless space. The bottom third of the hero is not empty floor / blank background. | ☐ PASS / ☐ FAIL |
| H2 | Grounding | Every product visual, card, and badge sits on a surface or connects to another element. Nothing floats in empty space with no anchor. | ☐ PASS / ☐ FAIL |
| H3 | No accidental overlap | No badge, card, or button covers another element, a light, a logo, or a line of text. Check every badge position at mobile width. | ☐ PASS / ☐ FAIL |
| H4 | CTA placement | The primary call-to-action never collides with a product edge, an image edge, or the viewport edge. No arrow or chevron points at empty space. | ☐ PASS / ☐ FAIL |
| H5 | Small text at 100% zoom | Zoom to 100% on all small text, seals, and logos. Every word is sharp and legible; no text is rendered as a blurry image. | ☐ PASS / ☐ FAIL |
| H6 | Side-by-side vs. reference | The built screen is compared side by side with the approved design reference. The build does not lose composition quality from the reference (no added void, no looser spacing, no missing anchor). | ☐ PASS / ☐ FAIL |
| H7 | Mobile at native size | Every key screen is previewed at real phone size (390 px wide), not only on a desktop browser narrowed down. Touch targets are at least 44 × 44 px. | ☐ PASS / ☐ FAIL |
| H8 | Contrast | Body text, buttons, and disclaimer text meet readable contrast on both light and dark surfaces used in the app. | ☐ PASS / ☐ FAIL |
| H9 | No horizontal scroll | No page scrolls sideways at 390 px, 768 px, or 1280 px width. | ☐ PASS / ☐ FAIL |
| H10 | Loading states look intentional | Spinners and skeletons look designed, not like a broken page. A loading Stock of the Day card keeps its layout instead of collapsing. | ☐ PASS / ☐ FAIL |

**Design QC evidence:** attach one full-page screenshot per key screen (home, Meme Studio, gallery, leaderboard, share card) at mobile width, plus one desktop screenshot of the home page.

---

## I. Read-only mode and error handling

| # | Check | Expected result | Result |
|---|---|---|---|
| I1 | Read-only browsing | Without a wallet, all public content (Stock of the Day, gallery, leaderboard) loads fully. | ☐ PASS / ☐ FAIL |
| I2 | Gated actions explain themselves | Mint, vote, and check-in without a wallet each show a clear connect prompt. | ☐ PASS / ☐ FAIL |
| I3 | Transaction failure is explained | A failed transaction shows a plain-English explanation and a next step — never a raw RPC error as the only message. | ☐ PASS / ☐ FAIL |
| I4 | Offline behaviour | With the network disconnected, the app shows a clear offline message instead of an endless spinner. | ☐ PASS / ☐ FAIL |
| I5 | Slow network behaviour | On a throttled connection, content appears progressively; the layout does not jump violently as images load. | ☐ PASS / ☐ FAIL |
| I6 | No wallet drain / approval traps | The app never asks for an unlimited token approval, a signature of an unreadable message, or a mainnet switch. | ☐ PASS / ☐ FAIL |

---

## J. Performance and accessibility (smoke level)

| # | Check | Expected result | Result |
|---|---|---|---|
| J1 | Home page loads in under 5 seconds on a normal connection | Record observed time: ___ s. | ☐ PASS / ☐ FAIL |
| J2 | Images have dimensions / do not shift layout | No visible layout shift as images load on the home page. | ☐ PASS / ☐ FAIL |
| J3 | Keyboard navigation | Tab reaches the connect button, mint, vote, and check-in controls in a sensible order; focus is visible. | ☐ PASS / ☐ FAIL |
| J4 | Alt text | Every informative image has alt text. Decorative images are marked decorative. | ☐ PASS / ☐ FAIL |
| J5 | Colour is not the only signal | Success / error states use text or an icon as well as colour. | ☐ PASS / ☐ FAIL |

---

## K. Pre-submission gate (run once, December 12, before the demo is recorded)

| # | Check | Result |
|---|---|---|
| K1 | Full checklist Sections A–J re-run on the final production URL after the final deploy. | ☐ PASS / ☐ FAIL |
| K2 | Contract address in the README, the app, and Basescan all match. | ☐ PASS / ☐ FAIL |
| K3 | Demo video watched end to end: every on-screen action in the video matches the live app (no mocked UI, no slideshow, no pre-recorded stand-in). | ☐ PASS / ☐ FAIL |
| K4 | X post draft reviewed: video attached, @buildonbase tagged, live link included, #StocksMaxxing included, no return claims, no "live price" language. | ☐ PASS / ☐ FAIL |
| K5 | Submission form fields prepared (project name, description, live URL, video URL, contract address) and double-checked against the live app. | ☐ PASS / ☐ FAIL |
| K6 | One final language scan (Section G) returns zero matches. | ☐ PASS / ☐ FAIL |
| K7 | One final disclaimer sweep (Section F) confirms every disclaimer on every page. | ☐ PASS / ☐ FAIL |

---

## Sign-off

| Role | Name | Date (WIB) | Verdict |
|---|---|---|---|
| QC lead | | | ☐ PASS — cleared for demo / submit · ☐ FAIL — not cleared |
| Frontend builder | | | |
| Contract builder | | | |
| Coordinator (Defvy) | | | ☐ Approved to record demo · ☐ Approved to submit |

**Known issues carried forward (copy to the Nightly QC Package):**

1. ___
2. ___
3. ___

---

*StonkBell is a paper-trading simulation on the Base Sepolia testnet. No real money, no custody, no real shares. Educational only — not investment advice.*
