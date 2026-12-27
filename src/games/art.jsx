// 3D game art rendered in Blender (source: art/blender/games.py). Still images plus one-shot sprite strips.

export function Art({ id, size, className = "", eager }) {
  return <img src={`/games/${id}.webp`} width={size} height={size} alt="" draggable="false" decoding="async" loading={eager ? "eager" : "lazy"} className={"g3 " + className} />;
}
// Plays once each time `run` changes (0 = rest on frame `rest`). Strips are horizontal, one square frame after another.
export function Sprite({ name, frames, size, run = 1, ms = 500, rest = 0 }) {
  const st = { width: size, height: size, "--n": frames, "--ms": `${ms}ms`, "--rest": rest, backgroundImage: `url(/games/${name}.webp)` };
  return <span key={run} aria-hidden="true" className={"g3-sp" + (run ? " run" : "")} style={st} />;
}
