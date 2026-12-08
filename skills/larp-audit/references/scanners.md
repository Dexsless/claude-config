# LARP scanners: which ones read real data

Checked by hand in November 2026. Re-verify before trusting any of them: sites change.

## How to prove a scanner is real

1. Scan the same target twice, a minute apart, with nothing changed. Scores that jump (5.4 → 7.3 → 3.8) mean random output.
2. Open the browser's network log during a scan. A real scanner calls its own backend (e.g. `POST /api/analyze`) or GitHub. A fake one makes no request at all.
3. Check that the findings quote facts you can confirm (file counts, commit sizes, file paths, a prompt it actually sent).
4. If in doubt, read the page script for `Math.random` in the scoring path.

## Real

### Larpcheck (larpcheck.app), same engine as @Larpcheckbot on X

- An agent opens the site in a real browser, reads the public repo, tries the product (it sent "2+2" to the free chat), checks whois, and writes a verdict in about a minute: LARP / LIKELY LARP / PARTLY REAL / LIKELY REAL / REAL, 0–100.
- Supports Solana, Base, BNB Chain, Ethereum, Arbitrum and Robinhood Chain coins, X posts, wallets and plain sites ("does the product exist and do what it says?").
- No account needed for the first checks: 2 free credits per day. The same target can only be re-run after about 6 hours unless Pro.
- Checks appear in its public "Just checked" list. Tagging @Larpcheckbot under an X post does the same check publicly, from the user's own account; only the user posts that.
- Usage in the built-in browser: go to `larpcheck.app/search`, type the URL in the input, press the **Check** button that appears under it (Enter alone may not start it). If the pane is tiny, set the viewport to 1280×900 first and reset it afterwards. Wait about 70 s, then read the verdict page text.
- Its findings are specific and fair; treat each "RISK" and "MISSING" as a to-do or a known limit.

### isvibecoded.com

- Heuristic "AI-generated repo" detector on a real backend (`POST /api/analyze`), also `npx is-this-vibecoded` for local repos. Input: `owner/repo`.
- Scores 0–100 (under 50 low, 50–74 medium, 75+ high) in three parts: Commits, Code, Metadata.
- Its heuristics punish things that are fine: a huge initial commit, many files at once, a new repo, one contributor, a detailed README or description, and even CI and config files ("complete project scaffolding"). Don't remove good things to please it. The Code score is the meaningful one; the rest improves with age and real commits.

## Fake: don't use, don't share results

### LARP CHECK (larpcheck.live)

- Makes no network request and never calls GitHub. For any name outside its demo list, `generateGeneric()` returns `3.5 + Math.random()*4` and labels anything under 5 "Suspicious Activity". The sub-scores are random too.
- A result from it says nothing about the project, and anyone can re-scan and get a different number.

## Looked at, not usable from here

- **ScamAdviser** (scamadviser.com/check-website/<domain>): website trust score from domain age, hosting, SSL and reviews. Shows a "verify you are human" check first, so the user has to open it themselves. A brand-new domain scores low on age no matter what.
- **SlopScore** (leaderboard of AI-generated repos): archived.
- **slop-scan** (npm `slop-scan`, benvinegar) and **slopscore** (npm `slopscore`, Vinay-O): AI-slop CLIs. Ask the user before downloading. Checked in v0.3.0 / v2.7.0: no install scripts, no network code; slopscore only shells out to `git` but its `fix`/`scaffold` commands rewrite files, so install with `--ignore-scripts` into an empty temp folder and scan a fresh `git clone` of the public repo, never the working folder. They judge code style, not whether the project is real.
  - slop-scan: `node <dir>/node_modules/slop-scan/bin/slop-scan.js scan <clone>`. Compare its normalized metrics with the cohort medians in its README (AI median score/file 0.99, score/KLOC 9.51; mature OSS 0.19 and 4.42). Wisp got 0.21 / 7.31 / 2.32 findings per KLOC, close to vite.
  - slopscore: `node <dir>/node_modules/slopscore/bin/slopscore.js scan <clone>`. Prints a verdict ("Vibe-coded" for Wisp: 1 critical, 43 major). Many hits are false positives (a constant SQL fragment in a template literal flagged as injection, `x === "TOKEN"` flagged as a timing leak, `rel="noreferrer"` without `noopener`). Verify each before fixing or quoting it.
- Searching X for other "larp check" bots (November 2026) turned up nothing besides @Larpcheckbot / @larpcheckbot2.

## Not tried yet

- LarpBot (X bot on Solana, conversational narrative analysis); needs a tag from the user's X account.
