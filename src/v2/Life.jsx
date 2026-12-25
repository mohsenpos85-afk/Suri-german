import { useState } from "react";
import { Bookmark, BookmarkCheck, Briefcase, CheckCircle2, Handshake, House, Landmark, ScanText, ScrollText, Stethoscope } from "lucide-react";
import { SCENARIOS } from "./scenarios.js";
import { De } from "./parts.jsx";
import { isRtl, makeT, pickT } from "./text.js";
import { lifeState, toggleSaved } from "./store.js";
import { useV2 } from "./Mistakes.jsx";

const IC = { stethoscope: Stethoscope, briefcase: Briefcase, landmark: Landmark, house: House, handshake: Handshake };
export function ScIcon({ name, size = 22 }) { const I = IC[name] || Landmark; return <I size={size} strokeWidth={1.9} />; }

export default function Life({ lang, onOpen, goToTab }) {
  useV2(); const t = makeT(lang); const [cat, setCat] = useState("all"); const st = lifeState();
  const cats = ["all", ...new Set(SCENARIOS.map((s) => s.cat)), "saved"];
  const list = SCENARIOS.filter((s) => cat === "all" || (cat === "saved" ? st.saved[s.id] : s.cat === cat));
  return (
    <div className="v2-page" dir={isRtl(lang) ? "rtl" : "ltr"}>
      <h1 className="v2-h1">{t("lifeT")}</h1><p className="v2-sub">{t("lifeS")}</p>
      <div className="v2-chips">{cats.map((c) => <button key={c} type="button" className="v2-chip" aria-pressed={cat === c} onClick={() => setCat(c)}>{c === "all" ? t("cAll") : c === "saved" ? t("cSaved") : t("c_" + c)}</button>)}</div>
      <ul className="v2-list">{list.map((s) => { const d = st.done[s.id]; return (
        <li key={s.id}>
          <button type="button" className="v2-sc" onClick={() => onOpen(s)}>
            <span className="v2-ic"><ScIcon name={s.icon} /></span>
            <span className="v2-sc-m"><b>{pickT(s.title, lang)}</b><De>{s.de}</De><small>{t("c_" + s.cat)} · {s.min} {t("min")}{d ? ` · ${d.best}/${d.total}` : ""}</small></span>
            {d && <CheckCircle2 size={20} className="v2-okic" />}
          </button>
          <button type="button" className="v2-x" onClick={() => toggleSaved(s.id)} aria-pressed={!!st.saved[s.id]} aria-label={`${t("cSaved")}: ${pickT(s.title, lang)}`}>{st.saved[s.id] ? <BookmarkCheck size={19} /> : <Bookmark size={19} />}</button>
        </li>); })}</ul>
      {!list.length && <p className="v2-sub">{t("noSaved")}</p>}
      <h2 className="v2-h2">{t("moreHelp")}</h2>
      <div className="v2-grid2">
        <button type="button" className="v2-card" onClick={() => goToTab("docs")}><ScanText size={22} /><b>{t("docs")}</b><small>{t("letterSub")}</small></button>
        <button type="button" className="v2-card" onClick={() => goToTab("lid")}><ScrollText size={22} /><b>{t("lid")}</b><small><De>Leben in Deutschland</De></small></button>
      </div>
    </div>
  );
}
