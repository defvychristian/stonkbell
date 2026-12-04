# Nightly QC Package — Template

> **Purpose:** The exact format the coordinator hands Defvy each night at 22:00+ WIB during the build (December 5–12, 2026).
> **Rule:** One page of signal, no padding. If a section has nothing to report, write "Nothing to report" — never leave it blank, and never invent progress.
> **Language:** English only.
> **How to fill it in:** Copy this template, replace every `_…_` placeholder, delete the italic guidance lines, and send it. Keep the previous night's package for comparison — do not overwrite it.

---

# StonkBell — Nightly QC Package — Night ___ of ___

**Date:** _December __, 2026_
**Sent at:** _22:__ WIB_
**Prepared by:** _coordinator / QC lead name_
**Live URL:** _https://…_ (the exact URL tested tonight)
**Contract (Base Sepolia):** `0x…` — [View on Sepolia Basescan](https://sepolia.basescan.org/address/0x…)
**Build tested:** _commit hash / deploy ID + time deployed (WIB)_

## 1. What changed today

_Bullet list, one line per change. Only things that actually landed on the live URL tonight — not things planned, not things "almost done." Link each item to its evidence (screenshot, transaction hash, or commit) where it exists._

- _Example: Meme Studio mint flow went live on the production URL; mint confirmed on Basescan (hash `0x…`)._
- _Example: Leaderboard now updates after a vote without a reload._
- _Example: Nothing shipped today — the team fixed the Worker fallback; it is on staging, not yet on the live URL._

**Not shipped yet (in progress, not on the live URL):**

- _Example: Check-in streak UI — built, in review, expected tomorrow night._

## 2. Live URL

**Test it yourself:** _https://…_

_If the URL changed since last night, say so here in bold and give the old URL for reference. If the URL is unchanged, write "Same URL as last night."_

## 3. Three screenshots to check

_Attach exactly three screenshots, taken tonight from the live URL on a real phone (or at 390 px width) unless stated otherwise. Name the files exactly as below so Defvy can find them in the package._

| # | Screenshot | What to look at | File |
|---|---|---|---|
| 1 | Home page — Stock of the Day | Is the featured stock clear? Is the reference-value label readable? Any dead space or floating element? | `night-__-01-home.png` |
| 2 | Meme Studio / gallery | Does the mint flow read clearly? Is the newest meme visible with the right caption and ticker? | `night-__-02-studio.png` |
| 3 | Leaderboard or share card | Is the ranking correct? On the share card: is any text clipped or overlapping at 1080 × 1350? | `night-__-03-board-or-card.png` |

_If one of these screens is not built yet, replace it with the most important screen that is built, and say so in one line: "Screenshot 3 shows ___ instead of the leaderboard, because the leaderboard is not on the live URL yet."_

## 4. Three things to tap

_Give Defvy exactly three concrete actions, each doable in under a minute, in order. Each action must work on the live URL tonight — never ask him to tap something that is not shipped._

1. **Tap:** _Example: Open the live URL on your phone, scroll to Stock of the Day, and confirm today's stock is Nvidia._
   **You should see:** _Example: "Nvidia (NVDA)" with a reference value and today's date._
2. **Tap:** _Example: Open Meme Studio and mint the test meme with the caption already filled in._
   **You should see:** _Example: A wallet prompt on Base Sepolia, then the meme in the gallery._
3. **Tap:** _Example: Vote for the top meme on the leaderboard._
   **You should see:** _Example: The vote count go up by 1, and a message if you already voted today._

_If the app is not yet interactive enough for three taps, say so and give the taps that do work, plus one thing to look at instead. Example: "Only one tap works tonight — open the live URL and check the home page. Mint and vote are not on the live URL yet."_

## 5. QC result tonight

_Copy the verdict from the QC Checklist run. Be exact — "mostly passing" is not a result._

| Area | Result |
|---|---|
| Live URL returns 200 | ☐ PASS / ☐ FAIL |
| Stock of the Day loads (Worker or fallback) | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Wallet connect on Base Sepolia | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Mint succeeds + visible on Basescan | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Vote: 1 wallet = 1 vote / day | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Check-in streak | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Leaderboard updates | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Share card 1080 × 1350 | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Read-only mode (no wallet) | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Disclaimers + US-gate on every page | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| All copy in English (grep scan) | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |
| Design QC (dead space / overlap / CTA) | ☐ PASS / ☐ FAIL / ☐ NOT TESTED |

**Overall verdict tonight:** ☐ GREEN — cleared to keep building toward the demo · ☐ YELLOW — progressing, known issues below, no blocker for tomorrow · ☐ RED — blocked, see Section 6

**Full checklist:** `docs/QC-CHECKLIST.md` — run ID / date: _…_

## 6. Known issues

_Every open issue, newest first. No issue is "minor" until it is fixed and re-tested. If the list is empty, write "No known issues tonight."_

| # | Issue | Severity | Since | Owner | Fix due |
|---|---|---|---|---|---|
| 1 | _Example: Double vote does not revert yet — the UI allows a second vote and the count increases._ | Blocker | _Dec 7_ | _contract agent_ | _Dec 8_ |
| 2 | _Example: Share card disclaimer is clipped on the right edge at 1080 × 1350._ | High | _Dec 8_ | _frontend agent_ | _Dec 9_ |
| 3 | _Example: Fallback Stock of the Day shows no date._ | Medium | _Dec 8_ | _worker agent_ | _Dec 9_ |

**Issues fixed since last night:**

- _Example: Wallet connect on the wrong network now shows the "Switch to Base Sepolia" prompt (was: silent failure). Re-tested tonight — PASS._
- _None fixed since last night._

## 7. One decision needed from Defvy

_Exactly one decision. If two things need him, pick the one that blocks tomorrow's work and put the other in Section 6 as an issue. State the options, your recommendation, and the deadline for his answer._

**Decision:** _Example: The demo video needs a meme caption for the Nvidia mint. Option A: "Nvidia runs the game." Option B: "One chip to meme them all."_

**Recommendation:** _Example: Option A — clearer, no jargon, reads well on the share card._

**Needed by:** _Example: Tomorrow, December __, 12:00 WIB — the demo is recorded tomorrow night and the caption must be locked before recording._

**How to answer:** _Reply with "A" or "B" — one letter is enough._

## 8. Tomorrow's plan

_Three bullets maximum. What lands tomorrow night, in order._

1. _Example: Fix the double-vote revert and re-test with two wallets._
2. _Example: Ship the check-in streak UI to the live URL._
3. _Example: Record a 30-second test take of the demo (Shot 1–3 only) for timing._

## 9. Countdown

| Milestone | Date | Status |
|---|---|---|
| Demo recorded on the live app | _Dec __, 2026_ | ☐ Done / ☐ Planned |
| X post published (video + @buildonbase + #StocksMaxxing) | _Dec __, 2026_ | ☐ Done / ☐ Planned |
| Submission form sent | _Dec 12, 2026, before 23:59 UTC_ | ☐ Done / ☐ Planned |
| **Internal deadline** | **Dec 12, 2026, 18:00 WIB** | — |

**Days left to the internal deadline:** ___

---

### Example — filled-in package (Night 1, for reference only)

_Delete this example before sending a real package. It shows the level of detail expected._

# StonkBell — Nightly QC Package — Night 1 of 8

**Date:** December 5, 2026
**Sent at:** 22:15 WIB
**Live URL:** _https://stonkbell-….pages.dev_ (placeholder — first deploy pending)
**Contract (Base Sepolia):** `0x…` (not deployed yet)
**Build tested:** Scaffold only — no production deploy yet

## 1. What changed today

- Project scaffold created; QC checklist, demo script, README, and this nightly format prepared so verification can start the moment the first build lands.
- No user-facing feature is on the live URL yet.

## 2. Live URL

_No live URL yet — first deploy expected tomorrow night._

## 3. Three screenshots to check

_No screenshots yet — nothing to capture. First screenshots arrive with the first deploy._

## 4. Three things to tap

_No taps work yet. Tomorrow's package will carry the first three._

## 5. QC result tonight

_Not tested — no live URL. First full checklist run happens on the first deploy._

**Overall verdict tonight:** YELLOW — on plan, nothing to test yet.

## 6. Known issues

_No known issues — nothing shipped yet._

## 7. One decision needed from Defvy

**Decision:** None tonight. No decision is needed until the first deploy lands.

## 8. Tomorrow's plan

1. First deploy of the home page + Stock of the Day to the live URL.
2. First QC run (Sections A, B, F, G, H of the checklist).
3. First three screenshots in tomorrow night's package.

## 9. Countdown

| Milestone | Date | Status |
|---|---|---|
| Demo recorded on the live app | Dec 11, 2026 | Planned |
| X post published | Dec 12, 2026 | Planned |
| Submission form sent | Dec 12, 2026, before 23:59 UTC | Planned |
| **Internal deadline** | **Dec 12, 2026, 18:00 WIB** | — |

**Days left to the internal deadline:** 7

---

*StonkBell is a paper-trading simulation on the Base Sepolia testnet. No real money, no custody, no real shares. Educational only — not investment advice.*
