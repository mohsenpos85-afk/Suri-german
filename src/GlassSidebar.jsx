import { LegalLinks } from "./legal.jsx";
import { makeT } from "./v2/text.js";
import { ST } from "./lib/statsText.js";
import { isLevelOpen } from "./lib/plan.js";
import { useState, useRef, useEffect, useMemo } from "react";
import {
  Home as HomeIcon, Landmark, NotebookPen, Library, Heart, Globe, Gamepad2, MessageCircle, User, SlidersHorizontal,
  ScanText, BarChart3, Lock, LogOut, Search, ChevronLeft, ChevronRight, ChevronDown, Moon, Sun, Flame, Layers, X,
} from "lucide-react";
import "./glass.css";

const GS_T = {
  tr: { search: "Ara", main: "ANA MENÜ", more: "DAHA FAZLA", night: "Gece modu", docs: "Belge Asistanı", expand: "Genişlet", collapse: "Daralt", none: "Sonuç yok", day: "gün" },
  en: { search: "Search", main: "MAIN", more: "MORE", night: "Night mode", docs: "Document Assistant", expand: "Expand", collapse: "Collapse", none: "No results", day: "days" },
  ar: { search: "بحث", main: "القائمة", more: "المزيد", night: "الوضع الليلي", docs: "مساعد المستندات", expand: "توسيع", collapse: "طي", none: "لا نتائج", day: "يوم" },
  fa: { search: "جستجو", main: "منوی اصلی", more: "بیشتر", night: "حالت شب", docs: "دستیار اسناد", expand: "باز کردن", collapse: "بستن", none: "نتیجه‌ای نیست", day: "روز" },
  ku: { search: "گەڕان", main: "لیستی سەرەکی", more: "زیاتر", night: "دۆخی شەو", docs: "یاریدەدەری بەڵگەنامە", expand: "کردنەوە", collapse: "داخستن", none: "ئەنجام نییە", day: "ڕۆژ" },
  es: { search: "Buscar", main: "MENÚ", more: "MÁS", night: "Modo noche", docs: "Asistente de documentos", expand: "Expandir", collapse: "Contraer", none: "Sin resultados", day: "días" },
  uk: { search: "Пошук", main: "МЕНЮ", more: "ЩЕ", night: "Нічний режим", docs: "Помічник документів", expand: "Розгорнути", collapse: "Згорнути", none: "Немає результатів", day: "дн." },
};
const LEVEL_IDS = ["A1", "A2", "B1", "B2", "C1", "C2"];

// Day/night switch: raised knob slides along a recessed track; the sun dissolves into pixels and becomes the moon
const PX = Array.from({ length: 36 }, (_, i) => { const r = ((i * 7919) % 97) / 97; const q = ((i * 104729) % 89) / 89; return { d: Math.round(r * 380), x: Math.round((q - .5) * 26), y: Math.round((r - .6) * 22) }; });
function DayNightSwitch({ night }) {
  const first = useRef(true);
  const [from, setFrom] = useState(night ? "day" : "night");
  const [tick, setTick] = useState(0);
  useEffect(() => { if (first.current) { first.current = false; return; } setFrom(night ? "day" : "night"); setTick(t => t + 1); }, [night]);
  return (
    <span className="gs-sw" data-on={night ? "1" : "0"} aria-hidden="true">
      <span className="gs-sw-knob">
        <svg className="gs-sw-sun" viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="square"><rect x="8" y="8" width="8" height="8" fill="currentColor" stroke="none" /><path d="M12 2v3M12 19v3M2 12h3M19 12h3M4.9 4.9l2.1 2.1M17 17l2.1 2.1M4.9 19.1L7 17M17 7l2.1-2.1" /></svg>
        <svg className="gs-sw-moon" viewBox="0 0 24 24" width="20" height="20" fill="currentColor"><path d="M20 14.5A8.5 8.5 0 1 1 9.5 4a6.8 6.8 0 0 0 10.5 10.5z" /></svg>
        {tick > 0 && <span className="gs-sw-px" key={tick} data-from={from}>{PX.map((c, i) => <b key={i} style={{ "--d": c.d + "ms", "--x": c.x + "px", "--y": c.y + "px" }} />)}</span>}
      </span>
    </span>
  );
}

// Glass sidebar for desktop (≥1024px): collapsible rail, tooltips, badges, sub-menu,
// quick search, night-mode switch and a user card.
export default function GlassSidebar({
  tab, goToTab, setOpenLesson, setLessonsLevel, lang = "tr", t, favsCount = 0, streakCount = 0,
  onLogout, min: minProp, setMin, night, setNight, drawer = false, onClose, rtl = false,
}) {
  const hidden = drawer ? false : !!minProp; // desktop: the whole panel slides out of view
  const min = false;
  const g = GS_T[lang] || GS_T.en;
  const [q, setQ] = useState("");
  const [lvOpen, setLvOpen] = useState(false);
  const searchRef = useRef(null);

  const userName = useMemo(() => {
    try { return JSON.parse(localStorage.getItem("ob_data") || "{}").name || "Suri"; } catch { return "Suri"; }
  }, []);

  // ⌘K / Ctrl+K opens the sidebar and focuses the search field
  useEffect(() => {
    if (drawer) return undefined;
    const on = (e) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault(); setMin(false);
        setTimeout(() => searchRef.current && searchRef.current.focus(), 60);
      }
    };
    window.addEventListener("keydown", on);
    return () => window.removeEventListener("keydown", on);
  }, [setMin, drawer]);

  const done = () => { if (drawer && onClose) onClose(); };
  const go = (k) => { goToTab(k); setOpenLesson(null); done(); };
  const v = makeT(lang);
  const main = [
    { k: "home", label: t("nav_home"), Icon: HomeIcon },
    { k: "levels", label: t("nav_levels"), Icon: Library, sub: true },
    { k: "talk", label: v("nSpeak"), Icon: MessageCircle },
    { k: "life", label: v("lifeT"), Icon: Landmark },
    { k: "favs", label: t("nav_favs"), Icon: Heart, badge: favsCount || null },
    { k: "spiel", label: t("nav_spiel"), Icon: Gamepad2 },
  ];
  const more = [
    { k: "stats", label: ST[lang] ? ST[lang].nav : ST.en.nav, Icon: BarChart3 },
    { k: "mistakes", label: v("mistakes"), Icon: NotebookPen },
    { k: "compare", label: t("nav_compare"), Icon: SlidersHorizontal },
    { k: "lid", label: t("nav_lid"), Icon: Globe },
    { k: "docs", label: g.docs, Icon: ScanText },
    { k: "profile", label: t("nav_profile"), Icon: User },
  ];
  const needle = q.trim().toLowerCase();
  const match = (it) => !needle || it.label.toLowerCase().includes(needle);
  const fMain = (drawer ? main.filter((x) => x.k === "favs" || x.k === "spiel") : main).filter(match), fMore = more.filter(match); // phone drawer: the main items already live in the bottom bar
  const isActive = (k) => tab === k || (k === "levels" && tab === "lessons");

  const renderItem = (it) => (
    <div key={it.k}>
      <div className="gs-row">
        <button type="button" className="gs-item" data-tip={it.badge ? `${it.label} · ${it.badge}` : it.label}
          aria-current={isActive(it.k) ? "page" : undefined}
          onClick={() => {
            if (it.sub && drawer) { setLvOpen((o) => !o); return; } // phone: just open the level list
            if (it.sub && !min) setLvOpen(true);
            go(it.k);
          }}>
          <it.Icon size={19} strokeWidth={1.9} />
          <span className="gs-label">{it.label}</span>
          {it.badge ? <span className="gs-badge">{it.badge}</span> : null}
          {!it.badge && it.k === "home" && isActive("home") ? <span className="gs-dot" /> : null}
        </button>
        {it.sub ? (
          <button type="button" className="gs-caret" aria-label={it.label} aria-expanded={lvOpen} onClick={() => setLvOpen((o) => !o)}>
            <ChevronDown size={15} style={{ transform: lvOpen ? "rotate(180deg)" : "none", transition: "transform .25s" }} />
          </button>
        ) : null}
      </div>
      {it.sub && lvOpen && !min ? (
        <div className="gs-sub">
          {LEVEL_IDS.map((id, i) => (
            <button key={id} type="button" className="gs-subitem"
              onClick={() => { setLessonsLevel(id); setOpenLesson(null); goToTab("lessons"); done(); }}>
              <i className={`gs-lv gs-lv${i}`} />{id}{!isLevelOpen(id) && <Lock size={11} style={{ marginInlineStart: "auto", opacity: .7 }} />}
            </button>
          ))}
        </div>
      ) : null}
    </div>
  );

  return (
    <>
    <aside className={`gs ${drawer ? "gs-drawer" : "gs-desk"}`} dir={rtl ? "rtl" : "ltr"} data-min="0" data-hide={hidden ? "1" : "0"} inert={hidden ? true : undefined} aria-hidden={hidden ? "true" : undefined} aria-label="Navigation">
      <div className="gs-head">
        <img src="/fuxi-mascot.png" alt="SURI" className="gs-logo" />
        <div className="gs-brand"><b>SURI</b><small>{t("app_name")}</small></div>
        {drawer ? (
          <button type="button" className="gs-toggle" onClick={onClose} aria-label="Close"><X size={17} /></button>
        ) : (
          <button type="button" className="gs-toggle" data-tip={g.collapse}
            onClick={() => setMin(true)} aria-label={g.collapse}>
            {rtl ? <ChevronRight size={15} /> : <ChevronLeft size={15} />}
          </button>
        )}
      </div>

      {min ? (
        <button type="button" className="gs-item gs-searchbtn" data-tip={g.search}
          onClick={() => { setMin(false); setTimeout(() => searchRef.current && searchRef.current.focus(), 80); }}>
          <Search size={18} strokeWidth={1.9} />
        </button>
      ) : (
        <label className="gs-search">
          <Search size={16} strokeWidth={2} />
          <input ref={searchRef} aria-label={g.search} value={q} onChange={(e) => setQ(e.target.value)} placeholder={g.search} />
          <kbd>⌘K</kbd>
        </label>
      )}

      <nav className="gs-nav">
        {fMain.length > 0 && <div className="gs-sec">{g.main}</div>}
        {fMain.map(renderItem)}
        {fMore.length > 0 && <div className="gs-sec">{g.more}</div>}
        {fMore.map(renderItem)}
        {fMain.length + fMore.length === 0 && <div className="gs-empty">{g.none}</div>}
      </nav>

      <div className="gs-foot">
        {<button type="button" className="gs-item gs-night" data-tip={g.night} onClick={() => setNight(!night)} role="switch" aria-checked={night}>
          {night ? <Moon size={19} strokeWidth={1.9} /> : <Sun size={19} strokeWidth={1.9} />}
          <span className="gs-label">{g.night}</span>
          <DayNightSwitch night={night} />
        </button>}
        <div className="gs-user">
          <button type="button" className="gs-usermain" data-tip={userName} onClick={() => go("profile")}>
            <span className="gs-avatar">{(userName[0] || "S").toUpperCase()}<i /></span>
            <span className="gs-uinfo">
              <b>{userName}</b>
              <small>{streakCount > 0 ? <><Flame size={12} /> {streakCount} {g.day}</> : <><Layers size={12} /> Suri</>}</small>
            </span>
          </button>
          <button type="button" className="gs-logout" data-tip={t("logout")} onClick={() => { onLogout(); done(); }} aria-label={t("logout")}>
            <LogOut size={16} strokeWidth={2} />
          </button>
        </div>
        <LegalLinks lang={lang} className="gs-legal" />
      </div>
    </aside>
    {!drawer && (
      <button type="button" className="gs-reveal" data-show={hidden ? "1" : "0"} tabIndex={hidden ? 0 : -1} aria-label={g.expand}
        onClick={() => setMin(false)}>
        {rtl ? <ChevronLeft size={16} /> : <ChevronRight size={16} />}
      </button>
    )}
    </>
  );
}
