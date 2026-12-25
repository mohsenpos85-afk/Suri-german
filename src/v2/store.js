// Local state for the 2.0 features. Everything stays on the device.
//  suri_mist_v1  personal mistake notebook with spaced repetition
//  suri_life_v1  finished / saved scenarios
//  suri_ses_v1   finished short sessions
//  suri_ev_v1    anonymous usage counters (no text, no document content, never uploaded)
const read = (k, d) => { try { const v = JSON.parse(localStorage.getItem(k) || "null"); return v && typeof v === "object" ? { ...d, ...v } : { ...d }; } catch { return { ...d }; } };
const write = (k, v) => { try { localStorage.setItem(k, JSON.stringify(v)); } catch { /* storage unavailable */ } try { window.dispatchEvent(new Event("suri-v2")); } catch { /* */ } };
export const dayKey = (d = new Date()) => `${d.getFullYear()}-${String(d.getMonth() + 1).padStart(2, "0")}-${String(d.getDate()).padStart(2, "0")}`;
const DAY = 86400000;
export const STEPS_DAYS = [1, 3, 7, 14];

// ── mistakes: { items: { [de]: { de, wrong, t, why, src, n, box, due } } }
const M = "suri_mist_v1", M_MAX = 300;
export const allMistakes = () => Object.values(read(M, { items: {} }).items).sort((a, b) => a.due - b.due);
export const dueMistakes = (now = Date.now()) => allMistakes().filter((m) => m.due <= now);
export function addMistake({ de, wrong = "", t = "", why = "", src = "" }, now = Date.now()) {
  if (!de) return;
  const s = read(M, { items: {} }); const o = s.items[de];
  s.items[de] = { de, wrong: wrong || o?.wrong || "", t: t || o?.t || "", why: why || o?.why || "", src: src || o?.src || "", n: (o?.n || 0) + 1, box: 0, due: now };
  const keys = Object.keys(s.items);
  if (keys.length > M_MAX) keys.sort((a, b) => s.items[b].due - s.items[a].due).slice(0, keys.length - M_MAX).forEach((k) => delete s.items[k]);
  write(M, s);
}
// right → next interval; after the last interval the item is considered learned and leaves the notebook
export function gradeMistake(de, ok, now = Date.now()) {
  const s = read(M, { items: {} }); const m = s.items[de]; if (!m) return;
  if (!ok) { m.box = 0; m.due = now; m.n += 1; }
  else if (m.box >= STEPS_DAYS.length) delete s.items[de];
  else { m.due = now + STEPS_DAYS[m.box] * DAY; m.box += 1; }
  write(M, s);
}
export function removeMistake(de) { const s = read(M, { items: {} }); delete s.items[de]; write(M, s); }
export function clearMistakes() { write(M, { items: {} }); }

// ── life scenarios
const L = "suri_life_v1";
export const lifeState = () => read(L, { done: {}, saved: {} });
export function finishScenario(id, right, total) { const s = lifeState(); const o = s.done[id]; s.done[id] = { best: Math.max(o?.best || 0, right), total, n: (o?.n || 0) + 1, last: dayKey() }; write(L, s); }
export function toggleSaved(id) { const s = lifeState(); if (s.saved[id]) delete s.saved[id]; else s.saved[id] = 1; write(L, s); }

// ── sessions
const SE = "suri_ses_v1";
export const sessionState = () => read(SE, { days: {} });
export const sessionDoneToday = () => !!sessionState().days[dayKey()];
export function finishSession(minutes) { const s = sessionState(); const k = dayKey(); s.days[k] = (s.days[k] || 0) + minutes; write(SE, s); }

// ── product events: only a name, a number and the day. No free text can be passed in.
const EV = "suri_ev_v1";
export const EVENTS = ["onboarding_started", "onboarding_completed", "session_started", "session_completed", "scenario_started", "scenario_completed", "conversation_completed", "document_explained", "review_completed", "paywall_seen", "app_open"];
export function track(name) {
  if (!EVENTS.includes(name)) return;
  const s = read(EV, { first: dayKey(), days: {} }); const k = dayKey();
  s.days[k] = s.days[k] || {}; s.days[k][name] = (s.days[k][name] || 0) + 1;
  const old = Object.keys(s.days).sort(); while (old.length > 120) delete s.days[old.shift()];
  try { localStorage.setItem(EV, JSON.stringify(s)); } catch { /* */ }
}
export const eventLog = () => read(EV, { first: null, days: {} });
// did this device come back exactly n days after the first day?
export function retained(n, log = eventLog()) {
  if (!log.first) return null;
  const d = new Date(log.first + "T12:00:00"); d.setDate(d.getDate() + n);
  if (dayKey(d) > dayKey()) return null; // not reached yet
  return !!log.days[dayKey(d)];
}

// ── AI allowance shown to the user (the binding limit lives on the server)
const Q = "suri_ai_q";
export const AI_FREE_PER_DAY = Number(import.meta.env?.VITE_AI_FREE_PER_DAY || 10);
export const AI_PRO_PER_DAY = Number(import.meta.env?.VITE_AI_PRO_PER_DAY || 60);
export const aiUsed = () => { const s = read(Q, { d: "", n: 0 }); return s.d === dayKey() ? s.n : 0; };
export const aiCount = () => { const n = aiUsed() + 1; try { localStorage.setItem(Q, JSON.stringify({ d: dayKey(), n })); } catch { /* */ } return n; };
