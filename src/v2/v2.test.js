import { beforeEach, describe, expect, it } from "vitest";
import { LANGS, SCENARIOS } from "./scenarios.js";
import { KEYS, RAW, isRtl, langIndex, makeT } from "./text.js";
import { STEPS_DAYS, addMistake, allMistakes, dayKey, dueMistakes, finishScenario, gradeMistake, lifeState, retained, track, eventLog } from "./store.js";
import { DURATIONS, PLAN, buildSession, nextScenario } from "./session.js";
import { matchWords } from "./voice.js";
import { parseReply } from "./partners.js";
import { wipeLocalData } from "../legal.jsx";

const DAY = 86400000;
beforeEach(() => localStorage.clear());

describe("translations", () => {
  const LATIN = [0, 1, 2, 7], ARAB = [4, 5, 6];
  const check = (arr, where) => {
    expect(arr, where).toHaveLength(LANGS.length);
    arr.forEach((v, i) => { expect(v && v.trim(), `${where} [${LANGS[i]}]`).toBeTruthy(); });
    // text around quoted German must be in the right script
    const bare = arr.map((v) => v.replace(/[“"][^”"]*[”"]/g, "").replace(/\{.\}/g, ""));
    LATIN.forEach((i) => expect(/[\u0600-\u06FF\u0400-\u04FF]/.test(bare[i]), `${where} [${LANGS[i]}] script`).toBe(false));
    ARAB.forEach((i) => { if (/\p{L}/u.test(bare[i])) expect(/[\u0600-\u06FF]/.test(bare[i]), `${where} [${LANGS[i]}] script`).toBe(true); });
  };
  it("every UI string exists in every language and script", () => KEYS.forEach((k) => check(RAW[k], k)));
  it("every scenario is complete", () => SCENARIOS.forEach((s) => {
    check(s.title, s.id); check(s.intro, s.id + ".intro"); check(s.tip, s.id + ".tip");
    s.vocab.forEach(([de, t]) => check(t, `${s.id}.${de}`));
    s.turns.forEach((x, i) => { check(x.t, `${s.id}.${i}.t`); check(x.rt, `${s.id}.${i}.rt`); check(x.why, `${s.id}.${i}.why`); expect(x.wrong).not.toBe(x.easy); expect(x.wrong).not.toBe(x.hard); });
  }));
  it("Kurmanji is Latin and left-to-right, Sorani and Badini are not", () => {
    localStorage.setItem("ob_data", JSON.stringify({ lang: "ku", kuDialect: "kurmanji" }));
    expect(langIndex("ku")).toBe(7); expect(isRtl("ku")).toBe(false); expect(makeT("ku")("nHome")).toBe("Mal");
    localStorage.setItem("ob_data", JSON.stringify({ lang: "ku", kuDialect: "badini" }));
    expect(langIndex("ku")).toBe(6); expect(isRtl("ku")).toBe(true);
  });
});

describe("mistake notebook", () => {
  it("spaces reviews and drops learned items", () => {
    const t0 = Date.UTC(2026, 0, 1); addMistake({ de: "Ich bin gegangen", t: "x" }, t0);
    let now = t0;
    for (const d of STEPS_DAYS) { expect(dueMistakes(now)).toHaveLength(1); gradeMistake("Ich bin gegangen", true, now); expect(dueMistakes(now + d * DAY - 1)).toHaveLength(0); now += d * DAY; }
    gradeMistake("Ich bin gegangen", true, now); expect(allMistakes()).toHaveLength(0);
  });
  it("a wrong answer resets the interval", () => { addMistake({ de: "a", t: "b" }, 0); gradeMistake("a", true, 0); gradeMistake("a", false, 5); expect(dueMistakes(5)).toHaveLength(1); expect(allMistakes()[0].box).toBe(0); });
  it("survives broken storage", () => { localStorage.setItem("suri_mist_v1", "{oops"); expect(allMistakes()).toEqual([]); });
});

describe("sessions", () => {
  const cases = [["tr"], ["en"], ["es"], ["uk"], ["ar"], ["fa"], ["ku"], ["ku", "kurmanji"]];
  it.each(cases)("builds complete sessions for %s %s", (lang, kuDialect) => {
    localStorage.setItem("ob_data", JSON.stringify({ lang, kuDialect }));
    for (const level of ["A1", "A2", "B1", "B2"]) for (const m of DURATIONS) {
      const s = buildSession(m, { lang, level, goals: ["job"] });
      if (!kuDialect) expect([s.words.length, s.listening.length, s.speaking.length, s.review.length], `${lang} ${level} ${m}`).toEqual(PLAN[m]);
      for (const q of [...s.listening, ...s.review]) { expect(q.options).toContain(q.t); expect(new Set(q.options).size).toBe(q.options.length); expect(q.options.length).toBe(3); }
      for (const w of [...s.words, ...s.speaking]) { expect(w.de).toBeTruthy(); expect(w.t).toBeTruthy(); if (kuDialect) expect(/[\u0600-\u06FF]/.test(w.t)).toBe(false); }
      expect(new Set(s.words.map((w) => w.de)).size).toBe(s.words.length);
    }
  });
  it("puts due mistakes into the review", () => { addMistake({ de: "Ich brauche Hilfe.", t: "Yardıma ihtiyacım var." }); expect(buildSession(5, { lang: "tr" }).review[0]).toMatchObject({ de: "Ich brauche Hilfe.", mistake: true }); });
  it("recommends by goal and moves on after completion", () => { const a = nextScenario(["job"]); expect(a.goal).toContain("job"); finishScenario(a.id, 5, 6); expect(nextScenario(["job"]).id).not.toBe(a.id); expect(lifeState().done[a.id].best).toBe(5); });
});

describe("privacy", () => {
  it("only accepts known event names and stores no text", () => { track("session_started"); track("Ich heiße Ali"); expect(JSON.stringify(eventLog())).not.toContain("Ali"); expect(eventLog().days[dayKey()].session_started).toBe(1); });
  it("retention is unknown until the day is reached", () => expect(retained(7, { first: dayKey(), days: {} })).toBe(null));
  it("account deletion also clears the 2.0 data", () => { addMistake({ de: "a", t: "b" }); track("app_open"); wipeLocalData(); expect(allMistakes()).toEqual([]); expect(eventLog().first).toBe(null); });
});

describe("speech and AI answers", () => {
  it("marks which words were understood", () => expect(matchWords("Ich habe Fieber.", "ich habe Feuer").map((x) => x.ok)).toEqual([true, true, false]));
  it("parses JSON answers and falls back to plain text", () => { expect(parseReply('x {"reply":"Hallo","fix":""} y').reply).toBe("Hallo"); expect(parseReply("Hallo!").reply).toBe("Hallo!"); expect(parseReply("").reply).toBe("…"); });
});
