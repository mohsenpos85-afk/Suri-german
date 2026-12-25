// Builds one short daily session from existing lesson data, everyday scenarios and the learner's own mistakes.
import { LESSONS } from "../data/lessons.js";
import { SCENARIOS } from "./scenarios.js";
import { dueMistakes, lifeState } from "./store.js";
import { langIndex, pickT } from "./text.js";

export const DURATIONS = [5, 10, 15, 30];
// items per block: [words, listening, speaking, review], tuned so that 10 min ≈ 2 + 3 + 3 + 2
export const PLAN = { 5: [4, 3, 2, 3], 10: [6, 6, 5, 6], 15: [9, 9, 7, 8], 30: [16, 18, 14, 14] };
export const shuffle = (a, rnd = Math.random) => { const x = a.slice(); for (let i = x.length - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [x[i], x[j]] = [x[j], x[i]]; } return x; };
const wordT = (w, lang) => w.kmr || (lang === "ku" ? w.ku : w[lang]) || w.en || "";
const exT = (w, lang) => (lang === "ku" ? w.exku : w["ex" + lang]) || "";

export function nextScenario(goals = []) {
  const { done } = lifeState();
  const rank = (s) => (done[s.id] ? 10 + done[s.id].n : 0) - s.goal.filter((g) => goals.includes(g)).length;
  return SCENARIOS.slice().sort((a, b) => rank(a) - rank(b))[0];
}
export function sentencesOf(sc, level) { const k = ["B1", "B2", "C1", "C2"].includes(level) ? "hard" : "easy"; return sc.turns.map((t) => ({ de: t[k], t: t.rt })); }

export function buildSession(minutes, { lang, level = "A1", goals = [], rnd = Math.random }) {
  const [nW, nL, nS, nR] = PLAN[minutes] || PLAN[10];
  const sc = nextScenario(goals);
  const scWords = sc.vocab.map(([de, t]) => ({ de, t: pickT(t, lang) }));
  const latinKurdish = langIndex(lang) === 7; // lesson data has no Kurmanji column: use the scenario library instead of showing Sorani script
  const others = SCENARIOS.filter((s) => s.id !== sc.id);
  const pool = latinKurdish
    ? others.flatMap((s) => s.vocab.map(([de, t]) => ({ de, kmr: t[7] })))
    : LESSONS.filter((l) => l.level === level).flatMap((l) => l.words || []).filter((w) => w && w.de && wordT(w, lang));
  const seen = new Set(scWords.map((w) => w.de));
  const extra = shuffle(pool, rnd).filter((w) => !seen.has(w.de) && seen.add(w.de));
  const words = [...shuffle(scWords, rnd).slice(0, Math.ceil(nW / 2)), ...extra.map((w) => ({ de: w.de, t: wordT(w, lang) }))].slice(0, nW);
  const lines = [...sentencesOf(sc, level), ...sc.turns.map((t) => ({ de: t.them, t: t.t }))].map((x) => ({ de: x.de, t: pickT(x.t, lang) }));
  const exs = latinKurdish ? others.flatMap((s) => sentencesOf(s, level)).map((x) => ({ de: x.de, t: pickT(x.t, lang) })) : extra.filter((w) => w.ex && w.ex.length < 70 && exT(w, lang)).map((w) => ({ de: w.ex, t: exT(w, lang) }));
  const sentences = [...lines, ...exs];
  const listening = shuffle([...lines.slice(0, Math.ceil(nL / 2)), ...exs.slice(0, nL)].slice(0, Math.max(nL, 1)), rnd).slice(0, nL)
    .map((x) => ({ ...x, options: options(x, sentences, rnd) }));
  const speaking = [...sentencesOf(sc, level).map((x) => ({ de: x.de, t: pickT(x.t, lang) })), ...exs.slice(nL)].slice(0, nS);
  const due = dueMistakes().filter((m) => m.t).slice(0, nR);
  const allWords = [...words, ...scWords, ...extra.slice(0, 40).map((w) => ({ de: w.de, t: wordT(w, lang) }))];
  const rev = [...due.map((m) => ({ de: m.de, t: m.t, mistake: true })), ...shuffle(words, rnd)].slice(0, nR);
  const review = rev.map((x) => ({ ...x, options: options(x, x.mistake ? [...sentences, ...allWords] : allWords, rnd) }));
  return { scenario: sc, words, listening, speaking, review };
}
export function options(item, pool, rnd = Math.random, n = 3) {
  const out = [item.t]; for (const p of shuffle(pool, rnd)) { if (out.length >= n) break; if (p.t && p.de !== item.de && !out.includes(p.t)) out.push(p.t); }
  return shuffle(out, rnd);
}
