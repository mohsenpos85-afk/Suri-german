// Wortschlange board: one continuous snake that crawls over the words. Each accepted word makes it longer.
import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { calm } from "./fx.js";
const RH = 66, PAD = 56, T = 38, HEAD = T * 3; let mctx = null;
const textW = (s) => { mctx = mctx || document.createElement("canvas").getContext("2d"); mctx.font = "800 17px 'Plus Jakarta Sans Variable', system-ui, sans-serif"; return Math.ceil(mctx.measureText(s).width) + 26; };

function layout(words, W) {
  const L = PAD, R = W - PAD; let x = L, y = T, dir = 1, d = `M ${L - 26} ${y} L ${L} ${y}`; const items = [];
  words.forEach((w) => {
    const ww = Math.min(Math.max(64, textW(w.w)), R - L); const room = dir > 0 ? R - x : x - L;
    if (ww > room + 1) { const e = dir > 0 ? R : L; d += ` L ${e} ${y} A ${RH / 2} ${RH / 2} 0 0 ${dir > 0 ? 1 : 0} ${e} ${y + RH}`; y += RH; x = e; dir = -dir; }
    const x2 = x + dir * ww; d += ` L ${x2} ${y}`; items.push({ a: Math.min(x, x2) + 4, b: Math.max(x, x2) - 4, y, w }); x = x2 + dir * 8;
    if ((dir > 0 && x < R) || (dir < 0 && x > L)) d += ` L ${x} ${y}`; else x = dir > 0 ? R : L;
  });
  const room = dir > 0 ? R - x : x - L; // neck: keeps the head clear of the last word, round the bend if the row is full
  if (room >= 52) d += ` L ${x + dir * 52} ${y}`; else { const e = dir > 0 ? R : L; d += ` L ${e} ${y} A ${RH / 2} ${RH / 2} 0 0 ${dir > 0 ? 1 : 0} ${e} ${y + RH} L ${e - dir * 26} ${y + RH}`; y += RH; }
  return { d, items, H: y + T, y };
}

export default function Snake({ words, thinking, eating, headRef, maxH = 236 }) {
  const box = useRef(null), path = useRef(null), shine = useRef(null), len = useRef(0); const [W, setW] = useState(0); const [mv, setMv] = useState(false);
  useLayoutEffect(() => { const el = box.current; const f = () => setW(el.clientWidth); f(); const o = new ResizeObserver(f); o.observe(el); return () => o.disconnect(); }, []);
  const g = useMemo(() => (W ? layout(words, W) : null), [words, W]); const [shown, setShown] = useState(0);
  useEffect(() => {
    if (!g || !path.current) return undefined; const p = path.current, h = headRef.current; const total = p.getTotalLength(); const from = Math.min(len.current || total * .2, total); const ms = calm() ? 0 : Math.min(900, 260 + (total - from) * 3.2); let raf = 0; const t0 = performance.now(); setMv(true);
    const step = (now) => {
      const k = ms ? Math.min(1, (now - t0) / ms) : 1; const e = k < .5 ? 2 * k * k : 1 - (-2 * k + 2) ** 2 / 2; const l = from + (total - from) * e; len.current = l; p.style.strokeDasharray = `${l} ${total + 9}`; if (shine.current) shine.current.style.strokeDasharray = `${l} ${total + 9}`;
      const a = p.getPointAtLength(l), b = p.getPointAtLength(Math.max(0, l - 6)); const ang = Math.atan2(a.y - b.y, a.x - b.x) * 57.296; const wag = k < 1 ? Math.sin(now / 55) * 5 : 0;
      if (h) h.style.transform = `translate(${a.x - HEAD / 2}px, ${a.y - HEAD / 2 - 3}px) rotate(${ang + wag}deg) scaleY(${Math.abs(ang) > 95 ? -1 : 1})`;
      if (k < 1) raf = requestAnimationFrame(step); else { setShown(words.length); setMv(false); }
    };
    raf = requestAnimationFrame(step); return () => cancelAnimationFrame(raf);
  }, [g]); // eslint-disable-line
  const H = g ? Math.max(118, Math.min(maxH, g.H + 40)) : 118; const off = g ? Math.max(0, g.H + 40 - H) : 0;
  return (
    <div ref={box} className="sn" style={{ height: H }} dir="ltr" lang="de">
      {g && <div className="sn-in" style={{ height: g.H + 40, transform: `translateY(${-off}px)` }}>
        <svg width={W} height={g.H + 40} aria-hidden="true"><path ref={path} d={g.d} fill="none" stroke="#2BA45C" strokeWidth={T} strokeLinecap="round" strokeLinejoin="round" /><path ref={shine} d={g.d} transform="translate(0 -13)" fill="none" stroke="#fff" strokeOpacity=".22" strokeWidth="5" strokeLinecap="round" /><path d={`M ${PAD - 30} ${T} l -16 5`} stroke="#2BA45C" strokeWidth="14" strokeLinecap="round" />
          {g.items.map((i, k) => <g key={k} className="sn-w" style={{ opacity: k < shown || (k === 0 && !shown) ? 1 : 0 }}><rect x={i.a} y={i.y - 14} width={i.b - i.a} height="28" rx="14" fill={i.w.by === "me" ? "#C8F31D" : "#CDEFD9"} /><text x={(i.a + i.b) / 2} y={i.y + 6} textAnchor="middle" fontSize="17" fontWeight="700" fill="#12200F" textLength={textW(i.w.w) - 26 > i.b - i.a - 14 ? i.b - i.a - 14 : undefined} lengthAdjust="spacingAndGlyphs">{i.w.w.slice(0, -1)}<tspan fontWeight="900" textDecoration="underline">{i.w.w.slice(-1)}</tspan></text></g>)}</svg>
        <span ref={headRef} className="sn-h" style={{ width: HEAD, height: HEAD }}><img className={thinking && !mv ? "think" : ""} src={`/games/${eating ? "ws_eat" : "ws_head"}.webp`} width={HEAD} height={HEAD} alt="" /></span>
      </div>}
      <ol className="sr-only">{words.map((w, k) => <li key={k}>{w.w}</li>)}</ol>
    </div>
  );
}
