import { useEffect, useState } from "react";
import { Briefcase, Check, FileText, GraduationCap, House, MessageCircle, Sun } from "lucide-react";
import { LegalLinks } from "../legal.jsx";
import { backendReady } from "../lib/supabase.js";
import { makeT } from "./text.js";
import { track } from "./store.js";

// Only languages whose lessons are really translated in this version
const LANG = [["tr", "Türkçe", 0], ["ku:kurmanji", "Kurmancî", 7], ["ku:sorani", "کوردی (سۆرانی)", 6], ["ku:badini", "کوردی (بادینی)", 6], ["ar", "العربية", 4], ["en", "English", 1], ["uk", "Українська", 3], ["fa", "فارسی", 5], ["es", "Español", 2]];
const LV = [["A1", "0", "lv0"], ["A1", "A1", "lvA1"], ["A2", "A2", "lvA2"], ["B1", "B1", "lvB1"], ["B2", "B2+", "lvB2"]];
const GOAL = [["daily", "gDaily", Sun], ["speak", "gSpeak", MessageCircle], ["docs", "gDocs", FileText], ["job", "gJob", Briefcase], ["exam", "gExam", GraduationCap], ["life", "gLife", House]];
const guess = () => { const n = (navigator.languages || [navigator.language || ""]).map((x) => x.toLowerCase()); for (const x of n) { if (x.startsWith("ckb")) return "ku:sorani"; if (x.startsWith("ku") || x.startsWith("kmr")) return "ku:kurmanji"; const h = LANG.find((l) => x.startsWith(l[0])); if (h) return h[0]; } return null; };

export default function Onboard({ onDone, onLogin }) {
  const [step, setStep] = useState(0); const [lang, setLang] = useState(guess); const [lv, setLv] = useState(null); const [goals, setGoals] = useState([]);
  const idx = (LANG.find((l) => l[0] === lang) || LANG[5])[2]; const t = makeT("en", idx); const rtl = [4, 5, 6].includes(idx);
  useEffect(() => { track("onboarding_started"); }, []);
  const finish = (min) => {
    const [code, dialect] = lang.split(":"); let old = {}; try { old = JSON.parse(localStorage.getItem("ob_data") || "{}"); } catch { /* */ }
    const data = { ...old, lang: code, ...(dialect ? { kuDialect: dialect } : {}), level: LV[lv][0], goals, daily: String(min), auth: "guest" };
    try { localStorage.setItem("ob_data", JSON.stringify(data)); localStorage.setItem("suri_daily_level", LV[lv][0]); localStorage.setItem("ferbun_onboarded", "1"); } catch { /* */ }
    track("onboarding_completed"); onDone(data, min);
  };
  const head = [t("obLang"), t("obLevel"), t("obGoal"), t("obTime")][step];
  return (
    <div className="v2-ob" dir={rtl ? "rtl" : "ltr"} lang={(lang || "en").split(":")[0]}>
      <div className="v2-col">
        <div className="v2-dots4" role="progressbar" aria-valuemin={1} aria-valuemax={4} aria-valuenow={step + 1} aria-label={head}>{[0, 1, 2, 3].map((i) => <i key={i} data-on={i <= step ? "1" : "0"} />)}</div>
        {step === 0 && <div className="v2-hello"><img src="/fuxi-mascot.png" alt="Suri" width="104" height="104" /><p>{t("obHello")}</p></div>}
        <h1 className="v2-h1">{head}</h1>
        {step === 0 && <div className="v2-langs">{LANG.map(([v, n]) => <button key={v} type="button" className="v2-pick" lang={v.split(":")[0]} dir="auto" aria-pressed={lang === v} onClick={() => setLang(v)}>{n}{lang === v && <Check size={18} />}</button>)}</div>}
        {step === 1 && <div className="v2-stack">{LV.map(([, b, k], i) => <button key={k} type="button" className="v2-pick row" aria-pressed={lv === i} onClick={() => { setLv(i); setStep(2); }}><em dir="ltr">{b}</em>{t(k)}</button>)}</div>}
        {step === 2 && <><p className="v2-sub">{t("obGoalSub")}</p><div className="v2-grid2">{GOAL.map(([v, k, I]) => { const on = goals.includes(v); return <button key={v} type="button" className="v2-pick col" aria-pressed={on} onClick={() => setGoals((g) => (on ? g.filter((x) => x !== v) : [...g, v]))}><I size={24} strokeWidth={1.8} />{t(k)}</button>; })}</div></>}
        {step === 3 && <><div className="v2-grid2">{[5, 10, 15, 30].map((m) => <button key={m} type="button" className="v2-pick col time" onClick={() => finish(m)}><b dir="ltr">{m}</b>{t("min")}</button>)}</div><p className="v2-sub center">{t("obNoAcc")}</p></>}
        <div className="v2-ob-foot">
          {(step === 0 || step === 2) && <button type="button" className="v2-btn" disabled={step === 0 ? !lang : !goals.length} onClick={() => setStep(step + 1)}>{t("next")}</button>}
          {step > 0 && <button type="button" className="v2-btn ghost" onClick={() => setStep(step - 1)}>{t("back")}</button>}
          {step === 0 && backendReady && <button type="button" className="v2-btn ghost" onClick={() => onLogin((lang || "en").split(":")[0])}>{t("obHave")}</button>}
          {step === 0 && <LegalLinks lang={(lang || "en").split(":")[0]} />}
        </div>
      </div>
    </div>
  );
}
