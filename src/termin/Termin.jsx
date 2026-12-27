// Home card "Termin". Inside: two parts, "Hast du einen Termin?" (at the desk) and "Termin vereinbaren" (booking one),
// each with the 15 most used sentences and practice conversations for 8 places.
import { useEffect, useRef, useState } from "react";
import { Banknote, Briefcase, Building2, CalendarCheck2, CalendarDays, CalendarPlus, Check, ChevronRight, House, Landmark, School, Smile, Stethoscope, Volume2 } from "lucide-react";
import { useNavLayer } from "../lib/nav.js";
import { kuDialect } from "../data/kuDialects.js";
import { LANGS, PLACES, UI } from "./data.js";
import { SENTENCES, TIERS } from "./sentences.js";
import "./termin.css";

const IC = { stethoscope: Stethoscope, smile: Smile, landmark: Landmark, building: Building2, briefcase: Briefcase, banknote: Banknote, school: School, house: House };
const MODES = [{ id: "have", de: "Hast du einen Termin?", tx: UI.ask, sub: UI.haveS, Icon: CalendarCheck2 }, { id: "make", de: "Termin vereinbaren", tx: UI.book, sub: UI.makeS, Icon: CalendarPlus }];
const coin = () => Math.random() < 0.5;
const HELP = ["Können Sie das bitte wiederholen?", "Bitte sprechen Sie langsam."];
const KEY = "suri_termin";
const colOf = (lang) => { if (lang === "ku" && kuDialect() === "kurmanji") return 7; const i = LANGS.indexOf(lang); return i < 0 ? 1 : i; };
const dirOf = (c) => (c >= 4 && c <= 6 ? "rtl" : "ltr");
const readDone = () => { try { return JSON.parse(localStorage.getItem(KEY) || "{}") || {}; } catch { return {}; } };
const userLevel = () => { try { return localStorage.getItem("suri_daily_level") || JSON.parse(localStorage.getItem("ob_data") || "{}").level || "A1"; } catch { return "A1"; } };
const De = ({ children, className = "" }) => <span lang="de" dir="ltr" className={"tm-de " + className}>{children}</span>;

export function TerminHome({ lang, onOpen }) {
  const c = colOf(lang);
  return (
    <button type="button" className="tm-home" dir={dirOf(c)} onClick={onOpen}>
      <span className="tm-home-ic"><CalendarDays size={28} aria-hidden="true" /></span>
      <span className="tm-mid"><De className="tm-home-t">Termin</De><small>{UI.homeS[c]}</small></span>
      <ChevronRight size={22} className="tm-flip" aria-hidden="true" />
    </button>
  );
}

function Say({ text, speak, label }) { return <button type="button" className="tm-say" onClick={() => speak(text)} aria-label={`${label}: ${text}`}><Volume2 size={19} /></button>; }

export default function Termin({ lang, onClose, speak, addXp }) {
  const c = colOf(lang); const t = (k) => UI[k][c]; const box = useRef(null);
  const [mode, setMode] = useState(null); const [tab, setTab] = useState("s"); const [pid, setPid] = useState(null); const [step, setStep] = useState(-1); const [picked, setPicked] = useState(null);
  const [done, setDone] = useState(readDone);
  const good = /^[BC]/.test(userLevel()) ? "hard" : "easy";
  const place = mode ? PLACES.find((p) => p.id === pid) : null; const turns = place ? place[mode] : [];
  const turn = turns[step]; const over = !!place && step >= turns.length;
  const [flip, setFlip] = useState(false); const opts = !turn ? [] : flip ? [turn.wrong, turn[good]] : [turn[good], turn.wrong];
  const M = MODES.find((m) => m.id === mode);

  useNavLayer(true, onClose, { depth: 3 });
  useNavLayer(!!mode, () => setMode(null), { depth: 4 });
  useNavLayer(!!pid, () => { setPid(null); setStep(-1); setPicked(null); }, { depth: 5 });
  useNavLayer(!!pid && step >= 0, () => { setStep(-1); setPicked(null); }, { depth: 6 });
  useEffect(() => { box.current?.scrollTo(0, 0); box.current?.focus({ preventScroll: true }); }, [mode, tab, pid, step]);
  useEffect(() => () => { try { window.speechSynthesis?.cancel(); } catch { /* no speech */ } }, []);

  const go = (n) => {
    setPicked(null); setStep(n); setFlip(coin());
    if (turns[n]) { speak(turns[n].them); return; }
    const k = `${mode}-${pid}`; if (!done[k]) { const d = { ...done, [k]: 1 }; setDone(d); try { localStorage.setItem(KEY, JSON.stringify(d)); } catch { /* storage full */ } addXp?.(10); }
  };
  const pick = (o) => { setPicked(o); if (o === turn[good]) speak(o); };
  const ok = picked === turn?.[good];

  return (
    <div ref={box} tabIndex={-1} role="dialog" aria-modal="true" aria-label="Termin" className="tm-full" dir={dirOf(c)}>
      <div className="tm-wrap">
        {!mode && <>
          <h1><De>Termin</De></h1><p className="tm-sub">{t("homeS")}</p>
          <div className="tm-parts">{MODES.map(({ id, de, tx, sub, Icon }) => (
            <button key={id} type="button" className="tm-part" onClick={() => { setTab("s"); setMode(id); }}><Icon size={30} aria-hidden="true" /><De>{de}</De><b>{tx[c]}</b><small>{sub[c]}</small></button>))}</div>
        </>}

        {mode && !place && <>
          <h1><De>{M.de}</De></h1><p className="tm-sub">{M.tx[c]}</p>
          <div className="tm-seg" role="group" aria-label={M.de}>{[["s", "tabS"], ["p", "tabP"]].map(([k, l]) => <button key={k} type="button" aria-pressed={tab === k} onClick={() => setTab(k)}>{t(l)}</button>)}</div>
        </>}

        {mode && !place && tab === "s" && <>
          <h2>{t("sents")}</h2>
          {TIERS.map((name, k) => <section key={k} className="tm-tier"><h3>{name[c]}</h3>
            <ol className="tm-lines" start={k * 5 + 1}>{SENTENCES[mode].slice(k * 5, k * 5 + 5).map(([de, x], i) => <li key={de}><Say text={de} speak={speak} label={t("listen")} /><span><De className="b">{de}</De><small>{x[c]}</small></span><i className="tm-n" aria-hidden="true">{k * 5 + i + 1}</i></li>)}</ol>
          </section>)}
        </>}

        {mode && !place && tab === "p" && <>
          <h2>{t("where")}</h2>
          <ul className="tm-list">{PLACES.map((p) => { const I = IC[p.icon]; return (
            <li key={p.id}><button type="button" className="tm-row" onClick={() => setPid(p.id)}>
              <span className="tm-ic"><I size={22} aria-hidden="true" /></span><span className="tm-mid"><b>{p.name[c]}</b><De>{p.de}</De></span>
              {done[`${mode}-${p.id}`] ? <Check size={20} className="tm-check" aria-hidden="true" /> : <ChevronRight size={20} className="tm-flip" aria-hidden="true" />}
            </button></li>); })}</ul>
          <p className="tm-note">{t("note")}</p>
        </>}

        {place && step < 0 && <>
          <p className="tm-sub"><De>{M.de}</De></p>
          <h1>{place.name[c]}</h1><p className="tm-sub"><De>{place.de}</De></p>
          <button type="button" className="tm-btn" onClick={() => go(0)}>{t("start")}</button>
          <h2>{t("words")}</h2>
          <ul className="tm-lines">{place.vocab.map(([de, x]) => <li key={de}><Say text={de} speak={speak} label={t("listen")} /><span><De className="b">{de}</De><small>{x[c]}</small></span></li>)}</ul>
        </>}

        {turn && <>
          <p className="tm-sub">{place.name[c]} · <bdi>{step + 1}/{turns.length}</bdi></p>
          <div className="tm-bar" aria-hidden="true"><i style={{ width: `${((step + 1) / turns.length) * 100}%` }} /></div>
          <div className="tm-them"><Say text={turn.them} speak={speak} label={t("listen")} /><span><De className="b">{turn.them}</De><small>{turn.t[c]}</small></span></div>
          <h2>{t("pick")}</h2>
          <div className="tm-opts">{opts.map((o) => <button key={o} type="button" className="tm-opt" disabled={picked != null} data-s={picked == null ? undefined : o === turn[good] ? "ok" : o === picked ? "no" : "off"} onClick={() => pick(o)}><De>{o}</De></button>)}</div>
          <div aria-live="polite">{picked != null && <div className="tm-fb">
            <b>{ok ? t("right") : t("no")}</b>
            {!ok && <p>{turn.why[c]}</p>}
            <div className="tm-line"><Say text={turn[good]} speak={speak} label={t("listen")} /><span><De className="b">{turn[good]}</De><small>{turn.rt[c]}</small></span></div>
          </div>}</div>
          {picked != null && <button type="button" className="tm-btn" onClick={() => go(step + 1)}>{t("next")}</button>}
        </>}

        {over && <>
          <h1>{t("done")}</h1><p className="tm-sub">{t("doneS")}</p>
          <ul className="tm-lines">{turns.map((x) => <li key={x.them}><Say text={x[good]} speak={speak} label={t("listen")} /><span><De className="b">{x[good]}</De><small>{x.rt[c]}</small></span></li>)}</ul>
          <h2>{t("help")}</h2>
          <ul className="tm-lines">{HELP.map((h) => <li key={h}><Say text={h} speak={speak} label={t("listen")} /><span><De className="b">{h}</De></span></li>)}</ul>
          <button type="button" className="tm-btn" onClick={() => { setPid(null); setStep(-1); }}>{t("close")}</button>
          <button type="button" className="tm-btn ghost" onClick={() => go(0)}>{t("again")}</button>
        </>}
      </div>
    </div>
  );
}
