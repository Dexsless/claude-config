---
name: larp-audit
description: Audit a crypto/AI project (token site, dApp, AI agent, gateway) for "LARP" risk and fix it so it passes LARP checks honestly. Finds website and README claims the code doesn't back (tax splits, burns, holder rewards, "audited", "private", "AI-powered", planned features shown as live), fixes the copy, prepares a clean public GitHub repo, and verifies with LARP scanners that actually work. Use this whenever the user mentions LARP, larp check, Larpcheck, @Larpcheckbot, "kedetek larp", "is this a larp", vibe-coded checks, wanting a project to look legit or credible to crypto Twitter, preparing a coin/project for launch, or making a GitHub repo so scanners can check the project, even if they don't say "audit".
---

# LARP audit

A "LARP" verdict means the story is bigger than the product. Scanners and crypto Twitter check three things: does the product work, do the claims match the code, and does the history look real. You can only pass honestly: make every claim true or mark it planned, and let real history accumulate. Faked history gets caught and turns a "partly real" project into a real LARP, so this skill never fakes anything.

Work through the phases in order. Report to the user in their language.

## Phase 1: Claims vs. evidence

Run the scanner script from the project root to list risky claims, placeholders and secrets:

```
node <this-skill-dir>/scripts/claim-scan.mjs .
```

Then read each hit and decide, by reading the code behind it, which bucket it is in:

- **Backed**: code exists and runs (find the function, route or contract). Keep.
- **Planned**: not built yet. Keep only if the copy says so ("planned", "coming next", "after launch"). Better still, gate the wording on the real config flag so it flips to "live" by itself when switched on (e.g. `FEATURE_ON = POOL > 0` → "planned" vs "every hour").
- **Unbacked**: nothing in code or on-chain does this (a tax split with no splitter contract, a burn nobody performs, an average-balance calculation the code doesn't do, "audited" with no audit). Remove it.
- **Overclaim**: true in part. Narrow the wording to what is true. Privacy is the classic case: "it never learns who asked" is false if the service keeps billing rows tied to an account, so say what the *model host* doesn't learn and state plainly what the service keeps. The word "private" itself ("Private AI", "privately", "your prompts stay yours") is an overclaim when a third-party host still reads the prompt: use the precise term (e.g. "anonymized", "identity removed") in titles, taglines, placeholders, bios and repo descriptions, and keep "private/sealed" for what really hides content from everyone. Larpcheck flags exactly this.

Also check: dates on the changelog, blog and "since" lines are not older than the domain (whois), the first commit and the first deploy, because a changelog that starts weeks before the domain existed reads as invented history; price claims ("below list", "% cheaper") appear only when the compared price is verified; the numbers on the site (supply, fees, key prefixes, base URLs) match the code; placeholder text (`[CONTRACT ADDRESS]`, `[X LINK]`) is not shown as if it were real; demo or mock data is labelled.

Fix every unbacked claim and overclaim in all places it appears: site pages, FAQ/content files, whitepaper, README, console/dashboard text, metadata descriptions, social bios, and pre-made marketing images or posts. Grep for each phrase after fixing so no copy is left behind. If the project has a sibling or clone, ask whether it gets the same fix.

## Phase 2: Public repo, cleanly

Scanners grade the GitHub repo, so a project with no public code scores near the bottom. Before publishing:

1. `.gitignore` covers secrets and runtime data: `.env*` (with `!.env.example`), databases/`data/`, editor/agent folders (`.claude/`), build output, unreleased marketing material.
2. Scan for secrets before the first commit (the script's secret section, plus a look at anything it flags). Never publish keys, seeds/mnemonics, password hashes, server IPs, or personal paths.
3. Set the commit identity **locally** for this repo to the account the user names, with that account's noreply email (`<id>+<login>@users.noreply.github.com`, id from `https://api.github.com/users/<login>`). Do not change their global git config.
4. Follow the user's attribution rule. If they want commits from their account only, add no Co-Authored-By or tool trailers, and check with `git log --format='%(trailers)'`.
5. Pushing needs the user's own login. If `gh` is the credential helper, they run `gh auth login --web` for that account; account creation, repo creation and sign-in are theirs to do. Afterwards remind them that `gh`'s active account changed (`gh auth switch`).
6. Fill the repo About (description, homepage, topics), the profile (name, bio, website; the `user` scope needs `gh auth refresh -s user`), and link the repo from the website.
7. Add real engineering signals that are true: a working `npm test`, a typecheck script, CI that actually passes, `.env.example` with names and public values only, a README section "what is live / what is planned".
8. Make the live site checkable against the repo, because Larpcheck says "we couldn't confirm what is deployed": push first, build with the pushed commit hash baked in (e.g. `env: { NEXT_PUBLIC_BUILD_SHA: process.env.BUILD_SHA }` in next.config), and show it in the footer and the status API, linked to that commit on GitHub.
9. Status pages must report real state. A service hard-coded to "ok" is a fake status; derive it from the real job (e.g. "deposits scanned to block N, X s ago"). In Next.js, state shared between instrumentation and route handlers must live on `globalThis` or in the database, because they load separate module copies.
10. When a claim can only be taken on trust ("we strip your identity", "nothing is kept"), Larpcheck flags it as "rests on trusting the operator". Make as much of it checkable as code allows: a public preview endpoint that runs the same code as the real path and returns what came in next to what would go out (without sending or charging), a test that pins the allow-list, retention numbers in the status API, and the proxy/service config in the repo (e.g. no access log). Then state in a FAQ what can be checked and what still rests on trust. Don't claim trustlessness you don't have.
11. Where the code keeps data that links users to activity (billing rows, logs), keep it only as long as the app reads it and delete the rest on a schedule, with a test; then say the retention on the site. That turns a privacy "risk" into a stated, true limit.

## Phase 3: Verify with scanners that work

Read `references/scanners.md` before using any scanner. Some popular ones are fake (random scores). Always prove a scanner reads real data before trusting or sharing its result: scan twice and compare, and check its network requests or page script.

Report each result as a table of scores with the reason behind each, separate "fixable now" from "fixes itself with time", and give the user the report link.

## What never to do

These are exactly what LARP hunters look for, and they turn an honest early project into a real LARP:

- Backdating commits, splitting one commit into fake history with invented dates, fake contributors, bought stars or followers.
- Deleting true, useful things (CI, tests, docs) to lower a heuristic score.
- Hiding that code was written with AI tools when asked directly.
- Inventing tokenomics, audits, partnerships or user numbers.

If the remaining risk is "new repo, one contributor, one big first commit, token not live", say so: it fades with time, real small commits after launch, a live contract address named on the site and in the README, and a verified contract on the explorer.
