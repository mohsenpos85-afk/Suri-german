import { useState } from "react";
import { CheckCircle2, ChevronRight, Menu, NotebookPen, Play, ScanText } from "lucide-react";
import { DURATIONS, nextScenario } from "./session.js";
import { ScIcon } from "./Life.jsx";
import { De } from "./parts.jsx";
import { isRtl, makeT, pickT } from "./text.js";
import { dueMistakes, sessionDoneToday } from "./store.js";
import { useV2 } from "./Mistakes.jsx";

const ob = () => { try { return JSON.parse(localStorage.getItem("ob_data") || "{}"); } catch { return {}; } };
export default function HomeTop({ lang, onSession, onScenario, goToTab, onMenu }) {
  useV2(); const t = makeT(lang); const d = ob(); const [n, setN] = useState(() => (DURATIONS.includes(Number(d.daily)) ? Number(d.daily) : 10));
  const sc = nextScenario(d.goals || []); const due = dueMistakes().length; const done = sessionDoneToday(); const name = (d.name || "").split(" ")[0];
  return (
    <div className="v2-home" dir={isRtl(lang) ? "rtl" : "ltr"}>
      <header className="v2-top"><button type="button" className="v2-x v2-menu" onClick={onMenu} aria-label={t("settings")}><Menu size={21} /></button><div><b className="v2-mark" dir="ltr">SURI</b><span>{t("hi")}{name ? `, ${name}` : ""}</span></div></header>
      <section className="v2-hero">
        <h1>{t("have", { n })}</h1><p>{t("haveSub")}</p>
        <div className="v2-chips" role="group" aria-label={t("obTime")}>{DURATIONS.map((x) => <button key={x} type="button" className="v2-chip" aria-pressed={x === n} onClick={() => setN(x)}>{x} {t("min")}</button>)}</div>
        <button type="button" className="v2-btn lime" onClick={() => onSession(n)}><Play size={19} />{t("start")}</button>
        {done && <p className="v2-done"><CheckCircle2 size={16} />{t("doneToday")}</p>}
      </section>
      <button type="button" className="v2-sc hl" onClick={() => onScenario(sc)}>
        <span className="v2-ic"><ScIcon name={sc.icon} /></span><span className="v2-sc-m"><small>{t("todayLife")}</small><b>{pickT(sc.title, lang)}</b><De>{sc.de}</De></span><ChevronRight size={20} className="v2-flip" />
      </button>
      <div className="v2-grid2">
        <button type="button" className="v2-card" onClick={() => goToTab("docs")}><ScanText size={22} /><b>{t("letter")}</b><small>{t("letterSub")}</small></button>
        <button type="button" className="v2-card" onClick={() => goToTab("mistakes")}><NotebookPen size={22} /><b>{t("mistakes")}</b><small>{due ? t("mistakesN", { n: due }) : t("mistakes0")}</small></button>
      </div>
    </div>
  );
}
