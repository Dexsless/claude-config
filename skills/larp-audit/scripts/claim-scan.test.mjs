// Self-check for claim-scan.mjs: plants claims, a placeholder and fake secrets, then asserts they are found.
//   node claim-scan.test.mjs
import assert from "node:assert/strict";
import { mkdtempSync, mkdirSync, writeFileSync, rmSync } from "node:fs";
import { spawnSync } from "node:child_process";
import { tmpdir } from "node:os";
import path from "node:path";

const dir = mkdtempSync(path.join(tmpdir(), "larp-fixture-"));
try {
  mkdirSync(path.join(dir, "src"));
  mkdirSync(path.join(dir, "node_modules", "x"), { recursive: true });
  writeFileSync(path.join(dir, "src", "site.ts"), 'const t = "3% tax on every swap, 1% burned";\nconst h = "it never learns who asked";\nconst ca = "[CONTRACT ADDRESS]";\n');
  writeFileSync(path.join(dir, "src", "leak.ts"), `const k = "nvapi-${"a".repeat(30)}";\nconst pk = "0x${"b".repeat(64)}";\nconst doc = 'api_key="YOUR_KEY_HERE"';\n`);
  writeFileSync(path.join(dir, ".env.local"), "SESSION_SECRET=abcdefgh12345\n");
  writeFileSync(path.join(dir, "node_modules", "x", "i.js"), 'const x = "audited by nobody";\n');

  const r = spawnSync(process.execPath, [path.join(import.meta.dirname, "claim-scan.mjs"), dir], { encoding: "utf8" });
  const out = r.stdout;
  const count = (title) => Number(out.match(new RegExp(`## ${title}[^(]*\\((\\d+)\\)`))?.[1]);

  assert.equal(r.status, 1, "exits 1 when secrets are found");
  assert.equal(count("Claims"), 2, "tax/burn and privacy claims");
  assert.equal(count("Placeholders"), 1, "[CONTRACT ADDRESS]");
  assert.equal(count("Possible secrets"), 3, "API key, hex key, secret assignment");
  assert.ok(out.includes(".env.local"), "flags the env file");
  assert.ok(!out.includes("node_modules"), "skips node_modules");
  assert.ok(!out.includes("bbbb") && !out.includes("aaaa") && !out.includes("abcdefgh"), "prints no secret characters");
  assert.ok(!/YOUR_KEY/.test(out), "ignores doc placeholders");
  console.log("claim-scan self-test OK");
} finally {
  rmSync(dir, { recursive: true, force: true });
}
