// Focus timer (pomodoro): pick minutes to work + minutes to rest. State lives in a tiny module-level store so it keeps
// running while the user moves around the app, and survives a reload (end time is stored, not a counter).
import { useEffect, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { Play, Pause, RotateCcw, Minus, Plus, SkipForward, SlidersHorizontal, X } from "lucide-react";
import { useNavLayer } from "./lib/nav.js";

const KEY = "suri_tm";
const clampN = (n, a, b) => Math.max(a, Math.min(b, n));
const TX = {
  tr: { title: "Odak zamanlayıcı", work: "Çalışma", rest: "Mola", min: "dk", focus: "ODAKLAN", brk: "MOLA", round: "tur", start: "Başla", pause: "Duraklat", resume: "Devam", reset: "Sıfırla", skip: "Atla", presets: "Hazır" },
  en: { title: "Focus timer", work: "Work", rest: "Break", min: "min", focus: "FOCUS", brk: "BREAK", round: "round", start: "Start", pause: "Pause", resume: "Resume", reset: "Reset", skip: "Skip", presets: "Presets" },
  es: { title: "Temporizador", work: "Trabajo", rest: "Descanso", min: "min", focus: "ENFOQUE", brk: "PAUSA", round: "ronda", start: "Iniciar", pause: "Pausar", resume: "Seguir", reset: "Reiniciar", skip: "Saltar", presets: "Ajustes" },
  uk: { title: "Таймер фокусу", work: "Робота", rest: "Перерва", min: "хв", focus: "ФОКУС", brk: "ПЕРЕРВА", round: "коло", start: "Почати", pause: "Пауза", resume: "Далі", reset: "Скинути", skip: "Пропустити", presets: "Шаблони" },
  ar: { title: "مؤقّت التركيز", work: "العمل", rest: "الراحة", min: "د", focus: "تركيز", brk: "راحة", round: "جولة", start: "ابدأ", pause: "إيقاف مؤقت", resume: "متابعة", reset: "إعادة", skip: "تخطّي", presets: "جاهزة" },
  fa: { title: "تایمر تمرکز", work: "کار", rest: "استراحت", min: "دقیقه", focus: "تمرکز", brk: "استراحت", round: "دور", start: "شروع", pause: "توقف", resume: "ادامه", reset: "بازنشانی", skip: "رد کردن", presets: "آماده" },
  ku: { title: "کاتژمێری سەرنج", work: "کار", rest: "پشوو", min: "خولەک", focus: "سەرنج", brk: "پشوو", round: "خول", start: "دەستپێبکە", pause: "ڕاگرتن", resume: "بەردەوامبە", reset: "ڕێکخستنەوە", skip: "تێپەڕە", presets: "ئامادە" },
};

// ───── store ─────
let st = (() => {
  const d = { work: 25, rest: 5, phase: "work", status: "idle", remMs: 25 * 60000, endAt: 0, rounds: 0 };
  try {
    const s = JSON.parse(localStorage.getItem(KEY) || "null");
    if (s && typeof s === "object") {
      const m = { ...d, ...s };
      m.work = clampN(+m.work || 25, 5, 90); m.rest = clampN(+m.rest || 5, 1, 30);
      if (m.status === "run") { if (m.endAt > Date.now()) m.remMs = m.endAt - Date.now(); else { m.status = "idle"; m.phase = "work"; m.remMs = m.work * 60000; } }
      return m;
    }
  } catch { /* ignore */ }
  return d;
})();
const subs = new Set(); let timer = null; let actx = null;
const durOf = (s, ph = s.phase) => (ph === "work" ? s.work : s.rest) * 60000;
const save = () => { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch { /* ignore */ } };
const emit = (patch) => { st = { ...st, ...patch }; save(); subs.forEach((f) => f()); };
const rem = () => (st.status === "run" ? Math.max(0, st.endAt - Date.now()) : st.remMs);
function chime() {
  try {
    const C = window.AudioContext || window.webkitAudioContext; if (!C) return; actx = actx || new C(); if (actx.state === "suspended") actx.resume();
    [660, 880, 1100].forEach((f, i) => { const o = actx.createOscillator(), g = actx.createGain(); o.type = "sine"; o.frequency.value = f; o.connect(g); g.connect(actx.destination);
      const t0 = actx.currentTime + i * 0.16; g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(0.22, t0 + 0.02); g.gain.exponentialRampToValueAtTime(0.0001, t0 + 0.34); o.start(t0); o.stop(t0 + 0.36); });
  } catch { /* ignore */ }
  try { navigator.vibrate && navigator.vibrate([160, 90, 160]); } catch { /* ignore */ }
}
function tick() {
  if (st.status !== "run") return;
  if (st.endAt - Date.now() <= 0) {
    chime();
    const next = st.phase === "work" ? "rest" : "work";
    emit({ phase: next, rounds: st.phase === "work" ? st.rounds + 1 : st.rounds, endAt: Date.now() + durOf(st, next), remMs: durOf(st, next) });
  } else { st = { ...st }; subs.forEach((f) => f()); } // new snapshot each tick so the clock text re-renders
}
const loop = () => { if (timer) return; timer = setInterval(tick, 500); };
if (st.status === "run") loop();
export const timerApi = {
  setWork(n) { n = clampN(n, 5, 90); if (st.status === "idle") emit({ work: n, remMs: st.phase === "work" ? n * 60000 : st.remMs }); else emit({ work: n }); },
  setRest(n) { n = clampN(n, 1, 30); if (st.status === "idle") emit({ rest: n, remMs: st.phase === "rest" ? n * 60000 : st.remMs }); else emit({ rest: n }); },
  start() { try { const C = window.AudioContext || window.webkitAudioContext; if (C) { actx = actx || new C(); actx.resume && actx.resume(); } } catch { /* ignore */ }
    const r = st.remMs > 0 ? st.remMs : durOf(st); emit({ status: "run", endAt: Date.now() + r, remMs: r }); loop(); },
  pause() { emit({ status: "pause", remMs: rem() }); },
  reset() { emit({ status: "idle", phase: "work", rounds: 0, endAt: 0, remMs: st.work * 60000 }); },
  skip() { const next = st.phase === "work" ? "rest" : "work"; emit({ phase: next, remMs: durOf(st, next), endAt: st.status === "run" ? Date.now() + durOf(st, next) : 0 }); },
  preset(w, r) { emit({ work: w, rest: r, ...(st.status === "idle" ? { remMs: (st.phase === "work" ? w : r) * 60000 } : {}) }); },
};
const subscribe = (f) => { subs.add(f); return () => subs.delete(f); };
const useTm = () => useSyncExternalStore(subscribe, () => st);
export const fmt = (ms) => { const s = Math.ceil(ms / 1000); return `${String(Math.floor(s / 60)).padStart(2, "0")}:${String(s % 60).padStart(2, "0")}`; };
const stepW = (n, d) => clampN(n + d * 5, 5, 90);
const stepR = (n, d) => clampN(n + d * (n >= 10 || (n === 10 && d > 0) ? 5 : 1), 1, 30);

// ───── dial ─────
const TICKS = Array.from({ length: 60 }, (_, i) => i);
function Dial({ s }) {
  const sweep = useRef(null); const ticks = useRef(null);
  useEffect(() => {
    let raf = 0;
    const frame = () => {
      const total = durOf(s); const left = s.status === "run" ? Math.max(0, s.endAt - Date.now()) : s.remMs;
      const p = total ? clampN(1 - left / total, 0, 1) : 0;
      if (sweep.current) sweep.current.style.setProperty("--p", (p * 360).toFixed(2));
      if (ticks.current) { const lit = Math.round(p * 60); const kids = ticks.current.children; for (let i = 0; i < kids.length; i++) kids[i].setAttribute("data-on", i < lit ? "1" : "0"); }
      if (s.status === "run") raf = requestAnimationFrame(frame);
    };
    frame(); return () => cancelAnimationFrame(raf);
  }, [s]);
  return (
    <div className="s-tm-dial" data-run={s.status === "run" ? "1" : "0"} data-ph={s.phase}>
      <div className="s-tm-sweep" ref={sweep} />
      <svg viewBox="0 0 200 200" className="s-tm-ticks" aria-hidden="true">
        <g ref={ticks}>{TICKS.map((i) => { const a = (i * 6 * Math.PI) / 180, big = i % 5 === 0, r1 = big ? 80 : 84, r2 = 92;
          return <line key={i} x1={100 + r1 * Math.sin(a)} y1={100 - r1 * Math.cos(a)} x2={100 + r2 * Math.sin(a)} y2={100 - r2 * Math.cos(a)} strokeWidth={big ? 2.4 : 1.4} strokeLinecap="round" data-on="0" />; })}</g>
      </svg>
    </div>
  );
}

// ───── home tile (half width): dial and start. The dial or the settings button opens the full panel ─────
export default function FocusTimer({ lang = "tr" }) {
  const s = useTm(); const t = TX[lang] || TX.en; const [open, setOpen] = useState(false);
  const run = s.status === "run"; const left = run ? Math.max(0, s.endAt - Date.now()) : s.remMs;
  useNavLayer(open, () => setOpen(false), { depth: 4, modal: true });
  const go = run ? t.pause : s.status === "idle" ? t.start : t.resume;
  return (
    <div className="s-dt s-dt-teal s-tm s-tm-half" dir={["ar", "fa", "ku"].includes(lang) ? "rtl" : "ltr"} role="region" aria-label={t.title} data-run={run ? "1" : "0"} data-ph={s.phase}>
      <button type="button" className="s-tm-dialwrap" dir="ltr" onClick={() => setOpen(true)} aria-label={`${t.title}: ${fmt(left)}`}>
        <Dial s={s} />
        <span className="s-tm-center"><b className="s-tm-time">{fmt(left)}</b><span className="s-tm-ph">{s.phase === "work" ? t.focus : t.brk}</span></span>
      </button>
      <div className="s-tm-actions">
        <button type="button" className="s-tm-go" onClick={() => (run ? timerApi.pause() : timerApi.start())}>{run ? <Pause size={17} /> : <Play size={17} />}<span>{go}</span></button>
        <button type="button" className="s-tm-ic" onClick={() => setOpen(true)} aria-label={`${t.work}, ${t.rest}`}><SlidersHorizontal size={17} /></button>
      </div>
      {open && createPortal(
        <div className="s-tm-sheet" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
          <div role="dialog" aria-modal="true" aria-label={t.title}><button type="button" className="s-tm-x" autoFocus onClick={() => setOpen(false)} aria-label={CLOSE[lang] || CLOSE.en}><X size={20} /></button><TimerPanel lang={lang} /></div>
        </div>, document.body)}
    </div>
  );
}
const CLOSE = { tr: "Kapat", en: "Close", es: "Cerrar", uk: "Закрити", ar: "إغلاق", fa: "بستن", ku: "داخستن" };

// ───── full panel ─────
function TimerPanel({ lang = "tr" }) {
  const s = useTm(); const t = TX[lang] || TX.en; const rtl = lang === "ar" || lang === "fa" || lang === "ku";
  const run = s.status === "run"; const idle = s.status === "idle";
  const left = run ? Math.max(0, s.endAt - Date.now()) : s.remMs;
  const Step = ({ label, val, onDec, onInc, dis }) => (
    <div className="s-tm-row">
      <span className="s-tm-lab">{label}</span>
      <span className="s-tm-step">
        <button type="button" onClick={onDec} disabled={dis} aria-label={`${label} −`}><Minus size={14} /></button>
        <b>{val}<small> {t.min}</small></b>
        <button type="button" onClick={onInc} disabled={dis} aria-label={`${label} +`}><Plus size={14} /></button>
      </span>
    </div>
  );
  return (
    <div className="s-dt s-dt-teal s-dt-span s-tm" dir={rtl ? "rtl" : "ltr"} role="region" aria-label={t.title} data-run={run ? "1" : "0"} data-ph={s.phase}>
      <div className="s-tm-grid">
        <div className="s-tm-dialwrap" dir="ltr">
          <Dial s={s} />
          <div className="s-tm-center">
            <b className="s-tm-time">{fmt(left)}</b>
            <span className="s-tm-ph">{s.phase === "work" ? t.focus : t.brk}</span>
          </div>
        </div>
        <div className="s-tm-side">
          <div className="s-tm-head"><span>{t.title}</span>{s.rounds > 0 && <em>{s.rounds} {t.round}</em>}</div>
          <Step label={t.work} val={s.work} dis={false} onDec={() => timerApi.setWork(stepW(s.work, -1))} onInc={() => timerApi.setWork(stepW(s.work, 1))} />
          <Step label={t.rest} val={s.rest} dis={false} onDec={() => timerApi.setRest(stepR(s.rest, -1))} onInc={() => timerApi.setRest(stepR(s.rest, 1))} />
          <div className="s-tm-pre" dir="ltr">
            {[[25, 5], [50, 10], [90, 15]].map(([w, r]) => (
              <button key={w} type="button" data-on={s.work === w && s.rest === r ? "1" : "0"} onClick={() => timerApi.preset(w, r)}>{w}·{r}</button>
            ))}
          </div>
        </div>
      </div>
      <div className="s-tm-actions">
        <button type="button" className="s-tm-go" onClick={() => (run ? timerApi.pause() : timerApi.start())}>
          {run ? <Pause size={18} /> : <Play size={18} />}<span>{run ? t.pause : idle ? t.start : t.resume}</span>
        </button>
        <button type="button" className="s-tm-ic" onClick={() => timerApi.skip()} aria-label={t.skip}><SkipForward size={16} /></button>
        <button type="button" className="s-tm-ic" onClick={() => timerApi.reset()} aria-label={t.reset}><RotateCcw size={16} /></button>
      </div>
    </div>
  );
}
