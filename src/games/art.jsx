// 3D game art rendered in Blender (source: art/blender/games.py). Still images plus one-shot sprite strips.
import { useEffect, useState } from "react";

export function Art({ id, size, className = "", eager }) {
  return <img src={`/games/${id}.webp`} width={size} height={size} alt="" draggable="false" decoding="async" loading={eager ? "eager" : "lazy"} className={"g3 " + className} />;
}
const ready = new Set();
const STILL = { vj_miss: "vj", vj_up: "vj", vj_hit: "vj", zk_open: "zk", trophy_in: "trophy", flame_in: "flame", door_open: "door_open_s", doc_scan: null };
export function preload(...names) { names.forEach((n) => { if (ready.has(n) || typeof Image === "undefined") return; const i = new Image(); i.onload = () => ready.add(n); i.src = `/games/${n}.webp`; }); }
// Plays once each time `run` changes (0 = rest on frame `rest`). Waits for the strip to load, so the first frames are never lost.
export function Sprite({ name, frames, size, run = 1, ms = 500, rest = 0, className = "" }) {
  const [ok, setOk] = useState(() => ready.has(name)); const [cur, setCur] = useState(name);
  if (cur !== name) { setCur(name); setOk(ready.has(name)); }
  // A strip that is not there within 0.4 s must not leave a hole: the still picture is shown and the film plays the next time.
  useEffect(() => {
    if (ready.has(name)) return undefined; let on = true, late = false; const i = new Image();
    const id = STILL[name] === null ? 0 : setTimeout(() => { late = true; if (on) setOk("still"); }, 400);
    i.onload = () => { ready.add(name); clearTimeout(id); if (on && !late) setOk(true); }; i.onerror = () => { clearTimeout(id); if (on) setOk("still"); }; i.src = `/games/${name}.webp`;
    return () => { on = false; clearTimeout(id); };
  }, [name]);
  const [lastRun, setLastRun] = useState(run); if (lastRun !== run) { setLastRun(run); if (ready.has(name)) setOk(true); }
  if (ok === "still") return <Art id={STILL[name] === null ? "s_grammar" : STILL[name] || name.replace("in_", "")} size={size} eager className={className} />;
  const st = { width: size, height: size, "--n": frames, "--ms": `${ms}ms`, "--rest": rest, backgroundImage: ok ? `url(/games/${name}.webp)` : "none" };
  return <span key={name + run} aria-hidden="true" className={"g3-sp " + className + (run && ok ? " run" : "")} style={st} />;
}
