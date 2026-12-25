import { BarChart3, BookOpenCheck, Gamepad2, Globe, Heart, Menu, NotebookPen, Radio, ScanText, SlidersHorizontal, UserPlus } from "lucide-react";
import { backendReady } from "../lib/supabase.js";
import { ST } from "../lib/statsText.js";
import { isRtl, makeT } from "./text.js";
import { EVENTS, eventLog, retained } from "./store.js";

// Every existing section stays one tap away from the profile
export default function Hub({ lang, nav, goToTab, onRadio, onMenu, onRestart, onSignUp, signedIn, badini }) {
  const t = makeT(lang);
  const items = [["mistakes", t("mistakes"), NotebookPen], ["stats", (ST[lang] || ST.en).nav, BarChart3], ["favs", nav("nav_favs"), Heart], ["spiel", nav("nav_spiel"), Gamepad2], ["docs", t("docs"), ScanText], ["lid", t("lid"), Globe], ["compare", nav("nav_compare"), SlidersHorizontal]];
  if (badini) items.push(["badini", nav("nav_badini"), BookOpenCheck]);
  const metrics = typeof window !== "undefined" && new URLSearchParams(window.location.search).has("metrics");
  const log = metrics ? eventLog() : null;
  return (
    <div className="v2-page hub" dir={isRtl(lang) ? "rtl" : "ltr"}>
      {!signedIn && <div className="v2-tip col"><b>{t("guest")}</b><p>{backendReady ? t("guestS") : t("obNoAcc")}</p>{backendReady && <button type="button" className="v2-btn" onClick={onSignUp}><UserPlus size={18} />{t("mkAcc")}</button>}</div>}
      <h2 className="v2-h2">{t("hub")}</h2>
      <div className="v2-grid4">{items.map(([k, l, I]) => <button key={k} type="button" className="v2-card c" onClick={() => goToTab(k)}><I size={22} strokeWidth={1.8} /><b>{l}</b></button>)}
        <button type="button" className="v2-card c" onClick={onRadio}><Radio size={22} strokeWidth={1.8} /><b>Radio</b></button></div>
      <div className="v2-stack"><button type="button" className="v2-btn ghost" onClick={onMenu}><Menu size={18} />{t("settings")}</button><button type="button" className="v2-btn ghost" onClick={onRestart}>{t("startOver")}</button></div>
      {metrics && <div className="v2-tip col" dir="ltr"><b>Metrics (nur dieses Gerät)</b><p>D1 {String(retained(1, log))} · D7 {String(retained(7, log))} · D30 {String(retained(30, log))}</p><ul>{EVENTS.map((e) => <li key={e}>{e}: {Object.values(log.days).reduce((a, d) => a + (d[e] || 0), 0)}</li>)}</ul></div>}
    </div>
  );
}
