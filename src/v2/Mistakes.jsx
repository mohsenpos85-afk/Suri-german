import { useEffect, useMemo, useState } from "react";
import { Trash2 } from "lucide-react";
import { useNavLayer } from "../lib/nav.js";
import { Choice, De, Frame, SayBtn } from "./parts.jsx";
import { isRtl, makeT, pickT } from "./text.js";
import { allMistakes, clearMistakes, dueMistakes, gradeMistake, removeMistake, track } from "./store.js";
import { SCENARIOS } from "./scenarios.js";
import { options } from "./session.js";

export function useV2() { const [, f] = useState(0); useEffect(() => { const on = () => f((n) => n + 1); window.addEventListener("suri-v2", on); return () => window.removeEventListener("suri-v2", on); }, []); }

function Review({ lang, onClose }) {
  const t = makeT(lang); useNavLayer(true, onClose, { depth: 6 });
  const items = useMemo(() => {
    const pool = SCENARIOS.flatMap((s) => [...s.vocab.map(([de, x]) => ({ de, t: pickT(x, lang) })), ...s.turns.map((x) => ({ de: x.easy, t: pickT(x.rt, lang) }))]);
    return dueMistakes().filter((m) => m.t).slice(0, 12).map((m) => ({ ...m, options: options(m, pool.filter((p) => (p.t.length > 22) === (m.t.length > 22))) }));
  }, [lang]);
  const [i, setI] = useState(0); const [picked, setPicked] = useState(null); const m = items[i];
  const next = () => { if (i + 1 >= items.length) { track("review_completed"); onClose(); return; } setPicked(null); setI(i + 1); };
  if (!m) return null;
  return (
    <Frame t={t} dir={isRtl(lang) ? "rtl" : "ltr"} value={i} total={items.length} title={t("mistakes")} onClose={onClose} foot={picked != null ? <button type="button" className="v2-btn" onClick={next}>{i + 1 >= items.length ? t("finish") : t("next")}</button> : null}>
      <h3 className="v2-q">{t("meaning")}</h3>
      <div className="v2-prompt"><p className="v2-big"><De>{m.de}</De></p><SayBtn text={m.de} t={t} big /></div>
      <Choice options={m.options} answer={m.t} picked={picked} onPick={(o) => { setPicked(o); gradeMistake(m.de, o === m.t); }} />
      {picked != null && m.why && <div className="v2-fb"><p>{m.why}</p></div>}
    </Frame>
  );
}

export default function Mistakes({ lang }) {
  useV2(); const t = makeT(lang); const [run, setRun] = useState(false); const [sure, setSure] = useState(false);
  const all = allMistakes(), due = dueMistakes().filter((m) => m.t);
  return (
    <div className="v2-page" dir={isRtl(lang) ? "rtl" : "ltr"}>
      <h1 className="v2-h1">{t("mistakes")}</h1>
      <p className="v2-sub">{all.length ? t("mWhen") : t("mEmpty")}</p>
      {due.length > 0 && <button type="button" className="v2-btn" onClick={() => setRun(true)}>{t("mStart")} · {Math.min(due.length, 12)}</button>}
      <ul className="v2-mist">{all.map((m) => (
        <li key={m.de}><SayBtn text={m.de} t={t} /><div>{m.wrong && <s><De>{m.wrong}</De></s>}<b><De>{m.de}</De></b><span>{m.t}</span>{m.why && <small>{m.why}</small>}</div>
          <button type="button" className="v2-x" onClick={() => removeMistake(m.de)} aria-label={`${t("del")}: ${m.de}`}><Trash2 size={17} /></button></li>
      ))}</ul>
      {all.length > 0 && <button type="button" className="v2-btn ghost" onClick={() => { if (sure) { clearMistakes(); setSure(false); } else setSure(true); }}>{sure ? t("mSure") : t("mClear")}</button>}
      {run && <Review lang={lang} onClose={() => setRun(false)} />}
    </div>
  );
}
