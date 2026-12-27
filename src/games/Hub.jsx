// Games menu: game of the day, skill filter, one 3D object per game. No idle motion here; only a short entrance and press feedback.
import { useState } from "react";
import { Play, Trophy } from "lucide-react";
import { Art, Sprite, preload } from "./art.jsx";
import { getBest } from "./ui.jsx";
import { GAME_NAMES, packDesc, packT } from "./labels.js";
import { hubT } from "./hubText.js";
import "./games.css";

export const HUB = [
  { id: "artikel", a: "aq", g: "gram", lv: "A1–C2" }, { id: "hor-diktat", a: "hd", g: "hoer", lv: "A1–C2" },
  { id: "prap-bruecke", a: "pb", g: "gram", lv: "A1–B2" }, { id: "word-match", a: "wm", g: "wort", lv: "A1–C2" },
  { id: "verb-jagd", a: "vj", g: "gram", lv: "A1–B1" }, { id: "wortschlange", a: "ws", g: "wort", lv: "A1–C2" },
  { id: "sentence", a: "sp", g: "gram", lv: "A1–C1" }, { id: "zahlkode", a: "zk", g: "wort", lv: "A1–C2" },
  { id: "fehler-detektiv", a: "fd", g: "gram", lv: "A1–B2" }, { id: "radio-quiz", a: "rq", g: "hoer", lv: "A2–B1" },
];

export default function GamesHub({ lang, names, onOpen }) {
  const t = hubT(lang); const T = packT(lang); const [f, setF] = useState("all");
  const [day] = useState(() => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); });
  const name = (x) => GAME_NAMES[x.a] || names[x.a]; const desc = (x) => (GAME_NAMES[x.a] ? packDesc(lang, x.a) : t(x.a));
  const top = HUB[day % HUB.length]; const list = HUB.filter((x) => f === "all" || x.g === f);
  return (
    <div className="gh" dir={T._dir}>
      <h1 className="gh-h1">{names.title}</h1><p className="gh-sub">{names.sub}</p>
      <button type="button" className="gh-top" onPointerDown={() => top.a !== "vj" && preload("in_" + top.a)} onClick={() => onOpen(top.id)}>
        <span className="gh-top-m"><span className="gh-top-k">{t("today")}</span><b dir="auto">{name(top)}</b><span className="gh-top-d">{desc(top)}</span><span className="gh-go"><Play size={17} fill="currentColor" />{t("play")}</span></span>
        {top.a === "vj" ? <Sprite className="gh-hero" name="vj_hit" frames={14} size={184} ms={560} /> : <Sprite className="gh-hero" name={"in_" + top.a} frames={16} size={184} ms={760} />}
      </button>
      <div className="gh-chips" role="group">{["all", "wort", "gram", "hoer"].map((k) => <button key={k} type="button" aria-pressed={f === k} onClick={() => setF(k)}>{t(k)}</button>)}</div>
      <ul className="gh-grid" key={f}>{list.map((x, k) => { const best = getBest(x.a); return (
        <li key={x.id} style={{ animationDelay: `${Math.min(k, 7) * 45}ms` }}><button type="button" className="gh-card" onPointerDown={() => x.a !== "vj" && preload("in_" + x.a)} onClick={() => onOpen(x.id)}>
          <Art id={x.a} size={132} />
          <b dir="auto">{name(x)}</b><span className="gh-d">{desc(x)}</span>
          <span className="gh-m"><span dir="ltr">{x.lv}</span>{best > 0 && <span className="gh-best" aria-label={`${T.best}: ${best}`}><Trophy size={13} />{best}</span>}</span>
        </button></li>); })}</ul>
    </div>
  );
}
