// German speech output and (where the browser offers it) speech recognition.
let voice = null;
const load = () => { try { const v = window.speechSynthesis.getVoices().filter((x) => (x.lang || "").toLowerCase().startsWith("de")); voice = v.find((x) => x.localService && x.lang === "de-DE") || v.find((x) => x.lang === "de-DE") || v[0] || null; } catch { /* */ } };
if (typeof window !== "undefined" && window.speechSynthesis) { load(); try { window.speechSynthesis.addEventListener("voiceschanged", load); } catch { /* old browser */ } }
export function say(text, rate = 0.95) {
  try {
    const s = window.speechSynthesis; if (!s || !text) return false;
    s.cancel(); const u = new SpeechSynthesisUtterance(String(text)); u.lang = "de-DE"; if (voice) u.voice = voice; u.rate = rate; s.speak(u); return true;
  } catch { return false; }
}
export const hush = () => { try { window.speechSynthesis.cancel(); } catch { /* */ } };
const SR = typeof window !== "undefined" ? window.SpeechRecognition || window.webkitSpeechRecognition : null;
export const canListen = () => !!SR && (typeof window === "undefined" || window.isSecureContext !== false);
export function listen({ onText, onEnd }) {
  const r = new SR(); r.lang = "de-DE"; r.interimResults = false; r.maxAlternatives = 1; let got = false;
  r.onresult = (e) => { got = true; onText(e.results[0][0].transcript || ""); };
  r.onerror = () => {}; r.onend = () => onEnd(got);
  r.start(); return () => { try { r.abort(); } catch { /* */ } };
}
const norm = (s) => String(s).toLowerCase().replace(/[^a-zäöüß0-9\s]/g, " ").split(/\s+/).filter(Boolean);
// Which words of the target were recognised. This is word matching, not a pronunciation score.
export function matchWords(target, heard) {
  const h = norm(heard); return String(target).split(/\s+/).map((w) => { const n = norm(w)[0]; const i = n ? h.indexOf(n) : -1; if (i >= 0) h.splice(i, 1); return { w, ok: !n || i >= 0 }; });
}
