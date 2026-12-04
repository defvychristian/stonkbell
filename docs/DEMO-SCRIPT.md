# StonkBell — Demo Script (Loom, under 2 minutes)

> **Track:** Base Stocks Maxxing — Meme track
> **Format:** Loom screen recording with voiceover, real live app only
> **Target length:** 1 minute 45 seconds (hard limit: under 2:00)
> **Language:** English only — narration, on-screen text, and captions
> **Network shown on screen:** Base Sepolia testnet ONLY (Chain ID 84532)
> **Rule:** True motion only. No slideshow, no mocked UI, no pre-recorded stand-in footage, no static screenshots held on screen while the voiceover describes an action. Every action the narration describes must be performed live in the recording.

## Before you press record

- [ ] Full QC Checklist (`QC-CHECKLIST.md`, Sections A–J) passed on the exact production URL you will record. Do not record on localhost or staging.
- [ ] Test-only wallet funded with Base Sepolia testnet ETH. Confirm the wallet is on Base Sepolia (Chain ID 84532) before recording.
- [ ] One meme ready to mint: image prepared, caption written in English, ticker picked (Apple / Nvidia / Tesla / Alphabet / Microsoft / Amazon / Meta).
- [ ] One vote target picked in advance (a meme you have not voted on today with this wallet).
- [ ] Check-in not yet done today with this wallet, so the streak increment is visible on camera.
- [ ] Browser is clean: close unrelated tabs, hide bookmarks bar clutter, set zoom to 100%, phone-width check already done separately (do not record the mobile check — record desktop, and show the share card file itself).
- [ ] Disclaimer bar and US notice are visible on screen at the start of the recording. If they are not, stop and fix the build — do not record around them.
- [ ] Do a 10-second test recording first. Check audio levels, mouse visibility, and that the wallet pop-up is readable. Then record the real take in one continuous pass if possible; if you must cut, cut only between shots, never inside a transaction confirmation.
- [ ] Keep the wallet address visible only as a shortened address. Never show a seed phrase, private key, or full transaction signing payload on screen.

## Shot list

Total: 1:45. Timings are targets — if a transaction confirms slowly, let the shot run long and trim a later pause, but never exceed 2:00 in the final cut.

### Shot 1 — Hook (0:00–0:12)

**On screen:** StonkBell home page, full view. Mouse rests on the hero. The "paper trading" and "testnet only" labels are visible.

**Narration (read exactly):**

> "This is StonkBell — paper trading on Base Sepolia, turned into a daily meme game. No real money. No real shares. Just one stock a day, and a community that memes it."

**Action:** None. Hold the home page for the full 12 seconds so the viewer reads the hero and the disclaimer.

**Do not say:** anything about returns, profit, earnings, or price predictions. Do not say "live price."

---

### Shot 2 — Stock of the Day (0:12–0:30)

**On screen:** Scroll to the Stock of the Day card. Hover the reference figure so its label is readable.

**Narration (read exactly):**

> "Every day, StonkBell picks one Stock of the Day. Today it is Nvidia. The number you see is a reference value — not a live price, and not something you can trade. It is the prompt for today's memes."

**Action:** Click into the Stock of the Day card if it expands to detail; otherwise hold the card in frame for the full shot. Point at the date on the card so the viewer sees it is today's pick.

**QC note:** If the Worker is down during recording, the fallback card must be showing with its "saved reference data" note. Do not hide that note, and do not re-record to pretend the live feed was up.

---

### Shot 3 — Meme Studio (0:30–0:50)

**On screen:** Meme Studio. The prepared image and caption are entered live: paste the caption on camera, pick the ticker.

**Narration (read exactly):**

> "In Meme Studio, you turn that stock into a meme. Pick the ticker, add your caption, and your meme is ready to mint on Base Sepolia."

**Action:** Type or paste the caption on camera. Select the ticker matching the Stock of the Day. Do not pre-fill the form before recording — the viewer must see the meme being made.

---

### Shot 4 — Mint (0:50–1:10)

**On screen:** Click Mint. Wallet pop-up appears. Confirm the transaction on Base Sepolia. Wait for the confirmation state in the app, then show the new meme in the gallery.

**Narration (read exactly):**

> "Minting puts your meme on chain as a testnet collectible. It is not a share, it carries no voting rights, and it is worth nothing in the real world. It is a game piece — and it is yours."

**Action:** Confirm the transaction in the wallet on camera. Wait for the app to show the confirmed state. Click through to the gallery and show the new meme with your address as minter. If confirmation takes more than 15 seconds, keep the waiting state in the recording — do not cut to a fake "success" screen.

**On-screen proof to capture:** the confirmed transaction state, and the meme visible in the gallery. The transaction hash must be retrievable on Sepolia Basescan after recording (record it in the QC log).

---

### Shot 5 — Vote (1:10–1:25)

**On screen:** Gallery / leaderboard. Click Vote on the pre-picked meme. Confirm in the wallet. Show the vote count increasing by one.

**Narration (read exactly):**

> "The community votes once per wallet, per meme, per day. One vote, one wallet — no farming, no second vote on the same meme. The leaderboard moves with every vote."

**Action:** Vote once. Show the count before and after. Do not attempt a second vote on camera — the double-vote revert is verified in the QC Checklist (Section C3), not in the demo.

---

### Shot 6 — Streak and share card (1:25–1:40)

**On screen:** Click Check-in. Show the streak incrementing (for example, from 1 to 2). Then open the share card and show the 1080 × 1350 export.

**Narration (read exactly):**

> "Check in daily to build your streak. Then share your meme as a card — made for the feed, ready to post."

**Action:** Check in on camera and hold the updated streak number in frame for 3 seconds. Open the share card full-screen for at least 5 seconds so the viewer can read it: image, caption, ticker, and the short disclaimer line must all be legible.

---

### Shot 7 — Closing and disclaimer (1:40–1:45)

**On screen:** Back to the home page. Footer disclaimers visible. Mouse still.

**Narration (read exactly):**

> "StonkBell — paper trading, memed daily, on Base Sepolia. Educational only. Not investment advice."

**Action:** Hold the footer in frame for the final 5 seconds. End the recording here. Do not add an end card that is not part of the live app.

---

## Full narration script (read-through copy)

Read this aloud once before recording to check timing. It should take about 1 minute 30 seconds at a calm pace, leaving room for the transaction waits.

> "This is StonkBell — paper trading on Base Sepolia, turned into a daily meme game. No real money. No real shares. Just one stock a day, and a community that memes it.
>
> Every day, StonkBell picks one Stock of the Day. Today it is Nvidia. The number you see is a reference value — not a live price, and not something you can trade. It is the prompt for today's memes.
>
> In Meme Studio, you turn that stock into a meme. Pick the ticker, add your caption, and your meme is ready to mint on Base Sepolia.
>
> Minting puts your meme on chain as a testnet collectible. It is not a share, it carries no voting rights, and it is worth nothing in the real world. It is a game piece — and it is yours.
>
> The community votes once per wallet, per meme, per day. One vote, one wallet — no farming, no second vote on the same meme. The leaderboard moves with every vote.
>
> Check in daily to build your streak. Then share your meme as a card — made for the feed, ready to post.
>
> StonkBell — paper trading, memed daily, on Base Sepolia. Educational only. Not investment advice."

**Word check before publishing:** the narration contains no return claim, no profit promise, no "live price," no "buy this stock," and no endorsement claim. If any line is changed during recording, re-check it against the forbidden-claims list in `QC-CHECKLIST.md`, Section F3.

## Recording checklist (after the take)

- [ ] Final length is under 2:00. Actual: ___:___
- [ ] Every shot shows the live app — no still image held for more than 3 seconds, no mocked screen.
- [ ] Wallet network badge shows Base Sepolia (84532) in at least one shot.
- [ ] Disclaimer / US notice is visible in Shot 1 and Shot 7.
- [ ] The words "reference value" are spoken in Shot 2; the words "not a share" and "no voting rights" are spoken in Shot 4.
- [ ] Audio is clear, no background music that drowns the voiceover. No music with unclear licensing — silence is acceptable.
- [ ] Captions / subtitles (if added) are in English and match the spoken words.
- [ ] Transaction shown in Shot 4 is verifiable on Sepolia Basescan. Hash: `0x…`
- [ ] Video file exported at 1080p or higher, watched end to end by the QC lead before it is attached to any post.

## X post copy (publish only after the coordinator approves — do not post from this document)

Post the video with the copy below. One post, video attached, link included. Do not post a second version with different wording without QC approval.

```text
StonkBell is live on Base Sepolia. 🛎️

Paper trading, memed daily: one Stock of the Day, one meme, one vote per wallet per meme per day.

Mint a testnet meme, build your check-in streak, share your card.

Testnet only. No real money. Educational, not investment advice.

Try it: <LIVE_URL>

@buildonbase #StocksMaxxing
```

**Pre-post checks:**

- [ ] Video file attached (the final under-2:00 cut, watched end to end).
- [ ] `@buildonbase` tagged exactly as written.
- [ ] `#StocksMaxxing` included.
- [ ] Live URL is the production URL that passed the QC Checklist, not localhost or a staging link.
- [ ] No return claim, no "live price," no "buy," no endorsement claim anywhere in the post text.
- [ ] The post is public (required for entry — confirm visibility after posting).
- [ ] Post URL recorded for the submission form: `https://x.com/…`

## Submission form — fields to prepare (do not submit from this document)

| Field | Value to enter |
|---|---|
| Project name | StonkBell |
| Track | Base Stocks Maxxing — Meme track |
| Live URL | _production URL that passed QC_ |
| Demo video URL | _public X post URL from above (and / or Loom URL if the form asks for one)_ |
| Contract address (Base Sepolia) | `0x…` |
| Contract explorer link | `https://sepolia.basescan.org/address/0x…` |
| Short description | Paper-trading meme game on Base Sepolia: one Stock of the Day, mint a testnet meme, vote once per wallet per day, build a check-in streak. Testnet only, educational only. |

---

*StonkBell is a paper-trading simulation on the Base Sepolia testnet. No real money, no custody, no real shares. Educational only — not investment advice.*
