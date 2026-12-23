// Radio & Hören: home card, internal screen, persistent mini player and full player.
// All strings are German on purpose (the feature is about listening to German).
import { LegalNote } from "../legal.jsx";
import { stationText, langDir, tipsText, ui, errText } from "./i18n.js";
import { useEffect, useRef, useState, useCallback } from "react";
import { createPortal } from "react-dom";
import { Radio, ChevronLeft, Play, Pause, Heart, Lock, Moon, Volume2, X, Headphones, Info, ExternalLink, Loader2, SkipBack, SkipForward } from "lucide-react";
import { LEVEL_PALETTE, A } from "../theme";
import { useNavLayer } from "../lib/nav";
import { STATIONS, RADIO_PREVIEW_UNLICENSED } from "./stations.js";
import { listStations, getStation, blockReason, isPlayable, isRealLive, isPreview, devToolsOn, BLOCK_TEXT } from "./license.js";
import { radio, useRadio } from "./service.js";

const LV = ["A1", "A2", "B1", "B2", "C1", "C2"];
const lvIdx = (x) => LV.indexOf(x);
const inLevel = (s, lv) => lvIdx(lv) >= lvIdx(s.levelMin) && lvIdx(lv) <= lvIdx(s.levelMax);
const SLEEP = [0, 10, 15, 30, 45, 60];
function statusLine(r, st, u) {
  if (r.status === "error") return errText(u, r.error || BLOCK_TEXT.unavailable);
  if (r.status === "loading") return u.connecting;
  const base = { buffering: u.buffering, playing: u.playing, paused: u.paused, idle: "" }[r.status] || "";
  return st && st.licenseStatus === "test" && r.status === "playing" ? "Testton läuft" : base;
}

function LevelChips({ s }) {
  const a = LEVEL_PALETTE[s.levelMin], b = LEVEL_PALETTE[s.levelMax];
  return (
    <span style={{ display: "inline-flex", gap: 4, alignItems: "center" }}>
      <span className="s-radio-lv" style={{ background: A(a.acc, "2E"), color: a.dk }}>{s.levelMin}</span>
      {s.levelMin !== s.levelMax && <><span style={{ color: "var(--muted)", fontSize: 11 }}>–</span><span className="s-radio-lv" style={{ background: A(b.acc, "2E"), color: b.dk }}>{s.levelMax}</span></>}
    </span>
  );
}

// Station logo next to the name. Falls back to the radio icon when no (authorized) logo file is available.
function StationLogo({ s, size = 44, icon = 20, plate = true, full = false }) {
  const [bad, setBad] = useState(false);
  const src = full ? s.logo : (s.logoIcon || s.logo);
  const ok = src && !bad && (RADIO_PREVIEW_UNLICENSED || s.license?.logoAuthorized);
  if (ok && full) {
    return <img src={src} alt={s.name} className="s-radio-logofull" loading="lazy" onError={() => setBad(true)} />;
  }
  if (ok) {
    return (
      <span className="s-radio-logo" style={{ width: size, height: size }}>
        <img src={src} alt="" loading="lazy" onError={() => setBad(true)} />
      </span>
    );
  }
  return plate
    ? <span className="s-plate" style={{ width: size, height: size, flexShrink: 0 }}><Radio size={icon} /></span>
    : <Radio size={icon} />;
}

function PlayBtn({ station, size = 44, lang }) {
  const r = useRadio(); const u = ui(lang);
  const mine = r.stationId === station.id;
  const active = mine && (r.status === "playing" || r.status === "buffering" || r.status === "loading");
  const why = blockReason(station);
  const label = why ? `${station.name}: ${errText(u, BLOCK_TEXT[why] || "")}` : active ? `${station.name} – ${u.pause}` : `${station.name} – ${u.play}`;
  return (
    <button type="button" className="s-radio-play" aria-label={label} aria-disabled={!!why} disabled={!!why}
      style={{ width: size, height: size }}
      onClick={() => (mine ? radio.toggle() : radio.play(station.id))}>
      {mine && (r.status === "loading" || r.status === "buffering") ? <Loader2 size={20} className="s-radio-spin" /> : active ? <Pause size={20} fill="currentColor" /> : why ? <Lock size={18} /> : <Play size={20} fill="currentColor" />}
    </button>
  );
}

function FavBtn({ id, name }) {
  const r = useRadio();
  const on = r.favs.includes(id);
  return (
    <button type="button" className="s-wotd-ic" aria-pressed={on} aria-label={on ? `${name} aus Favoriten entfernen` : `${name} zu Favoriten hinzufügen`}
      onClick={() => radio.toggleFav(id)} style={{ color: on ? "#D0627F" : "var(--acc-tx)" }}>
      <Heart size={17} strokeWidth={1.9} fill={on ? "currentColor" : "none"} />
    </button>
  );
}

function StationCard({ s, onOpenFull, lang }) {
  const why = blockReason(s);
  return (
    <div className="s-radio-card">
      <div style={{ display: "flex", gap: 12, alignItems: "flex-start" }}>
        <StationLogo s={s} size={48} />
        <div style={{ flex: 1, minWidth: 0 }}>
          <div style={{ display: "flex", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontWeight: 800, fontSize: 15.5, color: "var(--ink)" }}><bdi>{s.name}</bdi></span>
            <LevelChips s={s} />
            {isRealLive(s) && <span className="s-radio-live"><i /> LIVE</span>}
            {isPreview(s) && <span className="s-radio-prev">{ui(lang).preview}</span>}
          </div>
          <div dir={langDir(lang)} style={{ fontSize: 12.5, color: "var(--acc-tx)", fontWeight: 700, marginTop: 2, textAlign: "start" }}>{stationText(s, lang).category}</div>
          <div dir={langDir(lang)} style={{ fontSize: 13, color: "var(--muted)", marginTop: 4, lineHeight: 1.4, textAlign: "start" }}>{stationText(s, lang).description}</div>
          <div style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 6 }}>{ui(lang).sender}: {s.broadcaster}</div>
          {why && <div className="s-radio-note"><Lock size={13} /> {why === "no-stream" && s.playerPage ? ui(lang).viaOfficial : errText(ui(lang), BLOCK_TEXT[why])}</div>}
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 8, alignItems: "center" }}>
          <PlayBtn station={s} lang={lang} />
        </div>
      </div>
      {s.playerPage && !s.streamUrl && (
        <a className="s-capsule" style={{ marginTop: 12, textDecoration: "none" }} href={s.playerPage} target="_blank" rel="noopener noreferrer">
          <Play size={14} fill="currentColor" /> {ui(lang).openPlayer} <ExternalLink size={12} />
        </a>
      )}
      {s.website && (
        <a className="s-radio-link" href={s.website} target="_blank" rel="noopener noreferrer">
          {ui(lang).info} <ExternalLink size={12} />
        </a>
      )}
    </div>
  );
}

// ── Home card ──
// ── Compact home tile: one vertical volume slider, channel name, icon-only play/pause ──
// Vertical volume pill: once pressed it keeps the finger until release (pointer capture + window listeners),
// and the click that follows a drag is swallowed so it cannot close the sheet or open the page behind it.
let volDragAt = 0;
function VolBar({ vol, supported, cur, big }) {
  const ref = useRef(null);
  const apply = (y) => { const el = ref.current; if (!el || !supported) return; const b = el.getBoundingClientRect(); radio.setVolume(1 - (y - b.top) / b.height); };
  const down = (e) => {
    if (!supported) return;
    e.preventDefault(); e.stopPropagation();
    const id = e.pointerId; try { e.currentTarget.setPointerCapture(id); } catch { /* */ }
    volDragAt = Date.now(); apply(e.clientY);
    const move = (ev) => { if (ev.pointerId !== id) return; ev.preventDefault(); volDragAt = Date.now(); apply(ev.clientY); };
    const up = (ev) => { if (ev.pointerId !== id) return; volDragAt = Date.now(); window.removeEventListener("pointermove", move); window.removeEventListener("pointerup", up); window.removeEventListener("pointercancel", up); };
    window.addEventListener("pointermove", move, { passive: false }); window.addEventListener("pointerup", up); window.addEventListener("pointercancel", up);
  };
  return (
    <div ref={ref} className={`s-rt-vol${big ? " big" : ""}`} role="slider" aria-label="Volume" aria-valuemin={0} aria-valuemax={100} aria-valuenow={vol} aria-disabled={!supported} tabIndex={0}
      onPointerDown={down} onClick={(e) => e.stopPropagation()}
      onKeyDown={(e) => { if (e.key === "ArrowUp") radio.setVolume(cur + 0.05); if (e.key === "ArrowDown") radio.setVolume(cur - 0.05); }}>
      <i style={{ height: `${vol}%` }} />
    </div>
  );
}

export function HomeRadioTile({ onOpen, lang }) {
  const r = useRadio(); const u = ui(lang);
  const list = STATIONS.filter(isPlayable).length ? STATIONS.filter(isPlayable) : STATIONS;
  const cur = list.find((x) => x.id === r.stationId) || list[0];
  const playing = r.stationId === cur.id && (r.status === "playing" || r.status === "buffering" || r.status === "loading");
  const busy = r.stationId === cur.id && (r.status === "loading" || r.status === "buffering");
  const vol = Math.round((r.volume ?? 1) * 100);
  const step = (d) => { const i = list.findIndex((x) => x.id === cur.id); radio.play(list[(i + d + list.length) % list.length].id); };
  const toggle = () => (r.stationId === cur.id ? radio.toggle() : radio.play(cur.id));
  // grow-into-sheet animation, same as Word of the day
  const DUR = 420;
  const [phase, setPhase] = useState("closed"); const [from, setFrom] = useState(null); const [target, setTarget] = useState(null);
  const cardRef = useRef(null); const timer = useRef(null);
  const reduce = () => { try { return window.matchMedia("(prefers-reduced-motion: reduce)").matches; } catch { return false; } };
  const openSheet = () => {
    if (!cardRef.current || phase !== "closed") return;
    const rc = cardRef.current.getBoundingClientRect();
    setFrom({ top: rc.top, left: rc.left, width: rc.width, height: rc.height });
    const vw = window.innerWidth, vh = window.innerHeight; const w = Math.min(vw - 32, 480), h = Math.min(vh - 96, 640);
    setTarget({ top: Math.max(16, (vh - h) / 2), left: (vw - w) / 2, width: w, height: h });
    setPhase("opening"); requestAnimationFrame(() => requestAnimationFrame(() => setPhase("open")));
  };
  const close = useCallback(() => {
    if (phase === "closed" || phase === "closing") return;
    if (cardRef.current) { const rc = cardRef.current.getBoundingClientRect(); setFrom({ top: rc.top, left: rc.left, width: rc.width, height: rc.height }); }
    setPhase("closing"); clearTimeout(timer.current); timer.current = setTimeout(() => setPhase("closed"), reduce() ? 0 : DUR);
  }, [phase]);
  useEffect(() => () => clearTimeout(timer.current), []);
  const shown = phase !== "closed"; const open_ = phase === "open";
  useNavLayer(shown && phase !== "closing", close, { depth: 2, modal: true }, "radiotile");
  const box = open_ ? target : from;
  const bs = box ? { top: box.top, left: box.left, width: box.width, height: box.height, borderRadius: open_ ? 30 : 22,
    transition: reduce() ? "none" : `top ${DUR}ms cubic-bezier(.22,1,.36,1), left ${DUR}ms cubic-bezier(.22,1,.36,1), width ${DUR}ms cubic-bezier(.22,1,.36,1), height ${DUR}ms cubic-bezier(.22,1,.36,1), border-radius ${DUR}ms ease` } : {};
  const Ctl = () => (
    <div className="s-rt-ctl">
      <button type="button" className="s-rt-sk" aria-label="‹" onClick={(e) => { e.stopPropagation(); step(-1); }}><SkipBack size={15} fill="currentColor" /></button>
      <button type="button" className="s-rt-play" data-on={playing ? "1" : "0"} aria-label={playing ? `${cur.name} – ${u.pause}` : `${cur.name} – ${u.play}`} onClick={(e) => { e.stopPropagation(); toggle(); }}>
        {busy ? <Loader2 size={18} className="s-radio-spin" /> : playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>
      <button type="button" className="s-rt-sk" aria-label="›" onClick={(e) => { e.stopPropagation(); step(1); }}><SkipForward size={15} fill="currentColor" /></button>
    </div>);
  return (
    <>
      <div ref={cardRef} className="s-rt s-dt s-dt-teal s-half" dir="ltr" role="region" aria-label={u.title} onClick={(e) => { if (Date.now() - volDragAt > 400 && !e.target.closest("button, .s-rt-vol")) openSheet(); }}>
        <button type="button" className="s-rt-open" onClick={onOpen} aria-label={`${u.title} – ${u.open}`}><Headphones size={14} /></button>
        <div className="s-rt-mid">
        <VolBar vol={vol} supported={r.volumeSupported} cur={r.volume ?? 1} />
        <div className="s-rt-water" data-on={playing && !busy ? "1" : "0"} aria-hidden="true">
          <svg viewBox="0 0 100 100" width="100%" height="100%" preserveAspectRatio="xMidYMax slice">
            <defs>
              <clipPath id="rtw-clip"><rect x="-200" y="-300" width="500" height="500" /></clipPath>
              <linearGradient id="rtw-g" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="var(--acc-lt, #D6F36A)" /><stop offset="1" stopColor="var(--acc, #BDEB1F)" /></linearGradient>
              <filter id="rtw-goo" x="-20%" y="-20%" width="140%" height="140%"><feGaussianBlur in="SourceGraphic" stdDeviation="3.4" result="b" /><feColorMatrix in="b" mode="matrix" values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  0 0 0 20 -8" /></filter>
            </defs>
            <g clipPath="url(#rtw-clip)">
              <g filter="url(#rtw-goo)">
                <g className="rtw-bob">
                  <path className="rtw-w2" d="M0 68 Q 12.5 58 25 68 T 50 68 T 75 68 T 100 68 T 125 68 T 150 68 T 175 68 T 200 68 V130 H0 Z" fill="url(#rtw-g)" opacity=".55" />
                  <path className="rtw-w1" d="M0 72 Q 12.5 62 25 72 T 50 72 T 75 72 T 100 72 T 125 72 T 150 72 T 175 72 T 200 72 V130 H0 Z" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": -6, "--sy": -46, "--ss": 1.0, animationDelay: "0.00s" }} cx="24" cy="80" r="11" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": 12, "--sy": -30, "--ss": 1.25, animationDelay: "0.18s" }} cx="44" cy="84" r="13" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": 6, "--sy": -56, "--ss": 0.9, animationDelay: "0.36s" }} cx="66" cy="80" r="11" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": -10, "--sy": -22, "--ss": 1.1, animationDelay: "0.54s" }} cx="82" cy="86" r="9" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": 30, "--sy": -36, "--ss": 1.2, animationDelay: "0.72s" }} cx="34" cy="72" r="8" fill="url(#rtw-g)" />
                  <circle className="rtw-d" style={{ "--sx": -28, "--sy": -50, "--ss": 1.0, animationDelay: "0.90s" }} cx="58" cy="74" r="9" fill="url(#rtw-g)" />
                </g>
              </g>
            </g>
          </svg>
        </div>
        </div>
        <button type="button" className="s-rt-name" onClick={() => step(1)} aria-label={cur.name}>{cur.name}</button>
        <Ctl />
      </div>
      {shown && createPortal(
        <div className="s-rt-layer" role="dialog" aria-modal="true" aria-label={u.title} dir="ltr">
          <div className="s-rt-backdrop" onClick={() => { if (Date.now() - volDragAt > 400) close(); }} style={{ opacity: open_ ? 1 : 0, transition: reduce() ? "none" : `opacity ${DUR}ms ease` }} />
          <div className="s-rt-box" style={bs}>
            <div className="s-rt-inner" style={{ opacity: open_ ? 1 : 0, transition: reduce() ? "none" : `opacity ${open_ ? 260 : 120}ms ease ${open_ ? 140 : 0}ms` }}>
              <div className="s-rt-top">
                <span className="s-rt-title"><Headphones size={16} /> {u.title}</span>
                <button type="button" className="s-rt-sk" onClick={close} aria-label={u.back}><X size={15} /></button>
              </div>
              <div className="s-rt-now">
                <VolBar big vol={vol} supported={r.volumeSupported} cur={r.volume ?? 1} />
                <div className="s-rt-now-r">
                  <StationLogo s={cur} size={44} icon={22} plate={false} />
                  <div className="s-rt-now-n">{cur.name}</div>
                  <Ctl />
                </div>
              </div>
              <div className="s-rt-list" role="listbox" aria-label={u.sender}>
                {list.map((x) => (
                  <button key={x.id} type="button" role="option" aria-selected={x.id === cur.id} className={x.id === cur.id ? "on" : ""} onClick={() => { if (r.stationId === x.id) radio.toggle(); else radio.play(x.id); }}>
                    <StationLogo s={x} size={26} icon={14} plate={false} />
                    <span className="s-rt-n">{x.name}</span>
                    {x.id === x.id && r.stationId === x.id && playing && <i className="s-rt-eq" aria-hidden="true" />}
                  </button>
                ))}
              </div>
              <LegalNote lang={lang} k="radio" />
            </div>
          </div>
        </div>, document.body)}
    </>
  );
}

export function HomeRadioCard({ onOpen, lang }) {
  const live = STATIONS.some(isRealLive);
  const list = STATIONS; const u = ui(lang);
  const track = useRef(null);
  const [idx, setIdx] = useState(0);
  const go = (i) => { const el = track.current; if (!el) return; const n = Math.max(0, Math.min(list.length - 1, i)); el.scrollTo({ left: n * el.clientWidth, behavior: "smooth" }); };
  const onScroll = () => { const el = track.current; if (!el || !el.clientWidth) return; setIdx(Math.round(el.scrollLeft / el.clientWidth)); };
  return (
    <div className="s-radio-home s-dt s-dt-frost s-dt-sq" dir="ltr" role="region" aria-label={u.title}>
      <button type="button" className="s-radio-home-head" onClick={onOpen} aria-label={`${u.title} – ${u.open}`}>
        <span className="s-dt-ic s-radio-home-ic"><Headphones size={14} /></span>
        <span className="s-dt-t" dir={langDir(lang)}>{u.title}</span>
        {live && <span className="s-radio-live"><i /> LIVE</span>}
      </button>
      <div className="s-radio-track" ref={track} onScroll={onScroll} tabIndex={0} aria-label={u.swipe}>
        {list.map((s) => {
          const tx = stationText(s, lang);
          return (
            <div key={s.id} className="s-radio-slide" role="button" tabIndex={-1} onClick={onOpen} aria-label={`${s.name} – ${u.open}`}>
              <StationLogo s={s} size={38} icon={20} plate={false} />
              <div className="s-radio-slide-n">{!isPlayable(s) && <Lock size={12} />} {s.name}</div>
              <div className="s-radio-slide-c" dir={langDir(lang)}>{tx.category}</div>
              <span onClick={(e) => e.stopPropagation()}><PlayBtn station={s} size={34} lang={lang} /></span>
            </div>
          );
        })}
      </div>
      <div className="s-radio-dots" role="tablist" aria-label={u.sender}>
        {list.map((s, i) => <button key={s.id} type="button" role="tab" aria-selected={i === idx} aria-label={s.name} className={i === idx ? "on" : ""} onClick={() => go(i)} />)}
      </div>
    </div>
  );
}

// ── Full radio screen ──
export function RadioScreen({ onClose, onNavigate, lang }) {
  useNavLayer(true, onClose, { depth: 2, modal: true }, "radio");
  const r = useRadio();
  const all = listStations();
  const live = all.filter((s) => isRealLive(s) || s.licenseStatus === "test");
  const tips = tipsText(lang); const u = ui(lang);
  const openFull = () => radio.openFull();
  return (
    <div className="s-radio-screen" dir={langDir(lang)} role="region" aria-label={u.title}>
      <div className="s-radio-wrap">
        <div style={{ display: "flex", alignItems: "center", gap: 12, marginBottom: 6 }}>
          <button type="button" className="s-capsule" onClick={onClose} aria-label={u.back}><ChevronLeft size={18} /> {u.back}</button>
        </div>
        <h1 style={{ margin: "10px 0 2px", fontSize: 26, fontWeight: 900, color: "var(--ink)" }}>{u.title}</h1>
        <p style={{ margin: 0, fontSize: 14, color: "var(--muted)" }}>{u.tagline}</p>

        <h2 className="s-radio-h">{u.liveNow}</h2>
        {live.length === 0 ? (
          <div className="s-radio-card" style={{ display: "flex", gap: 10, alignItems: "flex-start" }}>
            <Info size={18} style={{ flexShrink: 0, color: "var(--acc-tx)", marginTop: 2 }} />
            <div style={{ fontSize: 13.5, color: "var(--muted)", lineHeight: 1.5 }}>
              {u.noLive}
            </div>
          </div>
        ) : live.map((s) => <StationCard key={s.id} s={s} onOpenFull={openFull} lang={lang} />)}

        <h2 className="s-radio-h" dir={langDir(lang)} style={{ textAlign: "start" }}>{tips.title}</h2>
        <div className="s-radio-card" dir={langDir(lang)}>
          <ul style={{ margin: 0, paddingInlineStart: 18, fontSize: 13.5, color: "var(--ink)", lineHeight: 1.65, textAlign: "start" }}>
            {tips.items.map((t) => <li key={t}>{t}</li>)}
          </ul>
        </div>

        <p style={{ fontSize: 11.5, color: "var(--muted)", marginTop: 18, lineHeight: 1.5 }}>{u.footer}</p>
        {devToolsOn() && <p style={{ fontSize: 11.5, color: "var(--muted)" }}>Entwicklungsmodus: Testton ist aktiv (kein Radio).</p>}
      </div>
    </div>
  );
}

function Remaining({ endsAt }) {
  const [, tick] = useState(0);
  useEffect(() => { const t = setInterval(() => tick((x) => x + 1), 1000); return () => clearInterval(t); }, []);
  const s = Math.max(0, Math.round((endsAt - Date.now()) / 1000));
  return <span aria-live="off">{String(Math.floor(s / 60)).padStart(2, "0")}:{String(s % 60).padStart(2, "0")}</span>;
}

// ── Full player ──
export function RadioFullPlayer({ lang }) {
  const r = useRadio(); const u = ui(lang);
  useNavLayer(r.full, () => radio.closeFull(), { depth: 4, modal: true }, "radio-full");
  useEffect(() => {
    if (!r.full) return undefined;
    const k = (e) => { if (e.key === "Escape") radio.closeFull(); };
    window.addEventListener("keydown", k); return () => window.removeEventListener("keydown", k);
  }, [r.full]);
  const st = getStation(r.stationId);
  if (!r.full || !st) return null;
  const busy = r.status === "loading" || r.status === "buffering";
  const playing = r.status === "playing";
  return createPortal(
    <div className="s-radio-full" dir={langDir(lang)} role="dialog" aria-modal="true" aria-label={`${u.title}: ${st.name}`}>
      <div className="s-radio-fullin">
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <span style={{ fontSize: 13, fontWeight: 800, color: "var(--acc-tx)" }}>{u.title}</span>
          <button type="button" className="s-wotd-x" aria-label={u.closePlayer} onClick={() => radio.closeFull()}><X size={18} /></button>
        </div>
        <div className="s-radio-art" aria-hidden="true">
          <StationLogo s={st} size={120} icon={72} plate={false} full />
        </div>
        <div style={{ textAlign: "center" }}>
          <div style={{ display: "flex", justifyContent: "center", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <span style={{ fontSize: 22, fontWeight: 900, color: "var(--ink)" }}>{st.name}</span>
            {isRealLive(st) && playing && <span className="s-radio-live"><i /> LIVE</span>}
          </div>
          <div style={{ marginTop: 6, display: "flex", justifyContent: "center", gap: 8, alignItems: "center", flexWrap: "wrap" }}>
            <LevelChips s={st} />
            <span dir={langDir(lang)} style={{ fontSize: 12.5, color: "var(--muted)" }}>{stationText(st, lang).category}</span>
          </div>
          <div role="status" aria-live="polite" style={{ marginTop: 10, minHeight: 20, fontSize: 13.5, fontWeight: 700, color: r.status === "error" ? "#B3402F" : "var(--acc-tx)" }}>
            {statusLine(r, st, u)}
          </div>
        </div>
        <div style={{ display: "flex", justifyContent: "center", alignItems: "center", gap: 18, margin: "8px 0" }}>
          <button type="button" className="s-radio-big" onClick={() => radio.toggle()} aria-label={playing || busy ? u.pause : u.play}>
            {busy ? <Loader2 size={30} className="s-radio-spin" /> : playing ? <Pause size={30} fill="currentColor" /> : <Play size={30} fill="currentColor" />}
          </button>
          <button type="button" className="s-wotd-ic" aria-label={u.stop} onClick={() => radio.stop()}><X size={17} /></button>
        </div>
        {r.volumeSupported && (
          <label className="s-radio-vol"><Volume2 size={16} aria-hidden="true" />
            <input type="range" min="0" max="1" step="0.05" value={r.volume} onChange={(e) => radio.setVolume(parseFloat(e.target.value))} aria-label={u.volume} />
          </label>
        )}
        <div className="s-radio-sleep">
          <div style={{ display: "flex", alignItems: "center", gap: 6, fontSize: 12.5, fontWeight: 800, color: "var(--acc-tx)" }}>
            <Moon size={14} /> {u.sleep} {r.sleepEndsAt ? <span style={{ marginInlineStart: "auto", color: "var(--ink)" }}><Remaining endsAt={r.sleepEndsAt} /></span> : null}
          </div>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 8 }}>
            {SLEEP.map((m) => {
              const on = m === 0 ? !r.sleepEndsAt : false;
              return <button key={m} type="button" className="s-radio-chipbtn" aria-pressed={on} onClick={() => radio.setSleep(m)} style={on ? { background: "var(--acc-btn)", color: "#fff" } : undefined}>{m === 0 ? u.off : `${m} ${u.min}`}</button>;
            })}
          </div>
        </div>
        <div style={{ fontSize: 11.5, color: "var(--muted)", textAlign: "center", lineHeight: 1.5 }}>
          {st.licenseStatus === "test" ? "Eigener Testton, keine Radiosendung." : `${u.sender}: ${st.broadcaster}`}
        </div>
      </div>
    </div>,
    document.body
  );
}

// ── Persistent mini player (one shared audio element underneath) ──
export function RadioMiniPlayer({ lang, tab }) {
  const r = useRadio(); const u = ui(lang);
  // visible while you use other pages; after leaving Home and coming back it disappears until a new play starts
  const left = useRef(false); const [hid, setHid] = useState(false);
  useEffect(() => { if (tab !== "home") left.current = true; else if (left.current) { left.current = false; setHid(true); } }, [tab]);
  useEffect(() => { if (r.status === "loading") setHid(false); }, [r.status]);
  const st = getStation(r.stationId);
  if (!st || hid) return null;
  const busy = r.status === "loading" || r.status === "buffering";
  const playing = r.status === "playing";
  return (
    <div className="s-radio-mini" dir={langDir(lang)} role="region" aria-label={u.title}>
      <button type="button" className="s-radio-mini-main" onClick={() => radio.openFull()} aria-label={`${u.title}: ${st.name}`}>
        <StationLogo s={st} size={38} icon={18} />
        <span style={{ minWidth: 0, textAlign: "start" }}>
          <span style={{ display: "block", fontWeight: 800, fontSize: 13.5, color: "var(--ink)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{st.name}</span>
          <span style={{ display: "block", fontSize: 11.5, color: r.status === "error" ? "#B3402F" : "var(--muted)", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{statusLine(r, st, u)}</span>
        </span>
      </button>
      <button type="button" className="s-radio-play" style={{ width: 40, height: 40 }} onClick={() => radio.toggle()} aria-label={playing || busy ? u.pause : u.play}>
        {busy ? <Loader2 size={18} className="s-radio-spin" /> : playing ? <Pause size={18} fill="currentColor" /> : <Play size={18} fill="currentColor" />}
      </button>
      <button type="button" className="s-wotd-ic" style={{ width: 32, height: 32 }} onClick={() => radio.stop()} aria-label={u.stop}><X size={15} /></button>
    </div>
  );
}
