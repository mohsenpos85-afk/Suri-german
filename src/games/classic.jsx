// The three original games on the shared mini-game frame: Word Match, Artikel Quiz, Satz Puzzle.
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { Check, ChevronRight, Volume2, X } from "lucide-react";
import { Art } from "./art.jsx";
import { say, sfx, stopSay } from "./audio.js";
import { burst, fly, glide, nudge, snap } from "./fx.js";
import { packLang } from "./labels.js";
import { hubT } from "./hubText.js";
import { Chips, Dots, Frame, Intro, Result, runOf, sample, shuffle, useFinish, useT } from "./ui.jsx";

const nat = (it, lang) => { const l = packLang(lang); return l === "kmj" ? it.en : it[l] || it.en; };
const Next = ({ T, onClick }) => <button className="pk-btn" style={{ flex: 1 }} onClick={onClick}>{T.next} <ChevronRight size={17} style={T._dir === "rtl" ? { transform: "scaleX(-1)" } : null} /></button>;
const Fb = ({ T, ok, children, onSay, onNext }) => (
  <div className={"pk-fb " + (ok ? "ok" : "bad")} aria-live="polite"><div className="pk-fbh">{ok ? <Check size={18} /> : <X size={18} />}{ok ? T.right : T.wrong}</div>{children}
    <div style={{ display: "flex", gap: 8, marginTop: 12 }}><button className="pk-btn sec" onClick={onSay} aria-label={T.listen}><Volume2 size={16} /></button><Next T={T} onClick={onNext} /></div></div>
);
// round state shared by all three
function useRound(id, addXp, perHit) {
  const { best, finish } = useFinish(id, addXp); const [phase, setPhase] = useState("intro"); const [items, setItems] = useState([]); const [i, setI] = useState(0); const [marks, setMarks] = useState([]); const [res, setRes] = useState({ nb: false, xp: 0, ok: 0 });
  const live = useRef(true); useEffect(() => { live.current = true; return () => { live.current = false; stopSay(); }; }, []);
  return { best, live, combo: phase === "play" ? runOf(marks) : 0, phase, setPhase, items, i, marks, res, it: items[i],
    begin: (list) => { setItems(list); setI(0); setMarks([]); setPhase("play"); },
    mark: (ok) => { setMarks((m) => [...m, ok]); if (ok) sfx(runOf(marks) >= 2 ? "streak" : "correct"); },
    next: () => { stopSay(); if (i + 1 < items.length) { setI(i + 1); return true; } const ok = marks.filter(Boolean).length; const xp = ok * perHit; setRes({ nb: finish(ok, xp), xp, ok }); setPhase("result"); return false; } };
}
const End = ({ T, r, onBack }) => <Result T={T} pct={r.res.ok / r.items.length} main={`${r.res.ok}/${r.items.length}`} xp={r.res.xp} newBest={r.res.nb} onAgain={() => r.setPhase("intro")} onBack={onBack} />;
const byLevel = (data, lv) => { const p = lv === "all" ? data : data.filter((d) => d.lv === lv); return p.length < 5 ? data : p; };

export function ArtikelQuiz({ lang, onBack, addXp, data, name }) {
  const T = useT(lang), t = hubT(lang), r = useRound("aq", addXp, 2); const [lv, setLv] = useState("all"); const [pick, setPick] = useState(null); const [go, setGo] = useState(null); const { it } = r; const slot = useRef(null), cubes = useRef(null);
  const start = () => { setPick(null); setGo(null); r.begin(sample(byLevel(data, lv), 10)); };
  const choose = async (a) => { // the cube itself travels into the gap; a wrong one is pushed back and the right one follows
    if (go) return; const ok = a === it.a; const el = (x) => cubes.current?.querySelector(`[aria-label="${x}"]`); setGo(a); sfx("tap");
    if (ok) await fly(el(a).firstChild, slot.current, { ms: 440 });
    else { setTimeout(() => sfx("wrong"), 200); await fly(el(a).firstChild, slot.current, { ms: 520, bounceBack: true }); if (!r.live.current) return; setGo(it.a); nudge(el(a)); await fly(el(it.a).firstChild, slot.current, { ms: 460 }); }
    if (!r.live.current) return; setPick(a); r.mark(ok); if (ok) burst(slot.current); say(`${it.a} ${it.w}`);
  };
  const ok = pick === it?.a;
  return (
    <Frame T={T} color="var(--g-red)" art="aq" name={name} onBack={onBack} combo={r.combo} right={r.phase === "play" ? `${r.i + 1}/${r.items.length}` : null}>
      {r.phase === "intro" && <Intro T={T} art="aq" name={name} desc={t("aq")} best={r.best} onStart={start}><Chips label={T.level} items={[{ v: "all", l: T.all }, "A1", "A2", "B1", "B2", "C1", "C2"]} value={lv} onChange={setLv} /></Intro>}
      {r.phase === "play" && it && <div className="pk-in qin" key={r.i}>
        <Dots n={r.items.length} i={r.i} marks={r.marks} />
        <div className="pk-card pk-word"><span className="pk-inf">{it.lv}</span><div className="pk-pron" lang="de" dir="ltr"><span ref={slot} className={"aq-slot" + (pick ? (ok ? " ok" : " bad") : "")}>{pick ? it.a : "?"}</span> {it.w}</div><div className="pk-sub">{nat(it, lang)}</div></div>
        <div className="aq-cubes" dir="ltr" ref={cubes}>{["der", "die", "das"].map((a) => <button key={a} type="button" aria-label={a} disabled={!!go} data-s={!pick ? (go === a ? "gone" : undefined) : a === it.a ? "ok" : "dim"} onClick={() => choose(a)}><Art id={"c_" + a} size={150} eager /></button>)}</div>
        {pick && <Fb T={T} ok={ok} onSay={() => say(`${it.a} ${it.w}`)} onNext={() => { r.next(); setPick(null); setGo(null); }}><div className="pk-fbt" dir="ltr" lang="de"><b>{it.a} {it.w}</b></div></Fb>}
      </div>}
      {r.phase === "result" && <End T={T} r={r} onBack={onBack} />}
    </Frame>
  );
}

const wordsOf = (s) => s.replace(/[.,!?]/g, "").split(" ").filter(Boolean);
export function SatzPuzzle({ lang, onBack, addXp, data, name }) {
  const T = useT(lang), t = hubT(lang), r = useRound("sp", addXp, 4); const [lv, setLv] = useState("all"); const [bank, setBank] = useState([]); const [ans, setAns] = useState([]); const [st, setSt] = useState(null); const { it } = r; const area = useRef(null), was = useRef(null), line = useRef(null), gl = useRef([320, 0]);
  useLayoutEffect(() => { if (was.current) { glide(area.current, was.current, ...gl.current); was.current = null; } });
  const take = (ms = 320, stag = 0) => { was.current = snap(area.current); gl.current = [ms, stag]; };
  const load = (q) => { let b; const w = wordsOf(q.de).map((x, id) => ({ id, w: x })); do { b = shuffle(w); } while (w.length > 1 && b.every((x, k) => x.w === w[k].w)); setBank(b); setAns([]); setSt(null); };
  const start = () => { const l = sample(byLevel(data, lv), 10); load(l[0]); r.begin(l); };
  const put = (c) => { if (st) return; take(); sfx("tap"); const a = [...ans, c]; const b = bank.filter((x) => x.id !== c.id); setAns(a); setBank(b); if (!b.length) { const ok = a.map((x) => x.w).join(" ") === wordsOf(it.de).join(" "); settle(ok); } };
  const settle = (ok) => { // right: the pieces lock together. wrong: they sort themselves into the right order
    if (ok) { setTimeout(() => { if (!r.live.current) return; setSt("ok"); r.mark(true); burst(line.current, 18); say(it.de); }, 330); setSt("wait"); return; }
    setSt("bad"); sfx("wrong"); const words = wordsOf(it.de).map((x, id) => ({ id, w: x }));
    setTimeout(() => { if (!r.live.current) return; take(520, 60); setAns(words); setSt("fix"); }, 780); setTimeout(() => { if (!r.live.current) return; setSt("done"); r.mark(false); say(it.de); }, 1500);
  };
  const back = (c) => { if (st) return; take(); sfx("tap"); setAns(ans.filter((x) => x.id !== c.id)); setBank([...bank, c]); };
  return (
    <Frame T={T} color="var(--g-teal)" art="sp" name={name} onBack={onBack} combo={r.combo} right={r.phase === "play" ? `${r.i + 1}/${r.items.length}` : null}>
      {r.phase === "intro" && <Intro T={T} art="sp" name={name} desc={t("sp")} best={r.best} onStart={start}><Chips label={T.level} items={[{ v: "all", l: T.all }, "A1", "A2", "B1", "B2", "C1"]} value={lv} onChange={setLv} /></Intro>}
      {r.phase === "play" && it && <div className="pk-in qin" key={r.i}>
        <Dots n={r.items.length} i={r.i} marks={r.marks} />
        <div className="pk-card pk-word"><span className="pk-inf">{it.lv}</span><div className="sp-nat">{nat(it, lang)}</div></div>
        <div ref={area}><div ref={line} className={"sp-line" + (st ? " " + st : "")} dir="ltr" lang="de">{!ans.length && <span className="sp-ph" dir="auto">{t("tap")}</span>}{ans.map((c) => <button key={c.id} data-f={c.id} type="button" className="sp-chip" disabled={!!st} onClick={() => back(c)}>{c.w}</button>)}</div>
        <div className="sp-bank" dir="ltr" lang="de">{bank.map((c) => <button key={c.id} data-f={c.id} type="button" className="sp-chip" onClick={() => put(c)}>{c.w}</button>)}</div></div>
        {(st === "ok" || st === "done") && <Fb T={T} ok={st === "ok"} onSay={() => say(it.de)} onNext={() => { if (r.next()) load(r.items[r.i + 1]); }}><div className="pk-fbt" dir="ltr" lang="de"><b>{it.de}</b></div></Fb>}
      </div>}
      {r.phase === "result" && <End T={T} r={r} onBack={onBack} />}
    </Frame>
  );
}

const WL = ["a1", "b1", "b2", "c1", "c2"].map((v) => ({ v, l: v.toUpperCase() }));
export function WordMatch({ lang, onBack, addXp, data, name }) {
  const T = useT(lang), t = hubT(lang), r = useRound("wm", addXp, 3); const [l1, setL1] = useState("a1"); const [l2, setL2] = useState("b2"); const [cat, setCat] = useState("all"); const [pick, setPick] = useState(null); const [go, setGo] = useState(null); const { it } = r; const lk = useRef(null), tile = useRef(null), pair = useRef(null), opt = useRef({});
  const ex = (o, k) => { const p = k === "a1" ? "" : `_${k}`; return { de: o[`ex${p}`] || "", nat: o[`ex${p}_${lang}`] || "" }; };
  const start = () => {
    const pool = (cat === "all" ? [...data.verb, ...data.noun, ...data.adj] : data[cat]).filter((d) => d[l1] && d[l2]);
    lk.current = { l1, l2 }; setPick(null); setGo(null);
    r.begin(sample(pool, 10).map((o) => { const bad = [...new Set(shuffle(pool).filter((d) => d[l2] !== o[l2] && d[l1] !== o[l1]).map((d) => d[l2]))].slice(0, 3); return { o, a: o[l2], b: o[l1], e1: ex(o, l1), e2: ex(o, l2), opts: shuffle([o[l2], ...bad]) }; }));
  };
  const choose = async (w) => { // the word flies onto the empty tile; a wrong one is sent back
    if (go) return; const ok = w === it.a; setGo(w); sfx("tap");
    if (ok) await fly(opt.current[w], tile.current, { ms: 420, scale: 1, arc: 34 });
    else { setTimeout(() => sfx("wrong"), 190); await fly(opt.current[w], tile.current, { ms: 500, scale: 1, bounceBack: true }); if (!r.live.current) return; await fly(opt.current[it.a], tile.current, { ms: 420, scale: 1, arc: 34 }); }
    if (!r.live.current) return; setPick(w); r.mark(ok); if (ok) setTimeout(() => burst(pair.current, 18), 180); say(it.a);
  };
  const ok = pick === it?.a;
  return (
    <Frame T={T} color="var(--g-orange)" art="wm" name={name} onBack={onBack} combo={r.combo} right={r.phase === "play" ? `${r.i + 1}/${r.items.length}` : null}>
      {r.phase === "intro" && <Intro T={T} art="wm" name={name} desc={t("wm")} best={r.best} onStart={start} disabled={l1 === l2}>
        <Chips label={t("ref")} items={WL} value={l1} onChange={setL1} /><Chips label={t("match")} items={WL} value={l2} onChange={setL2} />
        <Chips label={t("cat")} items={[{ v: "all", l: T.all }, ...["verb", "noun", "adj"].map((v) => ({ v, l: t(v) }))]} value={cat} onChange={setCat} />{l1 === l2 && <div className="pk-err">{t("same")}</div>}</Intro>}
      {r.phase === "play" && it && <div className="pk-in qin" key={r.i}>
        <Dots n={r.items.length} i={r.i} marks={r.marks} />
        <div ref={pair} className={"wm-pair" + (ok ? " joined" : "")} dir="ltr" lang="de">
          <div className="wm-tile a"><small>{l1.toUpperCase()}</small><b>{it.b}</b></div><div ref={tile} className={"wm-tile b" + (pick ? " in" : "")}><small>{l2.toUpperCase()}</small><b>{pick ? it.a : "?"}</b></div>
        </div>
        {it.e1.de && <div className="wm-ex"><span lang="de" dir="ltr">{it.e1.de}</span>{it.e1.nat && <small>{it.e1.nat}</small>}</div>}
        <p className="wm-ask">{t("find")}</p>
        <div className="pk-opts" dir="ltr" lang="de">{it.opts.map((w) => <button key={w} ref={(e) => { opt.current[w] = e; }} type="button" className={"pk-opt" + (!pick ? "" : w === it.a ? " ok" : w === pick ? " bad" : " dim")} disabled={!!go} onClick={() => choose(w)}>{w}</button>)}</div>
        {pick && <Fb T={T} ok={ok} onSay={() => say(it.a)} onNext={() => { r.next(); setPick(null); setGo(null); }}><div className="pk-fbt" dir="ltr" lang="de"><b>{it.b} = {it.a}</b></div>{it.e2.de && <div className="pk-fbt m" dir="ltr" lang="de">{it.e2.de}</div>}{it.e2.nat && <div className="pk-fbt m">{it.e2.nat}</div>}</Fb>}
      </div>}
      {r.phase === "result" && <End T={T} r={r} onBack={onBack} />}
    </Frame>
  );
}
