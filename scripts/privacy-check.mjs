// Fails if any tracked file, or any commit in history, contains personal details
// that must never be published. Run: node scripts/privacy-check.mjs
import { execFileSync } from "node:child_process";

const ALLOWED = [/jahirxpikachuu\/liftledger/g, /jahirxpikachuu\.github\.io\/liftledger/g, /io\.github\.jahirxpikachuu\.liftledger/g];
const BANNED = [
  [/jahir/i, "owner name outside the allowed repo links"],
  [/vetoflo/i, "email"],
  [/56\.5|55\.85|\b57 ?kg/i, "body weight"],
  [/\b167 ?cm|5.6\.5"/i, "height"],
  [/night[- ]?shifts?/i, "work schedule"],
  [/10:00 PM/i, "work schedule"],
  [/cartilage/i, "medical history"],
  [/\bGP\b/, "medical history"],
  [/clicking trigger/i, "medical history"],
  [/workout-data/i, "private sync repo"],
  [/AI context/i, "personal context log"],
  [/meal plan/i, "personal meal plan"],
  [/\bkcal\b/i, "personal meal plan"],
  [/David Laid/i, "personal goals"],
  [/\brehab\b/i, "personal rehab notes", "files"]
];
const SKIP = /(^|\/)(exercises\.json|package-lock\.json|privacy-check\.mjs)$|\.(png|icns|ico|jpg)$/;

const git = (...a) => execFileSync("git", a, { encoding: "utf8", maxBuffer: 512 * 1024 * 1024 });
const clean = s => ALLOWED.reduce((t, re) => t.replace(re, ""), s);
const hits = [];
function scan(where, text, inHistory) {
  const t = clean(text);
  for (const [re, why, only] of BANNED) { if (inHistory && only === "files") continue; const m = t.match(re); if (m) hits.push(`${where}: "${m[0]}" (${why})`); }
}

for (const f of git("ls-files").split("\n").filter(Boolean)) {
  if (SKIP.test(f)) continue;
  scan(f, git("show", `HEAD:${f}`));
}
// every commit message and every added line in history, skipping the same binary and data files
const log = git("log", "--all", "-p", "--format=COMMIT %H %s%n%b", "--", ".", ":(exclude)*.png", ":(exclude)*.icns", ":(exclude)*.ico", ":(exclude)*.jpg", ":(exclude)web/exercises.json", ":(exclude)package-lock.json", ":(exclude)scripts/privacy-check.mjs");
let cur = "";
for (const line of log.split("\n")) {
  if (line.startsWith("COMMIT ")) { cur = line.slice(7, 19); scan(`commit ${cur} message`, line, true); continue; }
  if (line.startsWith("+") && !line.startsWith("+++")) scan(`commit ${cur}`, line, true);
}

if (hits.length) { console.error("Privacy check FAILED:\n" + [...new Set(hits)].join("\n")); process.exit(1); }
console.log("Privacy check passed: no personal details in files or history.");
