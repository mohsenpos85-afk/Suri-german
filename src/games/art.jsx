// 3D game art rendered in Blender (source: art/blender/games.py). Still images plus one-shot sprite strips.
import { useEffect, useState } from "react";

export function Art({ id, size, className = "", eager }) {
  return <img src={`/games/${id}.webp`} width={size} height={size} alt="" draggable="false" decoding="async" loading={eager ? "eager" : "lazy"} className={"g3 " + className} />;
}
const ready = new Set();
export function preload(...names) { names.forEach((n) => { if (ready.has(n) || typeof Image === "undefined") return; const i = new Image(); i.onload = () => ready.add(n); i.src = `/games/${n}.webp`; }); }
// Plays once each time `run` changes (0 = rest on frame `rest`). Waits for the strip to load, so the first frames are never lost.
export function Sprite({ name, frames, size, run = 1, ms = 500, rest = 0, className = "" }) {
  const [ok, setOk] = useState(() => ready.has(name)); const [cur, setCur] = useState(name);
  if (cur !== name) { setCur(name); setOk(ready.has(name)); }
  useEffect(() => { if (ready.has(name)) return undefined; let on = true; const i = new Image(); i.onload = () => { ready.add(name); if (on) setOk(true); }; i.onerror = () => { if (on) setOk("err"); }; i.src = `/games/${name}.webp`; return () => { on = false; }; }, [name]);
  if (ok === "err") return <Art id={name === "vj_miss" || name === "vj_up" || name === "vj_hit" ? "vj" : name === "zk_open" ? "zk" : name.replace("in_", "")} size={size} />; // offline or missing strip: show the still
  const st = { width: size, height: size, "--n": frames, "--ms": `${ms}ms`, "--rest": rest, backgroundImage: ok ? `url(/games/${name}.webp)` : "none" };
  return <span key={name + run} aria-hidden="true" className={"g3-sp " + className + (run && ok ? " run" : "")} style={st} />;
}
