// Fetches pictures before they are needed, one after another, so screens open with their images already there.
const seen = new Set(), queue = []; let busy = false;
const slow = () => { const c = typeof navigator !== "undefined" && navigator.connection; return !!c && (c.saveData || /2g|3g/.test(c.effectiveType || "")); };
function next() {
  const src = queue.shift(); if (!src) { busy = false; return; }
  busy = true; const i = new Image(); i.decoding = "async"; i.onload = next; i.onerror = () => { seen.delete(src); next(); }; i.src = src;
}
// urgent: wanted on the very next screen, so it goes first and also on slow connections
export function warm(list, urgent) {
  if (typeof Image === "undefined" || (!urgent && slow())) return;
  const add = list.filter((s) => s && !seen.has(s)); add.forEach((s) => seen.add(s));
  if (urgent) queue.unshift(...add); else queue.push(...add);
  if (!busy) next();
}
const g = (s) => s.split(" ").map((n) => `/games/${n}.webp`);
// After the first screen is up: what the learner is most likely to open next. About 2 MB in total, kept on the device afterwards.
export function warmApp() {
  const go = () => warm(["/journey-banner.webp", "/A1Journey.webp", ...g("flame door_shut door_lock door_open s_grammar s_words s_cards s_stories s_ubung s_dialog s_pre s_exam heart wm aq sp zk hd vj pb ws fd rq flame_in trophy_in"), "/a1b1s1.webp", "/suri-agent.webp", "/card.webp"]);
  const idle = () => (window.requestIdleCallback ? window.requestIdleCallback(go, { timeout: 3000 }) : setTimeout(go, 600));
  if (document.readyState === "complete") setTimeout(idle, 1200); else window.addEventListener("load", () => setTimeout(idle, 1200), { once: true });
}
