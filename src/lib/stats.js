// Personal learning statistics — one store that every section writes into.
// Shape: { wotd:{A1:["de",..]}, daily:{A1:{w:n,g:n,r:n,a:n,s:n,full:n}}, days:{"YYYY-MM-DD":n} }
const KEY = "suri_stats_v1";
export const DAILY_STEPS = ["w", "g", "r", "a", "s"];
export const DAILY_TARGET = 10; // 10 completed daily plans per level = 100 %
const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const empty = () => ({ wotd: {}, daily: {}, days: {} });
export function readStats() {
  try { const s = JSON.parse(localStorage.getItem(KEY) || "null"); if (s && typeof s === "object") return { ...empty(), ...s }; } catch { /* storage blocked */ }
  return empty();
}
function save(s) {
  try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* storage blocked */ }
  try { window.dispatchEvent(new Event("suri-stats")); } catch { /* */ }
}
const tick = (s) => { const k = dayKey(); s.days[k] = (s.days[k] || 0) + 1; };
export function recordWotd(level, de) {
  if (!level || !de) return;
  const s = readStats(); const a = s.wotd[level] || [];
  if (!a.includes(de)) { s.wotd[level] = [...a, de]; tick(s); save(s); }
}
export function forgetWotd() { const s = readStats(); s.wotd = {}; save(s); }
// step ∈ DAILY_STEPS; counts the first completion of a step per day per level
export function recordDaily(level, step, pct) {
  if (!level || !DAILY_STEPS.includes(step)) return;
  const s = readStats(); const d = s.daily[level] || { w: 0, g: 0, r: 0, a: 0, s: 0, full: 0, last: {} };
  d.last = d.last || {};
  const key = dayKey();
  const seen = d.last[step] === key;
  if (!seen) { d[step] = (d[step] || 0) + 1; d.last[step] = key; tick(s); }
  d.best = d.best || {}; d.best[step] = Math.max(d.best[step] || 0, Math.round(pct || 0));
  if (DAILY_STEPS.every((k) => d.last[k] === key) && d.fullDay !== key) { d.fullDay = key; d.full = (d.full || 0) + 1; }
  s.daily[level] = d; save(s);
}
export function recentDays(n = 7) {
  const s = readStats(); const out = [];
  for (let i = n - 1; i >= 0; i--) { const d = new Date(); d.setDate(d.getDate() - i); const k = dayKey(d); out.push({ k, n: s.days[k] || 0, wd: d.getDay() }); }
  return out;
}
// per-level summary used by pyramid, hexagon and the stats tab
export function levelExtras(level, wotdTotal = 60) {
  const s = readStats(); const w = (s.wotd[level] || []).length;
  const d = s.daily[level] || {};
  const pct = (n, t) => Math.max(0, Math.min(100, Math.round((n / t) * 100)));
  const steps = DAILY_STEPS.reduce((a, k) => a + (d[k] || 0), 0);
  return {
    wotdKnown: w, wotdPct: pct(w, wotdTotal || 60),
    dailySteps: steps, dailyFull: d.full || 0,
    dailyPct: pct(steps, DAILY_STEPS.length * DAILY_TARGET),
    skill: { w: pct(d.w || 0, DAILY_TARGET), g: pct(d.g || 0, DAILY_TARGET), r: pct(d.r || 0, DAILY_TARGET), a: pct(d.a || 0, DAILY_TARGET), s: pct(d.s || 0, DAILY_TARGET) },
  };
}
// one-time import of words marked "known" before stats existed
export function backfillWotd(pool) {
  try {
    const known = JSON.parse(localStorage.getItem("suri_wotd_known") || "[]");
    const s = readStats(); let ch = false;
    for (const de of known) { const w = pool.find((x) => x.de === de); if (w && !(s.wotd[w._level] || []).includes(de)) { s.wotd[w._level] = [...(s.wotd[w._level] || []), de]; ch = true; } }
    if (ch) { try { localStorage.setItem(KEY, JSON.stringify(s)); } catch { /* */ } }
  } catch { /* */ }
}
