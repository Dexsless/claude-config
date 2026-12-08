#!/usr/bin/env node
// Lists claims a LARP checker will test, placeholder text, and secrets that must not be published.
//   node claim-scan.mjs [projectDir]        exit code 1 if any secret is found
// In a git repo it scans only files that would be published (tracked, or untracked and not ignored).
import { readFileSync, readdirSync, statSync, existsSync } from "node:fs";
import { execFileSync } from "node:child_process";
import path from "node:path";

const ROOT = path.resolve(process.argv[2] || ".");
const TEXT = /\.(tsx?|jsx?|mjs|cjs|md|mdx|json|html?|css|ya?ml|toml|txt|env.*|sol|py|rs|go|vue|svelte|astro)$|^\.env/i;
const SKIP = /(^|[\\/])(node_modules|\.next|\.git|dist|build|out|coverage|\.turbo|\.vercel)([\\/]|$)/;
const LOCK = /(package-lock\.json|pnpm-lock\.yaml|yarn\.lock|bun\.lockb?)$/;

const CLAIMS = [
  ["tokenomics", /\b(\d+(\.\d+)?\s?%\s*(buy|sell|swap)?\s*tax|tax on every|swap tax|transaction fee|splitter|buy-?back|burn(ed|s)?\b|reflection|revenue share|share of (every|each) (swap|trade)|swap volume)/i],
  ["holder rewards", /\b(holder (credit|rewards?)|rewards? for holders|earn(s)? .{0,30}(every|each) hour|staking (rewards|apy)|\bapy\b|\bapr\b)/i],
  ["privacy", /\b(never (learns|knows|sees|stores|logs)|no logs|zero logs|forgets|fully (private|anonymous)|untraceable|anonymous|nobody can (see|read)|end-to-end encrypt\w*)/i],
  ["security/audit", /\b(audited|audit(ed)? by|security audit|attested|verified contract|kyc'?d|doxx?ed)\b/i],
  ["AI/tech", /\b(ai-powered|autonomous agent|multi-agent|proprietary (model|ai)|our own model|trained on)\b/i],
  ["traction", /\b(\d+(?:[.,]\d+)*\s?(?:k|m)?\+?\s(users|holders|developers|requests|calls)\b|partner(ed|ship) with|backed by|as seen on)/i],
  ["promises", /\b(guaranteed|risk-free|100x|to the moon|can'?t lose|passive income)\b/i],
];
// case-sensitive on purpose: [CONTRACT ADDRESS] yes, [main] or arr[x.k] no
const PLACEHOLDER = /\[[A-Z][A-Z0-9 _/%.-]{3,}\]|\bTODO\b|\bTBD\b|[Ll]orem ipsum|\b[Cc]oming [Ss]oon\b/;
const SECRETS = [
  ["private key / 32-byte hex", /\b0x[0-9a-fA-F]{64}\b/],
  ["API key", /\b(sk-[A-Za-z0-9_-]{20,}|nvapi-[A-Za-z0-9_-]{20,}|gh[pousr]_[A-Za-z0-9]{30,}|AKIA[0-9A-Z]{16}|AIza[0-9A-Za-z_-]{30,}|xox[baprs]-[A-Za-z0-9-]{10,})/],
  ["PEM key", /-----BEGIN [A-Z ]*PRIVATE KEY-----/],
  ["password hash", /\bscrypt\$|\$2[aby]\$\d\d\$|\$argon2/],
  // a quoted literal in code; reading process.env.SECRET is fine (env files are checked separately below)
  ["secret assignment", /\b[A-Za-z0-9_]*(SECRET|MNEMONIC|PRIVATE_?KEY|PASSWORD|API_?KEY|AUTH_?TOKEN)[A-Za-z0-9_]*["']?\s*[:=]\s*["'`][^"'`\s]{8,}["'`]/i],
  // skips loopback and the documentation ranges (RFC 5737) used in tests and examples
  ["IPv4 address", /\b(?!127\.0\.0\.1|0\.0\.0\.0|192\.0\.2\.|198\.51\.100\.|203\.0\.113\.)(?:\d{1,3}\.){3}\d{1,3}\b/],
  ["personal path", /[A-Za-z]:[\\/]Users[\\/][^\\/\s"']+|\/home\/[a-z][^\/\s"']*|\/Users\/[A-Za-z][^\/\s"']*/],
];

function files() {
  const isGit = existsSync(path.join(ROOT, ".git"));
  if (isGit) {
    const out = execFileSync("git", ["-C", ROOT, "ls-files", "-co", "--exclude-standard"], { encoding: "utf8" });
    return { isGit, list: out.split("\n").filter(Boolean) };
  }
  const list = [];
  const walk = (d) => {
    for (const n of readdirSync(path.join(ROOT, d))) {
      const rel = path.join(d, n);
      if (SKIP.test(rel)) continue;
      const st = statSync(path.join(ROOT, rel));
      if (st.isDirectory()) walk(rel);
      else list.push(rel);
    }
  };
  walk("");
  return { isGit, list };
}

const { isGit, list } = files();
const hits = { claims: [], placeholders: [], secrets: [] };
const envFiles = [];
for (const rel of list) {
  const base = path.basename(rel);
  if (/^\.env(?!\.example$|\.sample$)/.test(base)) envFiles.push(rel);
  if (SKIP.test(rel) || LOCK.test(rel) || !TEXT.test(base)) continue;
  let text;
  try { text = readFileSync(path.join(ROOT, rel), "utf8"); } catch { continue; }
  if (text.length > 2_000_000) continue;
  text.split(/\r?\n/).forEach((line, i) => {
    const at = `${rel.replace(/\\/g, "/")}:${i + 1}`;
    const show = line.trim().slice(0, 140);
    for (const [label, re] of CLAIMS) if (re.test(line)) hits.claims.push(`${label.padEnd(15)} ${at}  ${show}`);
    if (PLACEHOLDER.test(line)) hits.placeholders.push(`${at}  ${show}`);
    for (const [label, re] of SECRETS) {
      const m = line.match(re);
      if (!m || /YOUR|xxx|<[a-z_-]+>|example|changeme|\.\.\.|\btest[-_]?key\b|dummy|fake/i.test(m[0])) continue; // doc placeholders like api_key="YOUR_KEY"
      // print only the kind of value (e.g. "nvapi-", "0x"), never any of its secret characters
      const kind = (m[0].match(/^(sk-|nvapi-|gh[pousr]_|AKIA|AIza|xox[baprs]-|0x|-----BEGIN|\$2[aby]\$|\$argon2|scrypt\$)/) || [m[0].split(/[:=]/)[0]])[0];
      hits.secrets.push(`${label.padEnd(26)} ${at}  ${kind.slice(0, 40)}…`);
    }
    // env-style files: any filled-in secret-looking key (a .env.example should leave these empty)
    const env = /^\.env/.test(base) && line.match(/^\s*([A-Z0-9_]*(SECRET|MNEMONIC|PRIVATE_KEY|PASSWORD|API_KEY|TOKEN|HASH)[A-Z0-9_]*)\s*=\s*(\S{6,})/);
    if (env) hits.secrets.push(`${"filled-in env secret".padEnd(26)} ${at}  ${env[1]}=…`);
  });
}

const section = (title, rows) => console.log(`\n## ${title} (${rows.length})\n${rows.slice(0, 200).join("\n") || "none"}${rows.length > 200 ? `\n… ${rows.length - 200} more` : ""}`);
console.log(`# claim-scan ${ROOT} (${isGit ? "files that would be published" : "all files, not a git repo"}: ${list.length})`);
section("Claims to back with code or mark planned", hits.claims);
section("Placeholders and unfinished text", hits.placeholders);
section("Possible secrets: must not be published", hits.secrets);
if (envFiles.length) section(isGit ? "Env files that git would publish" : "Env files: keep them in .gitignore", envFiles);
process.exit(hits.secrets.length || (isGit && envFiles.length) ? 1 : 0);
