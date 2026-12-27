// Small motion toolkit for the games. Everything animates transform/opacity only and is skipped under "reduce motion".
export const calm = () => typeof matchMedia === "undefined" || matchMedia("(prefers-reduced-motion: reduce)").matches;
const OUT = "cubic-bezier(.22,1,.36,1)";

// ── particles: one shared canvas, alive only while something is flying ──
let cv = null, ctx = null, parts = [], raf = 0, last = 0;
function frame(now) {
  const dt = Math.min(.034, (now - last) / 1000); last = now; ctx.clearRect(0, 0, cv.width, cv.height); const k = cv.width / innerWidth;
  parts = parts.filter((p) => (p.life -= dt) > 0 && p.y < innerHeight + 30);
  for (const p of parts) { p.vy += p.g * dt; p.vx *= 1 - 1.6 * dt; p.x += p.vx * dt; p.y += p.vy * dt; p.a += p.va * dt;
    ctx.save(); ctx.globalAlpha = Math.min(1, p.life * 2.4); ctx.translate(p.x * k, p.y * k); ctx.rotate(p.a); ctx.scale(k, k * (p.flat ? Math.cos(p.a * 2.3) : 1)); ctx.fillStyle = p.c;
    if (p.round) { ctx.beginPath(); ctx.arc(0, 0, p.s / 2, 0, 7); ctx.fill(); } else ctx.fillRect(-p.s / 2, -p.s / 3, p.s, p.s / 1.5); ctx.restore(); }
  if (parts.length) raf = requestAnimationFrame(frame); else { cancelAnimationFrame(raf); raf = 0; cv.remove(); cv = null; }
}
function emit(list) {
  if (!cv) { cv = document.createElement("canvas"); cv.setAttribute("aria-hidden", "true"); cv.style.cssText = "position:fixed;inset:0;width:100%;height:100%;pointer-events:none;z-index:240"; const k = Math.min(2, devicePixelRatio || 1); cv.width = innerWidth * k; cv.height = innerHeight * k; ctx = cv.getContext("2d"); document.body.appendChild(cv); }
  parts.push(...list); if (!raf) { last = performance.now(); raf = requestAnimationFrame(frame); }
}
const COL = ["#C8F31D", "#F4B21C", "#F3701B", "#2BA45C", "#3A86E8", "#DB4F98"]; const R = (a, b) => a + Math.random() * (b - a);
export function burst(el, n = 14, colors = COL) {
  if (!el || calm()) return; const b = el.getBoundingClientRect(); const x = b.left + b.width / 2, y = b.top + b.height / 2;
  emit(Array.from({ length: n }, (_, i) => { const a = (i / n) * 6.283 + R(-.2, .2), v = R(150, 330); return { x: x + Math.cos(a) * b.width * .3, y: y + Math.sin(a) * b.height * .3, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 90, g: 620, a: R(0, 6), va: R(-8, 8), s: R(6, 11), c: colors[i % colors.length], life: R(.45, .8), round: i % 3 === 0 }; }));
}
export function confetti() {
  if (calm()) return; const W = innerWidth, H = innerHeight;
  emit(Array.from({ length: 110 }, (_, i) => { const l = i % 2; return { x: l ? -10 : W + 10, y: H * R(.35, .6), vx: (l ? 1 : -1) * R(180, 640) * Math.min(1.5, .6 + W / 1400), vy: R(-760, -300), g: 760, a: R(0, 6), va: R(-9, 9), s: R(8, 13), c: COL[i % COL.length], life: R(1.7, 2.7), flat: true }; }));
}

// ── a copy of `from` travels to `to` along an arc ──
export function fly(from, to, { ms = 460, scale, bounceBack = false, arc = 60 } = {}) {
  if (!from || !to || calm() || !from.animate) return Promise.resolve();
  const a = from.getBoundingClientRect(), b = to.getBoundingClientRect(); const c = from.cloneNode(true); c.removeAttribute("id"); c.setAttribute("aria-hidden", "true"); c.inert = true;
  const cs = getComputedStyle(from); Object.assign(c.style, { position: "fixed", left: a.left + "px", top: a.top + "px", width: a.width + "px", height: a.height + "px", margin: 0, zIndex: 235, pointerEvents: "none", transition: "none", animation: "none", font: cs.font, color: cs.color, background: cs.background, border: cs.border, borderRadius: cs.borderRadius, padding: cs.padding, opacity: 1 });
  document.body.appendChild(c); const dx = b.left + b.width / 2 - a.left - a.width / 2, dy = b.top + b.height / 2 - a.top - a.height / 2; const s = scale ?? Math.min(b.width / a.width, b.height / a.height, 1.2);
  const mid = `translate(${dx * .5}px, ${dy * .5 - arc}px) scale(${(1 + s) / 2 + .08})`, end = `translate(${dx}px, ${dy}px) scale(${s})`;
  const kf = bounceBack ? [{ transform: "none" }, { transform: `translate(${dx * .72}px, ${dy * .72}px) scale(${(1 + s) / 2}) rotate(-5deg)`, offset: .45, easing: "ease-in" }, { transform: "none" }] : [{ transform: "none", easing: "cubic-bezier(.3,.1,.6,1)" }, { transform: mid, offset: .5, easing: "cubic-bezier(.4,0,.3,1)" }, { transform: end }];
  const an = c.animate(kf, { duration: ms, fill: "forwards" }); return an.finished.catch(() => {}).then(() => c.remove());
}

// ── FLIP: remember where [data-f] children are, then let them glide to where React put them ──
export const snap = (root) => { const m = new Map(); root?.querySelectorAll("[data-f]").forEach((e) => m.set(e.dataset.f, e.getBoundingClientRect())); return m; };
export function glide(root, before, ms = 340, stagger = 0) {
  if (!root || !before || calm()) return; let i = 0;
  root.querySelectorAll("[data-f]").forEach((e) => { const o = before.get(e.dataset.f); if (!o || !e.animate) return; const n = e.getBoundingClientRect(); const dx = o.left - n.left, dy = o.top - n.top; if (Math.abs(dx) + Math.abs(dy) < 1) return; e.animate([{ transform: `translate(${dx}px, ${dy}px)`, zIndex: 3 }, { transform: "none", zIndex: 3 }], { duration: ms, delay: stagger * i++, easing: OUT, fill: "backwards" }); });
}
export function nudge(el, kind = "no") {
  if (!el || calm() || !el.animate) return; const k = { no: [{ transform: "none" }, { transform: "translateX(-9px)" }, { transform: "translateX(8px)" }, { transform: "translateX(-5px)" }, { transform: "none" }], pop: [{ transform: "none" }, { transform: "scale(1.12)" }, { transform: "none" }] }[kind]; el.animate(k, { duration: kind === "no" ? 330 : 280, easing: "ease-out" });
}
