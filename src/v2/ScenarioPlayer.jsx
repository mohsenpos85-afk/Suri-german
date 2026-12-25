import { useEffect, useMemo, useState } from "react";
import { Bookmark, BookmarkCheck, Lightbulb } from "lucide-react";
import { useNavLayer } from "../lib/nav.js";
import { Choice, De, Frame, SayBtn, SpeakBox } from "./parts.jsx";
import { isRtl, makeT, pickT } from "./text.js";
import { addMistake, finishScenario, lifeState, toggleSaved, track } from "./store.js";
import { options, shuffle } from "./session.js";
import { say } from "./voice.js";

export default function ScenarioPlayer({ sc, lang, level = "A1", onClose, addXp }) {
  const t = makeT(lang); const dir = isRtl(lang) ? "rtl" : "ltr"; const L = (a) => pickT(a, lang);
  const adv = ["B1", "B2", "C1", "C2"].includes(level); const good = adv ? "hard" : "easy";
  const steps = useMemo(() => {
    const words = sc.vocab.map(([de, x]) => ({ de, t: pickT(x, lang) }));
    const lines = sc.turns.map((x) => ({ de: x[good], t: pickT(x.rt, lang) }));
    const quiz = [...shuffle(words).slice(0, 3).map((w) => ({ ...w, options: options(w, words) })), ...shuffle(lines).slice(0, 2).map((w) => ({ ...w, options: options(w, lines), audio: true }))];
    return [{ k: "intro" }, { k: "vocab", words }, ...sc.turns.map((x, i) => ({ k: "turn", x, i, opts: shuffle([x[good], x.wrong]) })), ...lines.slice(0, 3).map((x) => ({ k: "speak", x })), ...quiz.map((q) => ({ k: "quiz", q })), { k: "end" }];
  }, [sc, lang, good]);
  const [i, setI] = useState(0); const [picked, setPicked] = useState(null); const [score, setScore] = useState({ a: 0, b: 0 });
  const [saved, setSaved] = useState(() => !!lifeState().saved[sc.id]);
  const step = steps[i];
  useNavLayer(true, onClose, { depth: 6 });
  useEffect(() => { track("scenario_started"); }, []);
  useEffect(() => { if (step.k === "turn") say(step.x.them); if (step.k === "quiz" && step.q.audio) say(step.q.de); }, [step]);
  const next = () => { setPicked(null); setI((n) => Math.min(n + 1, steps.length - 1)); };
  const count = (ok) => setScore((s) => ({ a: s.a + (ok ? 1 : 0), b: s.b + 1 }));
  const reply = (o) => { const x = step.x; setPicked(o); count(o === x[good]); if (o !== x[good]) addMistake({ de: x[good], wrong: x.wrong, t: L(x.rt), why: L(x.why), src: sc.id }); else say(o); };
  const answer = (o) => { const q = step.q; setPicked(o); count(o === q.t); if (o !== q.t) addMistake({ de: q.de, t: q.t, src: sc.id }); };
  const last = i === steps.length - 2;
  const goNext = () => { if (last) { finishScenario(sc.id, score.a, score.b); track("scenario_completed"); addXp?.(20); } next(); };
  const save = () => { toggleSaved(sc.id); setSaved((v) => !v); };
  const label = { intro: "sIntro", vocab: "sVocab", turn: "sDialog", speak: "sSpeak", quiz: "sTest", end: "sesDone" }[step.k];
  const foot = step.k === "end" ? <button type="button" className="v2-btn" onClick={onClose}>{t("finish")}</button>
    : (step.k === "turn" || step.k === "quiz") && picked == null ? null
    : step.k === "speak" ? null : <button type="button" className="v2-btn" onClick={goNext}>{step.k === "intro" ? t("start") : t("next")}</button>;

  return (
    <Frame t={t} dir={dir} value={i} total={steps.length - 1} title={L(sc.title)} onClose={onClose} foot={foot}>
      {step.k !== "end" && <div className="v2-step">{t(label)}</div>}
      {step.k === "intro" && <>
        <h2 className="v2-h1">{L(sc.title)}</h2><p className="v2-sub"><De>{sc.de}</De></p>
        <p className="v2-lead">{L(sc.intro)}</p>
        <div className="v2-tip"><Lightbulb size={18} /><div><b>{t("tip")}</b><p>{L(sc.tip)}</p></div></div>
        <button type="button" className="v2-btn ghost" onClick={save} aria-pressed={saved}>{saved ? <BookmarkCheck size={18} /> : <Bookmark size={18} />}{t("cSaved")}</button>
        <p className="v2-fine">{t("notAdvice")}</p>
      </>}
      {step.k === "vocab" && <ul className="v2-words">{step.words.map((w) => <li key={w.de}><SayBtn text={w.de} t={t} /><b><De>{w.de}</De></b><span>{w.t}</span></li>)}</ul>}
      {step.k === "turn" && <>
        <div className="v2-chat">
          {sc.turns.slice(0, step.i).map((x) => <div key={x.them} className="v2-past"><p><De>{x.them}</De></p><p className="me"><De>{x[good]}</De></p></div>)}
          <div className="v2-them"><div className="v2-row"><SayBtn text={step.x.them} t={t} /><SayBtn text={step.x.them} t={t} slow /></div><p className="v2-big"><De>{step.x.them}</De></p><p className="v2-tr">{L(step.x.t)}</p></div>
        </div>
        <h3 className="v2-q">{t("pick")}</h3>
        <Choice options={step.opts} answer={step.x[good]} picked={picked} onPick={reply} german />
        {picked != null && <div className="v2-fb" data-ok={picked === step.x[good] ? "1" : "0"} role="status">
          <b>{picked === step.x[good] ? t("right") : t("notYet")}</b>
          <p>{L(step.x.rt)}</p>{picked !== step.x[good] && <p>{L(step.x.why)}</p>}
        </div>}
      </>}
      {step.k === "speak" && <SpeakBox key={i} de={step.x.de} tr={step.x.t} t={t} onRate={(ok) => { if (!ok) addMistake({ de: step.x.de, t: step.x.t, src: sc.id }); goNext(); }} />}
      {step.k === "quiz" && <>
        <h3 className="v2-q">{step.q.audio ? t("hear") : t("meaning")}</h3>
        <div className="v2-prompt">{(!step.q.audio || picked != null) && <p className="v2-big"><De>{step.q.de}</De></p>}<div className="v2-row center"><SayBtn text={step.q.de} t={t} big /><SayBtn text={step.q.de} t={t} slow big /></div></div>
        <Choice options={step.q.options} answer={step.q.t} picked={picked} onPick={answer} />
      </>}
      {step.k === "end" && <div className="v2-end">
        <img src="/fuxi-mascot.png" alt="" width="120" height="120" />
        <p className="v2-lead">{t("canDo")}</p><h2 className="v2-h1">{L(sc.title)}</h2>
        <p className="v2-sub">{t("scoreL", score)}</p>
        <ul className="v2-lines">{sc.turns.map((x) => <li key={x.them}><SayBtn text={x[good]} t={t} /><div><De>{x[good]}</De><small>{L(x.rt)}</small></div></li>)}</ul>
      </div>}
    </Frame>
  );
}
