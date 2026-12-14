(() => {
"use strict";
const B = "https://fitnessprogramer.com/wp-content/uploads/", P = "https://fitnessprogramer.com/exercise/";
const LS = "liftledger.v1", DESKTOP = !!window.__TAURI__, RELEASES = "https://github.com/jahirxpikachuu/liftledger/releases/latest";
const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s ?? "").replace(/[&<>"']/g, c => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const pad = n => String(n).padStart(2, "0");
const today = () => { const d = new Date(); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
// every log goes on today's date; a workout that runs past midnight stays on the date it started (a set logged in the last 3 hours keeps that date)
function currentSessionDate() {
  const t = today();
  const recent = Object.values(S.logs).filter(l => !l.deleted && l.date && l.date < t && Date.now() - (l.ts || 0) < 3 * 3600e3).sort((a, b) => b.ts - a.ts)[0];
  return recent ? recent.date : t;
}
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2, 8);
const clone = o => JSON.parse(JSON.stringify(o));
const fmtDate = s => { const [y, m, d] = s.split("-").map(Number); return new Date(y, m - 1, d).toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" }); };
const TWO = "<b>Warm-up sets:</b> about 50% × 10, then about 75% × 4. Rest 1 min. These don't count as working sets.";
const ONE = "<b>Warm-up set:</b> about 50% × 10. Rest 1 min. Doesn't count as a working set.";

// ---------- state ----------
function blank() { return { version: 1, plan: null, planTs: 0, logs: {}, settings: { unit: "kg" } }; }
function load() {
  try { const s = JSON.parse(localStorage.getItem(LS)); if (s && typeof s === "object") { s.logs = s.logs || {}; s.settings = Object.assign({ unit: "kg" }, s.settings); return s; } } catch (_) {}
  return blank();
}
let S = load();
let edit = false, sessionDate = currentSessionDate(), DB = null, dbPromise = null;
function persist(planChanged) {
  if (planChanged) S.planTs = Date.now();
  try { localStorage.setItem(LS, JSON.stringify(S)); } catch (_) { status("Couldn't save on this device: storage full or blocked", true); }
}
try { navigator.storage && navigator.storage.persist && navigator.storage.persist(); } catch (_) {}

// ---------- logs ----------
const liveLogs = () => Object.values(S.logs).filter(l => !l.deleted);
const byNewest = (a, b) => (b.date.localeCompare(a.date)) || (b.ts - a.ts);
const logsFor = name => liveLogs().filter(l => l.name === name).sort(byNewest);
// weights are stored in kg; shown and typed in the chosen unit
const KG_LB = 2.20462;
const unit = () => S.settings.unit === "lb" ? "lb" : "kg";
const toDisp = kg => unit() === "lb" ? Math.round(kg * KG_LB * 4) / 4 : Math.round(kg * 10) / 10;
const fromDisp = v => unit() === "lb" ? Math.round(v / KG_LB * 1000) / 1000 : v;
const isBW = w => w === "" || w == null;
const fmtW = w => isBW(w) ? "BW" : toDisp(+w) + " " + unit();
const setsText = sets => sets.map(s => fmtW(s.w) + " × " + s.r).join(", ");
const top = l => l.sets.reduce((b, s) => (+s.w || 0) > (+b.w || 0) ? s : b, l.sets[0]);
const e1rm = l => Math.max(...l.sets.map(s => (+s.w || 0) * (1 + (+s.r || 0) / 30)));

// ---------- rendering ----------
function mini(k, reps) {
  const w = window.W[k]; if (!w) return "";
  return `<a class="mini" href="#sh-${k}"><img src="${B}${w[2]}" alt="${esc(w[0])}" loading="lazy"><span class="mn">${esc(w[0])}</span><span class="mr">${esc(reps || w[1])}</span></a>`;
}
const strip = (title, blk, cls) => blk ? `<div class="strip ${cls}"><p class="st">${title} <span>${esc(blk.sub)}</span></p><div class="minis">${blk.items.map(([k, r]) => mini(k, r)).join("")}</div></div>` : "";
function card(d, x, i) {
  const ls = logsFor(x.name), last = ls[0];
  const ws = x.warmSets == 2 ? TWO : x.warmSets == 1 ? ONE : "";
  return `<div class="card" data-d="${d.id}" data-i="${i}">
<a href="${P}${esc(x.slug)}/" target="_blank" rel="noopener"><img src="${B}${esc(x.gif)}" alt="${esc(x.name)}" loading="lazy"></a>
<p class="n">${esc(x.name)}</p>${x.swap ? `<p class="sw">Swap: ${esc(x.swap)}</p>` : ""}
<div class="stats"><span><b>${esc(x.sets)}</b> sets</span><span><b>${esc(x.reps)}</b> reps</span><span><b>${esc(x.rir)}</b> RIR</span><span><b>${esc(x.rest)}</b> rest</span></div>
${ws ? `<p class="ws">${ws}</p>` : ""}<p class="m"><b>Muscles:</b> ${esc(x.muscles)}</p>
${x.note ? `<p class="note">${esc(x.note)}</p>` : ""}
<div class="logbox"><p class="last">${last ? `<b>Last (${fmtDate(last.date)}):</b> ${esc(setsText(last.sets))}` : "No sets logged yet."}</p>
<div class="btns"><button class="pri" data-act="log">Log sets</button><button data-act="hist">History${ls.length ? ` (${ls.length})` : ""}</button></div></div>
${edit ? `<div class="edit"><button data-act="replace">Replace</button><button data-act="details">Edit details</button><button data-act="up" aria-label="Move up">↑</button><button data-act="down" aria-label="Move down">↓</button><button class="danger" data-act="remove">Remove</button></div>` : ""}
</div>`;
}
function dayHTML(d) {
  let h = `<h2 id="${d.id}">${esc(d.title.replace(" — ", ": "))}</h2>`;
  if (d.type === "rest") return h + `<div class="rest">${esc(d.note)}</div>`;
  if (!d.ex.length && !edit) return h + `<p class="mut">No exercises yet. Tap <b>Edit plan</b>, then <b>+ Add exercise</b>.</p>`;
  h += strip("Warm-up", d.warm, "warm");
  h += `<p class="label">Main workout</p><p class="hint">Do the warm-up sets shown on a card before its first working set. Tap <b>Log sets</b> when you finish an exercise.</p><div class="grid">`;
  let leg = false;
  d.ex.forEach((x, i) => { if (d.legWarm && !leg && x.region === "legs") { h += strip("Leg warm-up", d.legWarm, "warm"); leg = true; } h += card(d, x, i); });
  if (edit) h += `<button class="add" data-act="add" data-d="${d.id}">+ Add exercise to ${esc(d.title.split(/ — |: /)[0])}</button>`;
  return h + "</div>" + strip("Cool-down", d.cool, "cool");
}
function render() {
  const y = window.scrollY;
  const days = S.plan ? S.plan.days : [];
  $("#navDays").innerHTML = days.map(d => `<a href="#${esc(d.id)}">${esc(d.title.split(/ — |: /)[0])}</a>`).join("");
  $("#days").innerHTML = days.length ? days.map(dayHTML).join("") : `<p class="mut">No plan yet. <button class="pri" data-pick-template>Choose a starter plan</button></p>`;
  const first = $("#days img"); if (first) { first.loading = "eager"; first.fetchPriority = "high"; }
  $("#editBtn").textContent = edit ? "Done editing" : "Edit plan";
  $("#editBtn").classList.toggle("on", edit);
  $("#editBar").hidden = !edit;
  renderHistory();
  window.scrollTo(0, y);
}

// ---------- history section ----------
let histLimit = 15;
function renderHistory() {
  const q = ($("#hq").value || "").trim().toLowerCase();
  const logs = liveLogs().filter(l => !q || l.name.toLowerCase().includes(q)).sort(byNewest);
  const byDate = {};
  logs.forEach(l => (byDate[l.date] = byDate[l.date] || []).push(l));
  const dates = Object.keys(byDate).sort().reverse();
  $("#hcount").textContent = liveLogs().length ? `${liveLogs().length} exercise logs across ${new Set(liveLogs().map(l => l.date)).size} sessions` : "";
  $("#hlist").innerHTML = dates.length ? dates.slice(0, histLimit).map(dt => `<div class="hday"><p class="hd">${fmtDate(dt)}</p>${byDate[dt].map(l =>
    `<button class="hrow" data-hname="${esc(l.name)}"><span class="hn">${esc(l.name)}</span><span class="hs">${esc(setsText(l.sets))}</span>${l.note ? `<span class="hs">${esc(l.note)}</span>` : ""}</button>`).join("")}</div>`).join("")
    : `<p class="mut">${q ? "No logs match that search." : "Nothing logged yet. Tap Log sets on any exercise during your workout."}</p>`;
  $("#hmore").hidden = dates.length <= histLimit;
  renderProgress();
}

// ---------- progress over a chosen period ----------
const PERIODS = [["week", "Last week", 7], ["month", "Last month", 30], ["3m", "3 months", 91], ["6m", "6 months", 182], ["year", "Last year", 365], ["all", "All time", 0]];
let period = localStorage.getItem("liftledger.period") || "month";
const isoDaysAgo = n => { const d = new Date(); d.setDate(d.getDate() - n); return d.getFullYear() + "-" + pad(d.getMonth() + 1) + "-" + pad(d.getDate()); };
const bestReps = l => Math.max(...l.sets.map(x => +x.r || 0));
function progressFor(ls, start, prevStart) {
  // ls is newest first. Compare the latest session with where you stood when the period began:
  // the last session on or before the start date, else the first session inside the period.
  const latest = ls[0];
  if (start && !(latest && latest.date > start)) return null;
  const before = start ? ls.find(l => l.date <= start && l.date > prevStart) : null;
  const inside = ls.filter(l => !start || l.date > start);
  const base = before || inside[inside.length - 1];
  if (!latest || !base || base === latest || latest.date <= base.date) return null;
  const weighted = e1rm(latest) > 0 && e1rm(base) > 0;
  const a = weighted ? e1rm(base) : bestReps(base), b = weighted ? e1rm(latest) : bestReps(latest);
  const pct = a ? (b - a) / a * 100 : 0;
  return { base, latest, weighted, diff: b - a, pct, sessions: inside.length };
}
function verdict(pct) { return pct >= 1 ? ["up", "Progressing"] : pct <= -1 ? ["down", "Dropping"] : ["flat", "Holding"]; }
const topText = l => { const t = top(l); return fmtW(t.w) + " × " + t.r; };
const r1 = n => Math.round(n * 10) / 10;
function renderProgress() {
  const p = PERIODS.find(x => x[0] === period) || PERIODS[1];
  $("#pgPeriod").innerHTML = PERIODS.map(([k, label]) => `<button class="chip${k === p[0] ? " on" : ""}" data-period="${k}" aria-pressed="${k === p[0]}">${label}</button>`).join("");
  const start = p[2] ? isoDaysAgo(p[2]) : null, prevStart = p[2] ? isoDaysAgo(p[2] * 2) : null;
  const names = [...new Set(liveLogs().map(l => l.name))];
  const rows = names.map(n => ({ n, r: progressFor(logsFor(n), start, prevStart) })).filter(x => x.r).sort((x, y) => y.r.pct - x.r.pct);
  if (!liveLogs().length) { $("#pgSum").textContent = "Nothing logged yet. Progress shows up once you have logged an exercise on two different days."; $("#pgList").innerHTML = ""; return; }
  if (!rows.length) { $("#pgSum").textContent = `No exercise has two sessions to compare in this period yet. Try a longer period.`; $("#pgList").innerHTML = ""; return; }
  const up = rows.filter(x => x.r.pct >= 1).length, down = rows.filter(x => x.r.pct <= -1).length, flat = rows.length - up - down;
  const avg = rows.reduce((t, x) => t + x.r.pct, 0) / rows.length;
  $("#pgSum").innerHTML = `<span class="pgbig ${verdict(avg)[0]}">${avg >= 0 ? "+" : ""}${r1(avg)}%</span><span>average change in estimated strength over ${p[0] === "all" ? "all time" : p[1].toLowerCase()}, across ${rows.length} ${rows.length === 1 ? "exercise" : "exercises"}: ${up} progressing, ${flat} holding, ${down} dropping.</span>`;
  $("#pgList").innerHTML = rows.map(({ n, r }) => { const [cls, word] = verdict(r.pct); return `<button class="prow" data-hname="${esc(n)}"><span class="pn2">${esc(n)}</span><span class="pd ${cls}"><b>${r.diff >= 0 ? "+" : ""}${r.weighted ? toDisp(r.diff) + " " + unit() : r1(r.diff) + " reps"}</b> ${r.pct >= 0 ? "+" : ""}${r1(r.pct)}%, ${word}</span><span class="hs">${fmtDate(r.base.date)}: ${esc(topText(r.base))}. ${fmtDate(r.latest.date)}: ${esc(topText(r.latest))}.</span></button>`; }).join("");
}
$("#pgPeriod").onclick = ev => { const b = ev.target.closest("[data-period]"); if (!b) return; period = b.dataset.period; localStorage.setItem("liftledger.period", period); renderProgress(); };
$("#pgList").onclick = ev => { const r = ev.target.closest("[data-hname]"); if (r) openHist(r.dataset.hname); };

// ---------- modal ----------
function modal(html, onClick) {
  const m = $("#modal");
  m.innerHTML = `<div class="sheet" role="dialog" aria-modal="true"><button class="x" data-m="close" aria-label="Close">×</button>${html}</div>`;
  m.hidden = false;
  m.onclick = ev => { if (ev.target === m) return close(); const b = ev.target.closest("[data-m]"); if (!b) return; if (b.dataset.m === "close") return close(); onClick && onClick(b.dataset.m, b, ev); };
}
function close() { const m = $("#modal"); m.hidden = true; m.innerHTML = ""; m.oninput = null; }
document.addEventListener("keydown", ev => { if (ev.key === "Escape" && !$("#modal").hidden) close(); });

// ---------- log a session ----------
const dayOf = id => S.plan.days.find(d => d.id === id);
function openLog(d, i) {
  const x = dayOf(d).ex[i], ls = logsFor(x.name);
  let existing = ls.find(l => l.date === sessionDate);
  const prev = ls.find(l => l.date < sessionDate);
  const n = Math.max(+x.sets || 2, existing ? existing.sets.length : 0);
  const dw = w => isBW(w) ? "" : toDisp(+w);
  const rows = existing ? existing.sets.map(s => ({ w: dw(s.w), r: s.r })) : Array.from({ length: n }, (_, k) => ({ w: prev && prev.sets[k] ? dw(prev.sets[k].w) : "", r: "" }));
  const ph = k => prev && prev.sets[k] ? prev.sets[k].r : "reps";
  const restS = restSeconds(x.rest);
  const row = (s, k) => `<div class="row${s.r !== "" ? " done" : ""}"><span class="sn">Set ${k + 1}</span><input class="w" inputmode="decimal" placeholder="${unit()}" value="${esc(s.w)}" aria-label="Set ${k + 1} weight in ${unit()}"><input class="r" inputmode="numeric" placeholder="${esc(ph(k))}" value="${esc(s.r)}" aria-label="Set ${k + 1} reps"><button class="setdone" data-m="done" data-k="${k}" aria-label="Set ${k + 1} done, start ${fmtClock(restS)} rest">${s.r !== "" ? "Logged" : "Done"}</button></div>`;
  modal(`<h3>${esc(x.name)}</h3><p class="mut">Target: ${esc(x.sets)} sets of ${esc(x.reps)} reps, ${esc(x.rir)} RIR, ${esc(x.rest)} rest${prev ? `<br>Last time (${fmtDate(prev.date)}): ${esc(setsText(prev.sets))}` : ""}</p>
<div class="rowhead"><span></span><span>${unit()}</span><span>reps</span><span></span></div>
<div id="rows">${rows.map(row).join("")}</div>
<button class="ghost" data-m="addrow">+ Add set</button>
<label class="fl">Note <input id="lgNote" value="${esc(existing ? existing.note : "")}" placeholder="Optional: seat height, how it felt"></label>
<p class="err" id="lgErr" role="alert"></p>
<div class="btns"><button class="pri" data-m="save">Save and close</button>${existing ? `<button class="danger" data-m="del">Delete this log</button>` : ""}</div>
<p class="mut small">Tap Done after each set: it saves the set and starts a ${fmtClock(restS)} rest timer. Leave ${unit()} empty for bodyweight.</p>`, (act, btn) => {
    if (act === "addrow") { const c = $("#rows").children.length; const ws = [...$("#rows").querySelectorAll(".w")].map(i => i.value).filter(Boolean); const w = ws.length ? ws[ws.length - 1] : ""; $("#rows").insertAdjacentHTML("beforeend", row({ w, r: "" }, c)); $("#rows").lastElementChild.querySelector(".r").focus(); return; }
    if (act === "del") { S.logs[existing.id] = { id: existing.id, deleted: true, ts: Date.now() }; persist(); close(); render(); return; }
    if (act === "done") {
      const r = btn.closest(".row");
      if (!(+r.querySelector(".r").value > 0)) { $("#lgErr").textContent = "Enter the reps you did for this set first."; r.querySelector(".r").focus(); return; }
      if (!saveLog()) return;
      r.classList.add("done"); btn.textContent = "Logged";
      startTimer(restS, `set ${[...$("#rows").children].indexOf(r) + 2}`);
      return;
    }
    if (act === "save") { if (saveLog()) { close(); render(); } }
  });
  function saveLog() {
    const sets = [...$("#rows").children].map(r => ({ w: r.querySelector(".w").value.trim().replace(",", "."), r: r.querySelector(".r").value.trim() }))
      .filter(s => s.r !== "" || s.w !== "");
    const done = sets.filter(s => s.r !== "");
    const bad = done.find(s => !(+s.r > 0) || (s.w !== "" && isNaN(+s.w)));
    const date = sessionDate;
    if (!done.length) return void ($("#lgErr").textContent = "Enter reps for at least one set.");
    if (bad) return void ($("#lgErr").textContent = "Each set needs reps above 0, and weight as a number (or empty for bodyweight).");
    if (!date) return void ($("#lgErr").textContent = "Pick a date.");
    const clean = done.map(s => ({ w: s.w === "" ? "" : fromDisp(+s.w), r: +s.r }));
    const same = logsFor(x.name).find(l => l.date === date);
    const id = existing && existing.date === date ? existing.id : same ? same.id : uid();
    if (existing && existing.id !== id) S.logs[existing.id] = { id: existing.id, deleted: true, ts: Date.now() };
    S.logs[id] = { id, date, name: x.name, slug: x.slug, dayId: d, sets: clean, note: $("#lgNote").value.trim(), ts: Date.now() };
    existing = S.logs[id];
    persist(); renderCardLast();
    $("#lgErr").textContent = "";
    return true;
  }
  $("#lgErr").textContent = "";
  $("#modal").oninput = () => { const e = $("#lgErr"); if (e) e.textContent = ""; };
}
function renderCardLast() { const y = window.scrollY; render(); window.scrollTo(0, y); }

// ---------- rest timer ----------
function restSeconds(t) {
  const m = String(t || "").match(/(\d+(?:\.\d+)?)\s*(?:[–-]\s*\d+(?:\.\d+)?)?\s*(m|min|s|sec)?/i);
  if (!m) return 90;
  const v = parseFloat(m[1]); const u = (m[2] || "m").toLowerCase();
  return Math.max(10, Math.round(u.startsWith("s") ? v : v * 60));
}
function fmtClock(sec) { sec = Math.max(0, Math.ceil(sec)); return Math.floor(sec / 60) + ":" + String(sec % 60).padStart(2, "0"); }
let T = null, audio = null;
function beep() {
  try {
    audio = audio || new (window.AudioContext || window.webkitAudioContext)();
    [0, 0.25, 0.5].forEach(o => { const g = audio.createGain(), osc = audio.createOscillator(); osc.frequency.value = 880; g.gain.setValueAtTime(0.0001, audio.currentTime + o); g.gain.exponentialRampToValueAtTime(0.4, audio.currentTime + o + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, audio.currentTime + o + 0.18); osc.connect(g).connect(audio.destination); osc.start(audio.currentTime + o); osc.stop(audio.currentTime + o + 0.2); });
  } catch (e) {}
  if (navigator.vibrate) navigator.vibrate([200, 100, 200]);
}
function startTimer(sec, label) {
  try { audio = audio || new (window.AudioContext || window.webkitAudioContext)(); audio.resume(); } catch (e) {}
  T = { end: Date.now() + sec * 1000, total: sec, label, over: false };
  localStorage.setItem("liftledger.timer", JSON.stringify(T));
  tick();
}
function stopTimer() { T = null; localStorage.removeItem("liftledger.timer"); $("#timer").hidden = true; }
function tick() {
  const el = $("#timer");
  if (!T) { el.hidden = true; return; }
  const left = (T.end - Date.now()) / 1000;
  el.hidden = false;
  if (left <= 0 && !T.over) { T.over = true; beep(); }
  el.classList.toggle("over", left <= 0);
  $("#tLeft").textContent = left > 0 ? fmtClock(left) : "Go";
  $("#tLabel").textContent = left > 0 ? "Rest before " + T.label : "Rest over. Start " + T.label + ".";
  $("#tBar").style.transform = `scaleX(${Math.max(0, Math.min(1, left / T.total))})`;
}
setInterval(tick, 250);
try { const t = JSON.parse(localStorage.getItem("liftledger.timer")); if (t && t.end > Date.now() - 60000) T = t; } catch (e) {}
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-t]"); if (!b || !T) return;
  const a = b.dataset.t;
  if (a === "skip") return stopTimer();
  const dlt = a === "plus" ? 15 : -15;
  T.end += dlt * 1000; T.total = Math.max(T.total + dlt, 1); T.over = T.end <= Date.now(); localStorage.setItem("liftledger.timer", JSON.stringify(T)); tick();
});

// ---------- exercise history modal with chart ----------
function openHist(name) {
  const ls = logsFor(name);
  const pts = ls.slice().reverse().map(l => ({ d: l.date, w: toDisp(+top(l).w || 0), e: toDisp(e1rm(l)) }));
  modal(`<h3>${esc(name)}</h3><p class="mut">${ls.length ? `${ls.length} ${ls.length === 1 ? "session" : "sessions"} logged. Best top set: ${esc(Math.max(...pts.map(p => p.w)))} ${unit()}` : "No sessions logged yet."}</p>
${pts.length > 1 ? `<div class="chart" id="chart"></div><p class="legend"><span class="k1"></span>Heaviest set (${unit()}) <span class="k2"></span>Estimated max (${unit()})</p>` : ""}
<div class="hlist">${ls.map(l => `<div class="hrow static"><span class="hn">${fmtDate(l.date)}</span><span class="hs">${esc(setsText(l.sets))}</span>${l.note ? `<span class="hs">${esc(l.note)}</span>` : ""}</div>`).join("")}</div>`);
  if (pts.length > 1) drawChart($("#chart"), pts);
}
function drawChart(el, pts) {
  const W = el.clientWidth || 320, H = 180, p = { l: 36, r: 10, t: 10, b: 24 };
  const vals = pts.flatMap(q => [q.w, q.e]).filter(v => v > 0);
  let lo = Math.min(...vals), hi = Math.max(...vals); if (hi === lo) { hi += 5; lo = Math.max(0, lo - 5); }
  const X = i => p.l + (W - p.l - p.r) * (pts.length === 1 ? 0.5 : i / (pts.length - 1));
  const Y = v => p.t + (H - p.t - p.b) * (1 - (v - lo) / (hi - lo));
  const line = (k, cls) => `<polyline class="${cls}" fill="none" points="${pts.map((q, i) => X(i).toFixed(1) + "," + Y(q[k]).toFixed(1)).join(" ")}"/>` + pts.map((q, i) => `<circle class="${cls}" cx="${X(i).toFixed(1)}" cy="${Y(q[k]).toFixed(1)}" r="3"/>`).join("");
  const ticks = [lo, (lo + hi) / 2, hi].map(v => `<text x="${p.l - 6}" y="${Y(v) + 4}" text-anchor="end">${Math.round(v)}</text><line class="gl" x1="${p.l}" x2="${W - p.r}" y1="${Y(v)}" y2="${Y(v)}"/>`).join("");
  const dl = [0, pts.length - 1].map(i => `<text x="${X(i)}" y="${H - 6}" text-anchor="${i ? "end" : "start"}">${fmtDate(pts[i].d)}</text>`).join("");
  el.innerHTML = `<svg width="${W}" height="${H}" viewBox="0 0 ${W} ${H}" role="img" aria-label="Weight over time">${ticks}${line("e", "l2")}${line("w", "l1")}${dl}</svg>`;
}

// ---------- exercise database ----------
function ensureDB() {
  if (DB) return Promise.resolve(DB);
  if (!dbPromise) dbPromise = fetch("exercises.json").then(r => r.json()).then(j => (DB = j));
  return dbPromise;
}
const LEG_M = ["Legs", "Glutes & hips", "Calves"];
const COMPOUND = /squat|deadlift|\bpress\b|\brow\b|rows\b|pull[- ]?up|chin[- ]?up|pulldown|pull[- ]down|lunge|\bdips?\b|push[- ]?up|hip thrust|clean|snatch|step[- ]?up|good morning|rack pull|leg press|thruster|swing/i;
function kindOf(r) {
  const n = r.name, m = (r.primary || []).join(" ");
  if (/stretch|pose\b|yoga/i.test(n)) return "stretch";
  if (/cardio/i.test(m) || /\brun\b|running|jog|bike|cycling|treadmill|rowing machine|elliptical|jump rope|jumping jack|burpee|sprint/i.test(n)) return "cardio";
  if (COMPOUND.test(n) && !/calf/i.test(n)) return "compound";
  return "isolation";
}
function defaultsFor(r) {
  const k = kindOf(r), m = r.primary || [];
  const legs = m.some(x => LEG_M.includes(x)) || /squat|lunge|leg |calf|deadlift|hip thrust|glute/i.test(r.name);
  const mus = [...new Set([...(r.primary || []), ...(r.secondary || [])])].join(", ") || "See exercise page";
  let d;
  if (k === "stretch") d = { sets: 2, reps: "30 sec", rir: "—", rest: "15s", warmSets: 0 };
  else if (k === "cardio") d = { sets: 1, reps: "5–10 min", rir: "easy", rest: "—", warmSets: 0 };
  else if (k === "compound") d = legs ? { sets: 3, reps: "6–10", rir: "1–2", rest: "3m", warmSets: 2 } : { sets: 2, reps: "6–10", rir: "1–2", rest: "2.5–3m", warmSets: 1 };
  else if (m.includes("Forearms") || /wrist/i.test(r.name)) d = { sets: 3, reps: "12–20", rir: "0–1", rest: "1m", warmSets: 0 };
  else if (/calf/i.test(r.name) || m.includes("Calves")) d = { sets: 2, reps: "10–15", rir: "0–1", rest: "1.5m", warmSets: 0 };
  else if (/lateral raise|rear delt|reverse fly|face pull/i.test(r.name)) d = { sets: 3, reps: "10–15", rir: "0–1", rest: "1–1.5m", warmSets: 0 };
  else d = { sets: 2, reps: "8–12", rir: "0–1", rest: "1.5–2m", warmSets: 0 };
  const swaps = DB.filter(o => o.slug !== r.slug && (o.primary || [])[0] === m[0] && kindOf(o) === k).slice(0, 2).map(o => o.name).join(" / ");
  return Object.assign(d, { name: r.name, slug: r.slug, gif: r.gif, swap: swaps, muscles: mus, note: "", region: legs ? "legs" : "upper" });
}
function openPicker(title, onPick) {
  modal(`<h3>${esc(title)}</h3><input id="pq" type="search" placeholder="Search exercises, e.g. incline curl" autocomplete="off"><div class="chips" id="pchips"></div><p class="mut small" id="pinfo">Loading the exercise library…</p><div class="pick" id="pres"></div><button class="ghost" id="pmore" hidden>Show more</button>`);
  let mus = "", lim = 30;
  ensureDB().then(db => {
    const counts = {}; db.forEach(r => (r.primary || []).forEach(m => counts[m] = (counts[m] || 0) + 1));
    const top = Object.keys(counts).sort((a, b) => counts[b] - counts[a]).slice(0, 16);
    $("#pchips").innerHTML = ["All", ...top].map(m => `<button class="chip${m === "All" ? " on" : ""}" data-mus="${esc(m === "All" ? "" : m)}">${esc(m)}</button>`).join("");
    const draw = () => {
      const q = $("#pq").value.trim().toLowerCase().split(/\s+/).filter(Boolean);
      const res = db.filter(r => (!mus || (r.primary || []).includes(mus) || (r.secondary || []).includes(mus)) && q.every(w => (r.name + " " + (r.equipment || []).join(" ")).toLowerCase().includes(w)));
      $("#pinfo").textContent = `${res.length} of ${db.length} exercises`;
      $("#pres").innerHTML = res.slice(0, lim).map(r => `<button class="pi" data-slug="${esc(r.slug)}"><img src="${B}${esc(r.gif)}" alt="" loading="lazy"><span class="pn">${esc(r.name)}</span><span class="pm">${esc((r.primary || []).join(", "))}</span>${(r.equipment || []).length ? `<span class="pm">${esc(r.equipment.join(", "))}</span>` : ""}</button>`).join("");
      $("#pmore").hidden = res.length <= lim;
    };
    $("#pq").oninput = () => { lim = 30; draw(); };
    $("#pchips").onclick = ev => { const b = ev.target.closest(".chip"); if (!b) return; mus = b.dataset.mus; lim = 30; [...$("#pchips").children].forEach(c => c.classList.toggle("on", c === b)); draw(); };
    $("#pmore").onclick = () => { lim += 30; draw(); };
    $("#pres").onclick = ev => { const b = ev.target.closest(".pi"); if (!b) return; const r = db.find(o => o.slug === b.dataset.slug); onPick(defaultsFor(r)); };
    draw(); $("#pq").focus();
  }).catch(() => { $("#pinfo").textContent = "Couldn't load the exercise library. Check your internet connection and try again."; });
}
function openDetails(d, i) {
  const x = dayOf(d).ex[i];
  const f = (id, label, v, extra = "") => `<label class="fl">${label}<input id="${id}" value="${esc(v)}" ${extra}></label>`;
  modal(`<h3>Edit details</h3>${f("fName", "Name", x.name)}<div class="two">${f("fSets", "Sets", x.sets, 'inputmode="numeric"')}${f("fReps", "Reps", x.reps)}${f("fRir", "RIR", x.rir)}${f("fRest", "Rest", x.rest)}</div>
<label class="fl">Warm-up sets<select id="fWs">${[0, 1, 2].map(n => `<option value="${n}"${+x.warmSets === n ? " selected" : ""}>${n}</option>`).join("")}</select></label>
<label class="fl">Body region<select id="fReg"><option value="upper"${x.region !== "legs" ? " selected" : ""}>Upper body</option><option value="legs"${x.region === "legs" ? " selected" : ""}>Legs (leg warm-up goes before the first one)</option></select></label>
${f("fSwap", "Swap", x.swap)}${f("fMus", "Muscles", x.muscles)}<label class="fl">Note<textarea id="fNote" rows="3">${esc(x.note)}</textarea></label>
<p class="mut small">Renaming starts a new history: logs are grouped by exercise name.</p><p class="err" id="fErr" role="alert"></p>
<div class="btns"><button class="pri" data-m="save">Save</button><button data-m="close">Cancel</button></div>`, act => {
    if (act !== "save") return;
    const name = $("#fName").value.trim(), sets = +$("#fSets").value;
    if (!name) return void ($("#fErr").textContent = "Give the exercise a name.");
    if (!(sets >= 1 && sets <= 10)) return void ($("#fErr").textContent = "Sets must be a number from 1 to 10.");
    Object.assign(x, { name, sets, reps: $("#fReps").value.trim(), rir: $("#fRir").value.trim(), rest: $("#fRest").value.trim(), warmSets: +$("#fWs").value, region: $("#fReg").value, swap: $("#fSwap").value.trim(), muscles: $("#fMus").value.trim(), note: $("#fNote").value.trim() });
    persist(true); close(); render();
  });
}
function confirmBox(text, yes, fn) {
  modal(`<h3>${esc(text)}</h3><div class="btns"><button class="danger" data-m="yes">${esc(yes)}</button><button data-m="close">Cancel</button></div>`, act => { if (act === "yes") { fn(); close(); render(); } });
}

// ---------- events ----------
document.addEventListener("click", ev => {
  const b = ev.target.closest("[data-act]"); if (!b || b.closest("#modal")) return;
  const c = b.closest(".card"), d = c ? c.dataset.d : b.dataset.d, i = c ? +c.dataset.i : -1, day = dayOf(d);
  const act = b.dataset.act;
  if (act === "log") openLog(d, i);
  else if (act === "hist") openHist(day.ex[i].name);
  else if (act === "details") openDetails(d, i);
  else if (act === "up" || act === "down") { const j = i + (act === "up" ? -1 : 1); if (j < 0 || j >= day.ex.length) return; [day.ex[i], day.ex[j]] = [day.ex[j], day.ex[i]]; persist(true); render(); }
  else if (act === "remove") confirmBox(`Remove ${day.ex[i].name} from ${day.title.split(/ — |: /)[0]}? Its logged history stays.`, "Remove", () => { day.ex.splice(i, 1); persist(true); });
  else if (act === "replace") openPicker(`Replace ${day.ex[i].name}`, nx => { day.ex[i] = nx; persist(true); close(); render(); });
  else if (act === "add") openPicker(`Add to ${day.title.split(/ — |: /)[0]}`, nx => { day.ex.push(nx); persist(true); close(); render(); setTimeout(() => { const cs = document.querySelectorAll(`.card[data-d="${d}"]`); cs[cs.length - 1]?.scrollIntoView({ block: "center" }); }, 50); });
});
$("#editBtn").onclick = () => { edit = !edit; render(); };
$("#resetPlan").onclick = () => openTemplates(true);
document.addEventListener("click", ev => { if (ev.target.closest("[data-pick-template]")) openTemplates(!!S.plan); });

// ---------- starter templates ----------
function openTemplates(replacing) {
  const T = window.TEMPLATES;
  modal(`<h3>${replacing ? "Switch to a different plan" : "Welcome to Liftledger"}</h3><p class="mut">${replacing ? "This replaces your current plan. Your logged history stays." : "Pick a plan to start with. You can change any exercise later with Edit plan."}</p>
<div class="tpl">${T.map(t => `<button class="tp" data-m="tpl" data-id="${t.id}"><span class="pn">${esc(t.name)}</span><span class="pm">${esc(t.blurb)}</span></button>`).join("")}</div>`, (act, btn) => {
    if (act !== "tpl") return;
    const t = T.find(x => x.id === btn.dataset.id); if (!t) return;
    S.plan = { days: clone(t.days) }; S.settings.template = t.id; persist(true); close(); edit = t.id === "empty"; render(); window.scrollTo(0, 0);
  });
}

// ---------- settings ----------
function openSettings() {
  const u = unit();
  modal(`<h3>Settings</h3>
<p class="label">Weight unit</p><div class="chips" role="group" aria-label="Weight unit"><button class="chip${u === "kg" ? " on" : ""}" data-m="unit" data-u="kg" aria-pressed="${u === "kg"}">Kilograms (kg)</button><button class="chip${u === "lb" ? " on" : ""}" data-m="unit" data-u="lb" aria-pressed="${u === "lb"}">Pounds (lb)</button></div>
<p class="mut small">Switching converts everything on screen. Your logs are kept exactly.</p>
<p class="label">Plan</p><div class="btns"><button data-m="tpls">Switch to a different plan</button></div>
<p class="label">Your data</p><p class="mut small">Everything is saved on this ${DESKTOP ? "computer" : "device, in this browser"}. Nothing is sent anywhere. Use Download backup in History to move it to another device.</p>
${DESKTOP ? `<p class="label">Updates</p><p class="mut small" id="upInfo">Version ${esc(window.APP_VERSION || "")}</p><div class="btns"><button data-m="upd">Check for updates</button></div>` : `<p class="label">Desktop app</p><p class="mut small">Liftledger also installs as an app on Mac and Windows. <a href="${RELEASES}" target="_blank" rel="noopener">Download it</a>.</p>`}
<p class="mut small">Exercise animations by <a href="https://fitnessprogramer.com" target="_blank" rel="noopener">Fitness Programer</a>.</p>`, (act, btn) => {
    if (act === "unit") { S.settings.unit = btn.dataset.u; persist(); render(); openSettings(); }
    else if (act === "tpls") openTemplates(!!S.plan);
    else if (act === "upd") checkUpdate(true);
  });
}
$("#settingsBtn").onclick = openSettings;

// ---------- desktop updates (Tauri only) ----------
async function checkUpdate(manual) {
  const up = window.__TAURI__ && window.__TAURI__.updater; if (!up) return;
  const info = t => { const el = $("#upInfo"); if (el) el.textContent = t; };
  try {
    if (manual) info("Checking…");
    const u = await up.check();
    if (!u) { if (manual) info(`You have the latest version (${window.APP_VERSION || ""}).`); return; }
    modal(`<h3>Update available: v${esc(u.version)}</h3><p class="mut">You have v${esc(u.currentVersion)}. The app restarts after installing. Your logs are kept.</p><p class="err" id="upErr" role="alert"></p>
<div class="btns"><button class="pri" data-m="install">Install and restart</button><button data-m="close">Later</button></div>`, async (act, btn) => {
      if (act !== "install") return;
      btn.disabled = true; btn.textContent = "Downloading…";
      try { await u.downloadAndInstall(); await window.__TAURI__.process.relaunch(); }
      catch (err) { btn.disabled = false; btn.textContent = "Try again"; $("#upErr").textContent = "The update failed to install. Check your connection and try again."; }
    });
  } catch (err) { if (manual) info("Couldn't check for updates. Check your internet connection."); }
}
// roll the session date over to today when the app comes back, unless a set was logged in the last 3 hours (a workout running past midnight stays on one date)
function rollDate() {
  const d = currentSessionDate(); if (d === sessionDate) return;
  sessionDate = d; render();
}
document.addEventListener("visibilitychange", () => { if (!document.hidden) rollDate(); });
window.addEventListener("focus", rollDate);
setInterval(rollDate, 60e3);
$("#hq").oninput = () => { histLimit = 15; renderHistory(); };
$("#hmore").onclick = () => { histLimit += 15; renderHistory(); };
$("#hlist").onclick = ev => { const r = ev.target.closest("[data-hname]"); if (r) openHist(r.dataset.hname); };
$("#backupBtn").onclick = async () => {
  const text = JSON.stringify({ app: "liftledger", version: 1, plan: S.plan, planTs: S.planTs, logs: S.logs, settings: S.settings }, null, 1);
  const name = `liftledger-backup-${today()}.json`;
  if (DESKTOP) {
    try {
      const path = await window.__TAURI__.dialog.save({ defaultPath: name, filters: [{ name: "Liftledger backup", extensions: ["json"] }] });
      if (!path) return;
      await window.__TAURI__.fs.writeTextFile(path, text);
      status("Backup saved");
    } catch (err) { status("Couldn't save the backup file. Try another folder.", true); }
    return;
  }
  const a = document.createElement("a"); a.href = URL.createObjectURL(new Blob([text], { type: "application/json" })); a.download = name; document.body.appendChild(a); a.click(); a.remove();
};
$("#restoreIn").onchange = async ev => {
  const file = ev.target.files[0]; if (!file) return;
  try { const j = JSON.parse(await file.text()); if (!j.logs) throw 0; mergeIn(j); if (!S.plan && j.plan) { S.plan = j.plan; S.planTs = j.planTs || Date.now(); if (!$("#modal").hidden && $("#modal [data-m=tpl]")) close(); } if (j.settings && j.settings.unit && !S.planTs) S.settings.unit = j.settings.unit; persist(); render(); status("Backup restored and merged"); }
  catch (_) { status("That file isn't a Liftledger backup", true); }
  ev.target.value = "";
};

// ---------- status and merge ----------
function status(t, warn) { const el = $("#syncStatus"); el.textContent = t; el.classList.toggle("warn", !!warn); }
function mergeIn(r) {
  let changed = false;
  for (const [id, l] of Object.entries(r.logs || {})) { const mine = S.logs[id]; if (!mine || (l.ts || 0) > (mine.ts || 0)) { S.logs[id] = l; changed = true; } }
  if (r.plan && (r.planTs || 0) > (S.planTs || 0)) { S.plan = r.plan; S.planTs = r.planTs; changed = true; }
  return changed;
}
// show the exercise name when an animation can't load (offline or blocked)
document.addEventListener("error", ev => {
  const img = ev.target; if (!(img instanceof HTMLImageElement) || img.dataset.fb) return;
  img.dataset.fb = "1"; const ph = document.createElement("span"); ph.className = "noimg"; ph.textContent = img.alt || "Animation unavailable"; img.replaceWith(ph);
}, true);

render();
if (!S.plan) openTemplates(false);
if (!DESKTOP) $("#syncStatus").innerHTML = `Saved in this browser. <a href="${RELEASES}" target="_blank" rel="noopener">Get the desktop app</a>`;
else { window.__TAURI__.app && window.__TAURI__.app.getVersion().then(v => (window.APP_VERSION = v)).catch(() => {}); setTimeout(() => checkUpdate(false), 3000); }
ensureDB().catch(() => {});
})();
