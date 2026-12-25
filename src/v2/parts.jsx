import { useEffect, useRef, useState } from "react";
import { Check, Mic, Snail, Volume2, X } from "lucide-react";
import { canListen, listen, matchWords, say } from "./voice.js";

export const De = ({ children, className = "" }) => <span lang="de" dir="ltr" className={`v2-de ${className}`}>{children}</span>;

export function SayBtn({ text, t, slow = false, big = false }) {
  return (
    <button type="button" className={`v2-say${big ? " big" : ""}`} onClick={(e) => { e.stopPropagation(); say(text, slow ? 0.6 : 0.95); }} aria-label={`${slow ? t("slow") : t("listen")}: ${text}`}>
      {slow ? <Snail size={big ? 22 : 17} /> : <Volume2 size={big ? 26 : 17} />}
    </button>
  );
}

// Full-screen step frame with a progress bar and a close button
export function Frame({ t, dir, value, total, title, onClose, children, foot }) {
  const ref = useRef(null);
  useEffect(() => { ref.current?.focus({ preventScroll: true }); }, []);
  useEffect(() => { ref.current?.querySelector(".v2-frame-body")?.scrollTo(0, 0); }, [value]);
  useEffect(() => { const o = document.body.style.overflow; document.body.style.overflow = "hidden"; return () => { document.body.style.overflow = o; }; }, []);
  return (
    <div className="v2-frame" dir={dir} role="dialog" aria-modal="true" aria-label={title} tabIndex={-1} ref={ref}>
      <div className="v2-frame-head">
        <button type="button" className="v2-x" onClick={onClose} aria-label={t("close")}><X size={20} /></button>
        <div className="v2-bar" role="progressbar" aria-valuemin={0} aria-valuemax={total} aria-valuenow={value} aria-label={title}><i style={{ width: `${total ? (value / total) * 100 : 0}%` }} /></div>
      </div>
      <div className="v2-frame-body"><div className="v2-col">{children}</div></div>
      {foot && <div className="v2-frame-foot"><div className="v2-col">{foot}</div></div>}
    </div>
  );
}

// Three choices; the first pick counts, the right answer is always shown afterwards
export function Choice({ options, answer, onPick, picked, german = false }) {
  return (
    <div className="v2-opts">
      {options.map((o) => {
        const st = picked == null ? "" : o === answer ? "ok" : o === picked ? "no" : "off";
        return (
          <button key={o} type="button" className="v2-opt" data-st={st} disabled={picked != null} onClick={() => onPick(o)}>
            {german ? <De>{o}</De> : <span>{o}</span>}
            {st === "ok" && <Check size={18} />}{st === "no" && <X size={18} />}
          </button>
        );
      })}
    </div>
  );
}

export function SpeakBox({ de, tr, t, onRate, rated }) {
  const [state, setState] = useState("idle"); const [res, setRes] = useState(null); const stop = useRef(null);
  useEffect(() => () => stop.current?.(), []);
  const mic = () => {
    if (state === "on") { stop.current?.(); return; }
    setRes(null); setState("on");
    try { stop.current = listen({ onText: (h) => setRes({ h, m: matchWords(de, h) }), onEnd: () => setState("idle") }); } catch { setState("idle"); }
  };
  return (
    <div className="v2-speak">
      <p className="v2-big"><De>{res ? res.m.map((x, i) => <span key={i} data-w={x.ok ? "ok" : "no"}>{x.w} </span>) : de}</De></p>
      <p className="v2-tr">{tr}</p>
      <div className="v2-row center"><SayBtn text={de} t={t} big /><SayBtn text={de} t={t} slow big />
        {canListen() && <button type="button" className="v2-mic" data-on={state === "on" ? "1" : "0"} onClick={mic} aria-label={t("mic")}><Mic size={26} /></button>}
      </div>
      <p className="v2-live" aria-live="polite">{state === "on" ? t("micOn") : res ? <>{t("micGot")} <De>{res.h}</De></> : ""}</p>
      {canListen() && <p className="v2-fine">{t("micNote")}</p>}
      {!rated && <div className="v2-row two"><button type="button" className="v2-btn ghost" onClick={() => onRate(false)}>{t("hard")}</button><button type="button" className="v2-btn" onClick={() => onRate(true)}>{t("said")}</button></div>}
    </div>
  );
}
