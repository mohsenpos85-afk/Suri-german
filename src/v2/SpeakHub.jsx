import { useEffect, useRef, useState } from "react";
import { Briefcase, GraduationCap, Handshake, House, Landmark, Mic, Send, ShoppingBag, Stethoscope, Trash2, Users } from "lucide-react";
import { useNavLayer } from "../lib/nav.js";
import { AI_MODEL, callClaude } from "../lib/claude.js";
import { backendReady } from "../lib/supabase.js";
import { isPro } from "../lib/plan.js";
import { LegalNote } from "../legal.jsx";
import { SCENARIOS } from "./scenarios.js";
import { ScIcon } from "./Life.jsx";
import { De, Frame, SayBtn } from "./parts.jsx";
import { PARTNERS, parseReply, systemPrompt } from "./partners.js";
import { AI_FREE_PER_DAY, AI_PRO_PER_DAY, addMistake, aiCount, aiUsed, track } from "./store.js";
import { isRtl, langIndex, makeT, pickT } from "./text.js";
import { canListen, listen, say } from "./voice.js";

const PIC = { graduation: GraduationCap, stethoscope: Stethoscope, briefcase: Briefcase, handshake: Handshake, house: House, landmark: Landmark, shop: ShoppingBag, friend: Users };
const errKey = (e) => (!backendReady ? "eOff" : e?.code === "NOT_SIGNED_IN" ? "eSign" : e?.code === "RATE_LIMITED" ? "eLimit" : "eNet");

function Chat({ p, lang, level, onClose, onSignIn }) {
  const t = makeT(lang); const [msgs, setMsgs] = useState([{ role: "assistant", text: p.hello }]);
  const [input, setInput] = useState(""); const [busy, setBusy] = useState(false); const [err, setErr] = useState(backendReady ? "" : "eOff"); const [mic, setMic] = useState(false);
  const [keep, setKeep] = useState(() => { try { return localStorage.getItem("suri_keepfix") === "1"; } catch { return false; } });
  const limit = isPro() ? AI_PRO_PER_DAY : AI_FREE_PER_DAY; const [used, setUsed] = useState(aiUsed); const end = useRef(null); const stop = useRef(null);
  useNavLayer(true, onClose, { depth: 6 });
  useEffect(() => { say(p.hello); return () => stop.current?.(); }, [p]);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, busy, err]);
  async function send() {
    const text = input.trim(); if (!text || busy) return;
    if (used >= limit) { setErr("eLimit"); return; }
    const list = [...msgs, { role: "user", text }]; setMsgs(list); setInput(""); setBusy(true); setErr("");
    try {
      const history = list.slice(1).slice(-12); // the API needs a user turn first; the opening line goes into the instructions
      const data = await callClaude({ model: AI_MODEL, max_tokens: 500, system: `${systemPrompt(p, level, langIndex(lang))}\nYou opened the scene with: "${p.hello}"`, messages: history[0].role === "user" ? history.map((m) => ({ role: m.role, content: m.text })) : history.slice(1).map((m) => ({ role: m.role, content: m.text })) });
      const r = parseReply((data.content || []).filter((c) => c.type === "text").map((c) => c.text).join(""));
      setUsed(aiCount()); say(r.reply);
      setMsgs((m) => [...m.slice(0, -1), { ...m[m.length - 1], fix: r.fix, why: r.why }, { role: "assistant", text: r.reply, tr: r.tr }]);
      if (keep && r.fix) addMistake({ de: r.fix, wrong: text, t: r.why, src: "ai" });
      if (list.filter((m) => m.role === "user").length === 4) track("conversation_completed");
    } catch (e) { setErr(errKey(e)); setMsgs(msgs); setInput(text); } finally { setBusy(false); }
  }
  const speak = () => { if (mic) { stop.current?.(); return; } setMic(true); try { stop.current = listen({ onText: (h) => setInput(h), onEnd: () => setMic(false) }); } catch { setMic(false); } };
  return (
    <Frame t={t} dir={isRtl(lang) ? "rtl" : "ltr"} value={Math.min(used, limit)} total={limit} title={t("p_" + p.id)} onClose={onClose} foot={
      <form className="v2-send" onSubmit={(e) => { e.preventDefault(); send(); }}>
        <input value={input} onChange={(e) => setInput(e.target.value)} placeholder={t("typeDe")} aria-label={t("typeDe")} maxLength={400} lang="de" dir="auto" />
        {canListen() && <button type="button" className="v2-mic sm" data-on={mic ? "1" : "0"} onClick={speak} aria-label={t("mic")}><Mic size={20} /></button>}
        <button type="submit" className="v2-mic sm go" disabled={busy || !input.trim()} aria-label={t("send")}><Send size={20} /></button>
      </form>}>
      <div className="v2-row between"><h2 className="v2-h2">{t("p_" + p.id)}</h2><button type="button" className="v2-x" onClick={() => { setMsgs([{ role: "assistant", text: p.hello }]); setErr(backendReady ? "" : "eOff"); }} aria-label={t("clearChat")}><Trash2 size={18} /></button></div>
      <LegalNote lang={lang} k="ai" />
      <div className="v2-msgs" aria-live="polite">{msgs.map((m, i) => (
        <div key={i} className={`v2-msg ${m.role === "user" ? "me" : ""}`}><div className="v2-row"><De>{m.text}</De>{m.role === "assistant" && <SayBtn text={m.text} t={t} />}</div>{m.tr && <small>{m.tr}</small>}
          {m.fix && <div className="v2-fix"><b>{t("fix")}</b><De>{m.fix}</De><small>{m.why}</small></div>}</div>
      ))}{busy && <div className="v2-msg"><i className="v2-dots" /></div>}</div>
      {err && <div className="v2-fb" data-ok="0" role="alert"><p>{t(err)}</p>{err === "eSign" && <button type="button" className="v2-btn" onClick={onSignIn}>{t("mkAcc")}</button>}</div>}
      <label className="v2-check"><input type="checkbox" checked={keep} onChange={(e) => { setKeep(e.target.checked); try { localStorage.setItem("suri_keepfix", e.target.checked ? "1" : "0"); } catch { /* */ } }} />{t("keepFix")}</label>
      {backendReady && <p className="v2-fine">{t("left", { n: Math.max(0, limit - used) })}</p>}
      <div ref={end} />
    </Frame>
  );
}

export default function SpeakHub({ lang, level, onOpen, onSignIn }) {
  const t = makeT(lang); const [p, setP] = useState(null);
  return (
    <div className="v2-page" dir={isRtl(lang) ? "rtl" : "ltr"}>
      <h1 className="v2-h1">{t("spT")}</h1>
      <h2 className="v2-h2">{t("spGuided")}</h2>
      <div className="v2-scroll">{SCENARIOS.map((s) => <button key={s.id} type="button" className="v2-card" onClick={() => onOpen(s)}><ScIcon name={s.icon} /><b>{pickT(s.title, lang)}</b><small>{s.min} {t("min")}</small></button>)}</div>
      <h2 className="v2-h2">{t("spFree")}</h2>
      {!backendReady && <p className="v2-sub">{t("eOff")}</p>}
      <div className="v2-grid4">{PARTNERS.map((x) => { const I = PIC[x.icon]; return <button key={x.id} type="button" className="v2-card c" onClick={() => setP(x)}><I size={24} strokeWidth={1.8} /><b>{t("p_" + x.id)}</b></button>; })}</div>
      {p && <Chat p={p} lang={lang} level={level} onClose={() => setP(null)} onSignIn={onSignIn} />}
    </div>
  );
}
