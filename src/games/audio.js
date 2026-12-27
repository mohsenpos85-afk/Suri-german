// Audio helpers for the Das Spiel mini-games.
//
// 1) SOUND EFFECTS: short synthesised notes (no files). A recorded clip can replace any of them via CLIPS.
//    The player can switch them off (suri_sfx = "0"); speech is not affected.
// 2) SPEECH — German text-to-speech through the browser's speechSynthesis
//    (used by Hör-Diktat and Radio-Quiz until real recordings are added).
export const CLIPS = {
  correct: "", wrong: "", streak: "", win: "", lose: "", tick: "", plank: "", crack: "", found: "", radioOn: "",
};

export const sfxOn = () => { try { return localStorage.getItem("suri_sfx") !== "0"; } catch { return true; } };
export const setSfx = (v) => { try { localStorage.setItem("suri_sfx", v ? "1" : "0"); } catch { /* ignore */ } };
let ac = null;
// [frequency, start, length, wave, volume, glide to]
const N = {
  correct: [[660, 0, .1, "sine", .16], [990, .08, .18, "sine", .16]], wrong: [[220, 0, .16, "triangle", .16, 150]], streak: [[660, 0, .09, "sine", .15], [880, .07, .09, "sine", .15], [1320, .14, .22, "sine", .15]],
  win: [[523, 0, .14, "triangle", .15], [659, .12, .14, "triangle", .15], [784, .24, .14, "triangle", .15], [1047, .36, .42, "triangle", .17]], lose: [[392, 0, .18, "triangle", .12], [330, .17, .3, "triangle", .12]], tick: [[1200, 0, .03, "square", .035]],
  plank: [[180, 0, .09, "triangle", .3, 90], [900, 0, .03, "square", .04]], crack: [[140, 0, .2, "sawtooth", .12, 50]], found: [[740, 0, .1, "sine", .15], [1110, .09, .2, "sine", .15]], radioOn: [[300, 0, .22, "sawtooth", .03, 1400]],
  tap: [[520, 0, .045, "sine", .09, 640]], shoot: [[900, 0, .16, "sine", .07, 240]], hit: [[160, 0, .12, "triangle", .32, 70], [990, .02, .2, "sine", .12]], eat: [[300, 0, .07, "square", .06, 480], [420, .08, .08, "square", .06, 620]], lock: [[1500, 0, .03, "square", .06], [420, .05, .1, "triangle", .2, 300]], star: [[1175, 0, .16, "sine", .12]],
};
export function sfx(name) {
  if (!sfxOn()) return; const url = CLIPS[name];
  try {
    if (url) { new Audio(url).play().catch(() => {}); return; }
    const C = window.AudioContext || window.webkitAudioContext; if (!C || !N[name]) return; ac = ac || new C(); if (ac.state === "suspended") ac.resume(); const t0 = ac.currentTime + .005;
    N[name].forEach(([f, at, len, type, vol, to]) => { const o = ac.createOscillator(), g = ac.createGain(); o.type = type; o.frequency.setValueAtTime(f, t0 + at); if (to) o.frequency.exponentialRampToValueAtTime(to, t0 + at + len); g.gain.setValueAtTime(.0001, t0 + at); g.gain.exponentialRampToValueAtTime(vol, t0 + at + .008); g.gain.exponentialRampToValueAtTime(.0001, t0 + at + len); o.connect(g); g.connect(ac.destination); o.start(t0 + at); o.stop(t0 + at + len + .02); });
  } catch { /* no audio */ }
}

export const canSpeak = () => typeof window !== "undefined" && "speechSynthesis" in window;

function pickVoice() {
  try {
    const vs = window.speechSynthesis.getVoices();
    return vs.find((v) => /^de[-_]/i.test(v.lang) && /google|anna|katja|marlene|vicki|female/i.test(v.name))
      || vs.find((v) => /^de/i.test(v.lang)) || null;
  } catch { return null; }
}

export function say(text, { rate = 0.9, onStart, onEnd } = {}) {
  if (!canSpeak() || !text) { onEnd && onEnd(); return false; }
  try {
    const s = window.speechSynthesis;
    s.cancel();
    const u = new SpeechSynthesisUtterance(String(text));
    u.lang = "de-DE";
    const v = pickVoice();
    if (v) u.voice = v;
    u.rate = rate;
    u.onstart = () => onStart && onStart();
    u.onend = u.onerror = () => onEnd && onEnd();
    s.speak(u);
    return true;
  } catch { onEnd && onEnd(); return false; }
}

export function stopSay() { try { window.speechSynthesis.cancel(); } catch { /* ignore */ } }
