import { useEffect, useMemo, useState } from "react";
import { useNavLayer } from "../lib/nav.js";
import { Choice, De, Frame, SayBtn, SpeakBox } from "./parts.jsx";
import { isRtl, makeT, pickT } from "./text.js";
import { addMistake, finishSession, gradeMistake, track } from "./store.js";
import { buildSession } from "./session.js";
import { say } from "./voice.js";

export default function SessionRun({ minutes, lang, level, goals, onClose, onScenario, addXp }) {
  const t = makeT(lang); const dir = isRtl(lang) ? "rtl" : "ltr";
  const plan = useMemo(() => buildSession(minutes, { lang, level, goals }), [minutes, lang, level, goals]);
  const steps = useMemo(() => [...plan.words.map((x) => ({ k: "word", x })), ...plan.listening.map((x) => ({ k: "listen", x })), ...plan.speaking.map((x) => ({ k: "speak", x })), ...plan.review.map((x) => ({ k: "rev", x })), { k: "end" }], [plan]);
  const [i, setI] = useState(0); const [picked, setPicked] = useState(null); const [open, setOpen] = useState(false); const [score, setScore] = useState({ a: 0, b: 0 });
  const step = steps[i];
  useNavLayer(true, onClose, { depth: 6 });
  useEffect(() => { track("session_started"); }, []);
  useEffect(() => { if (step.k === "listen" || step.k === "word") say(step.x.de); }, [step]);
  const next = () => { if (i === steps.length - 2) { finishSession(minutes); track("session_completed"); addXp?.(minutes * 2); } setPicked(null); setOpen(false); setI((n) => n + 1); };
  const answer = (o) => {
    const ok = o === step.x.t; setPicked(o); setScore((s) => ({ a: s.a + (ok ? 1 : 0), b: s.b + 1 }));
    if (step.x.mistake) gradeMistake(step.x.de, ok); else if (!ok) addMistake({ de: step.x.de, t: step.x.t, src: "session" });
  };
  const label = { word: "sVocab", listen: "listen", speak: "sSpeak", rev: "sesRev" }[step.k];
  const foot = step.k === "end" ? <><button type="button" className="v2-btn" onClick={() => onScenario(plan.scenario)}>{pickT(plan.scenario.title, lang)}</button><button type="button" className="v2-btn ghost" onClick={onClose}>{t("finish")}</button></>
    : step.k === "word" ? (open ? <div className="v2-row two"><button type="button" className="v2-btn ghost" onClick={() => { addMistake({ de: step.x.de, t: step.x.t, src: "session" }); next(); }}>{t("learnIt")}</button><button type="button" className="v2-btn" onClick={next}>{t("got")}</button></div> : <button type="button" className="v2-btn" onClick={() => setOpen(true)}>{t("meaning")}</button>)
    : (step.k === "listen" || step.k === "rev") && picked != null ? <button type="button" className="v2-btn" onClick={next}>{t("next")}</button> : null;
  return (
    <Frame t={t} dir={dir} value={i} total={steps.length - 1} title={t("have", { n: minutes })} onClose={onClose} foot={foot}>
      {step.k !== "end" && <div className="v2-step">{t(label)}</div>}
      {step.k === "word" && <div className="v2-prompt tall"><p className="v2-huge"><De>{step.x.de}</De></p><div className="v2-row center"><SayBtn text={step.x.de} t={t} big /><SayBtn text={step.x.de} t={t} slow big /></div><p className="v2-lead" aria-live="polite">{open ? step.x.t : "\u00a0"}</p></div>}
      {(step.k === "listen" || step.k === "rev") && <>
        <h3 className="v2-q">{step.k === "listen" ? t("hear") : t("meaning")}</h3>
        <div className="v2-prompt">{(step.k === "rev" || picked != null) && <p className="v2-big"><De>{step.x.de}</De></p>}<div className="v2-row center"><SayBtn text={step.x.de} t={t} big /><SayBtn text={step.x.de} t={t} slow big /></div></div>
        <Choice options={step.x.options} answer={step.x.t} picked={picked} onPick={answer} />
      </>}
      {step.k === "speak" && <SpeakBox key={i} de={step.x.de} tr={step.x.t} t={t} onRate={(ok) => { if (!ok) addMistake({ de: step.x.de, t: step.x.t, src: "session" }); next(); }} />}
      {step.k === "end" && <div className="v2-end">
        <img src="/fuxi-mascot.png" alt="" width="120" height="120" /><h2 className="v2-h1">{t("sesDone")}</h2><p className="v2-sub">{t("scoreL", score)}</p>
        {plan.speaking[0] && <div className="v2-tip col"><b>{t("sesUse")}</b><div className="v2-row"><SayBtn text={plan.speaking[0].de} t={t} /><p className="v2-big"><De>{plan.speaking[0].de}</De></p></div><p>{plan.speaking[0].t}</p></div>}
      </div>}
    </Frame>
  );
}
