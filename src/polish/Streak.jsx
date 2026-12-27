// Streak badge (top right) and the once-a-day moment when the flame lights up.
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { Check } from "lucide-react";
import { useNavLayer } from "../lib/nav.js";
import { Art, Sprite } from "../games/art.jsx";
import { sfx } from "../games/audio.js";
import { burst } from "../games/fx.js";
import { pcol, pdir, pt } from "./text.js";
import "./polish.css";
const LOC = ["tr", "en", "es", "uk", "ar", "fa"];
const KU = { 6: "یدسچپهش", 7: "YDSÇPÎŞ" }; // Sunday first; browsers have no Kurdish weekday names
const today = () => new Date().toISOString().slice(0, 10);

export default function Streak({ streak, lang, onHome }) {
  const [open, setOpen] = useState(false); const [n, setN] = useState(streak.count); const flame = useRef(null);
  useNavLayer(open, () => setOpen(false), { depth: 8, modal: true });
  useEffect(() => { // only when the count really grew today, only on the home screen, once
    if (!onHome || streak.count < 2 || streak.lastDate !== today()) return undefined;
    try { if (localStorage.getItem("suri_streak_seen") === today()) return undefined; } catch { return undefined; }
    const id = setTimeout(() => { try { localStorage.setItem("suri_streak_seen", today()); } catch { /* ignore */ } setN(streak.count - 1); setOpen(true); setTimeout(() => { setN(streak.count); sfx("streak"); burst(flame.current, 16, ["#F3701B", "#F4B21C", "#F6EDDC"]); }, 620); }, 900);
    return () => clearTimeout(id);
  }, [onHome, streak]);
  if (!streak.count) return null;
  const days = Array.from({ length: 7 }, (_, i) => { const d = new Date(); d.setDate(d.getDate() - 6 + i); const w = KU[pcol(lang)]?.[d.getDay()] ?? d.toLocaleDateString(LOC[pcol(lang)], { weekday: "narrow" }); return { w, on: i > 6 - Math.min(7, streak.count) }; });
  return <>
    <button type="button" className="st-badge" onClick={() => { setN(streak.count); setOpen(true); }} aria-label={pt(lang, "streakT", { n: streak.count })}><Art id="flame" size={26} eager /><b>{streak.count}</b></button>
    {open && createPortal(<div className="st-back" onClick={(e) => { if (e.target === e.currentTarget) setOpen(false); }}>
      <div role="dialog" aria-modal="true" aria-label={pt(lang, "streakT", { n: streak.count })} className="st-card" dir={pdir(lang)}>
        <div ref={flame} className="st-flame"><Sprite name="flame_in" frames={16} size={190} ms={760} /></div>
        <div className="st-n" key={n}>{n}</div><h2>{pt(lang, "streakT", { n: streak.count })}</h2><p>{pt(lang, "streakS")}</p>
        <div className="st-days">{days.map((d, i) => <span key={i} data-on={d.on ? "1" : undefined} style={{ animationDelay: `${.25 + i * .06}s` }}><i>{d.on && <Check size={15} strokeWidth={3.4} />}</i>{d.w}</span>)}</div>
        {(streak.best || 0) > streak.count && <p className="st-best">{pt(lang, "streakBest", { n: streak.best })}</p>}
        <button type="button" className="st-go" autoFocus onClick={() => setOpen(false)}>{pt(lang, "go")}</button>
      </div></div>, document.body)}
  </>;
}
