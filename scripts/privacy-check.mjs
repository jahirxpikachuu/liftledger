// Fails if any tracked file, or any commit in history, contains personal details
// that must never be published. Run: node scripts/privacy-check.mjs
import { execFileSync } from "node:child_process";
import { existsSync, readFileSync } from "node:fs";

// The list of details is itself private, so it never lives in this repo. It is read from
// the PRIVACY_LIST environment variable, or from privacy-list.local.json (ignored by git).
const LOCAL_LIST = new URL("../privacy-list.local.json", import.meta.url);
const raw = process.env.PRIVACY_LIST || (existsSync(LOCAL_LIST) ? readFileSync(LOCAL_LIST, "utf8") : "");
if (!raw) {
  console.log("::warning::Privacy check SKIPPED: no private list found, nothing was checked.");
  process.exit(0);
}
const list = JSON.parse(raw);
const ALLOWED = list.allowed.map(a => new RegExp(a.pattern, a.flags));
const BANNED = list.banned.map(b => [new RegExp(b.pattern, b.flags), b.only]);
const SKIP = /(^|\/)(exercises\.json|package-lock\.json)$|\.(png|icns|ico|jpg)$/;

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
const clean = s => ALLOWED.reduce((t, re) => t.replace(re, ""), s);
const hits = [];
function scan(where, text, inHistory) {
  const t = clean(text);
  for (const [i, [re, only]] of BANNED.entries()) { if (inHistory && only === "files") continue; if (re.test(t)) hits.push(`${where}: matches private list entry ${i + 1}`); }
}

for (const f of git("ls-files").split("\n").filter(Boolean)) {
  if (SKIP.test(f)) continue;
  scan(f, git("show", `HEAD:${f}`));
}
// every commit message and every added line in history, skipping the same binary and data files
const log = git("log", "--all", "-p", "--format=COMMIT %H %s%n%b", "--", ".", ":(exclude)*.png", ":(exclude)*.icns", ":(exclude)*.ico", ":(exclude)*.jpg", ":(exclude)web/exercises.json", ":(exclude)package-lock.json");
let cur = "";
for (const line of log.split("\n")) {
  if (line.startsWith("COMMIT ")) { cur = line.slice(7, 19); scan(`commit ${cur} message`, line, true); continue; }
  if (line.startsWith("+") && !line.startsWith("+++")) scan(`commit ${cur}`, line, true);
}

if (hits.length) { console.error("Privacy check FAILED:\n" + [...new Set(hits)].join("\n")); process.exit(1); }
console.log("Privacy check passed: no personal details in files or history.");
