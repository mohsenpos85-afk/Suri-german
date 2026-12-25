import { mkdir, writeFile } from "node:fs/promises";
import { JOURNEY_STORIES } from "../src/storiesData.js";

const OUTPUT_PATH = new URL("../docs/journey-image-prompts.md", import.meta.url);
const rules = [
  [/Flugzeug|Flughafen|Ankunft/i, "Emphasize arrival, anticipation, luggage, wayfinding and the emotional scale of a new beginning."],
  [/S-?Bahn|Zug|Bahnhof|Bahnsteig|Fahrkarte|Abfahrt|Rückfahrt/i, "Show authentic German public transport, natural commuter behavior and a clear sense of movement."],
  [/Sprachschule|Deutschkurs|Klasse|Kurs|Grammatik|Übung|Hausaufgaben/i, "Center the language-learning moment: attentive faces, notebooks, gestures and a welcoming multicultural classroom."],
  [/Supermarkt|Kasse|Eier|Äpfel|Einkauf/i, "Use recognizable grocery details, orderly shelves and a small everyday communication challenge as the visual focus."],
  [/Wohnung|WG|Zimmer|Umzug|Mietvertrag|Besichtigung/i, "Focus on the lived-in Berlin home, modest belongings and the feeling of gradually building a new life."],
  [/Restaurant|Küche|Abendessen|Mittagessen|Frühstück|Essen|Kuchen/i, "Make food preparation or sharing the emotional center, with warm practical details and natural human interaction."],
  [/Park|Tiergarten|See|Picknick|Spaziergang/i, "Use layered greenery, relaxed Berlin park life and open space to create a hopeful, restorative mood."],
  [/Museum|Ausstellung|Geschichte/i, "Frame the characters against meaningful museum objects and architecture, showing curiosity without reproducing protected artwork."],
  [/Kino|Film/i, "Use cinematic light, lobby or auditorium atmosphere and expressive reactions without showing copyrighted movie imagery."],
  [/Büro|Firma|Konferenz|Meeting|Präsentation|Projekt|Arbeit/i, "Show a believable contemporary German workplace, professional body language and the scene's career milestone."],
  [/Universität|Vorlesung|Bibliothek|Lerngruppe/i, "Depict an authentic German university environment with focused study, collaboration and growing confidence."],
  [/Café/i, "Use intimate café framing, natural conversation gestures and Berlin street life softly visible in the background."],
  [/Auto|Probefahrt|Fahrt|Straße/i, "Make mobility and independence the theme, with realistic urban traffic and safe, natural action."],
  [/Bank|Sparkasse|Kredit|Unterschrift/i, "Show a calm financial consultation with documents and respectful professional interaction; no readable private data."],
  [/Nacht|Schlaf|Abend|Rückblick/i, "Use quiet blue-hour or warm lamplight, reflective body language and a restrained, intimate composition."],
];

function clean(value = "") {
  return String(value).replace(/\[N\]/g, "Suri").replace(/\s+/g, " ").trim();
}

function sceneBeat(scene) {
  return (scene.lines || []).slice(0, 4).map((line) => {
    const speaker = line.who ? clean(line.who) : line.t === "n" ? "Narration" : "Moment";
    return speaker + ": " + clean(line.s);
  }).filter(Boolean).join(" ");
}

function focus(scene) {
  const context = scene.title + " " + scene.place + " " + sceneBeat(scene);
  const match = rules.find(([pattern]) => pattern.test(context));
  return match ? match[1] : "Choose the strongest human action and emotional beat from the scene; keep the composition specific and story-driven.";
}

function prompt(chapterId, scene) {
  return [
    "Create a premium cinematic storybook illustration for a German-learning mobile app.",
    "Landscape 16:9 composition, clear on a phone screen, one decisive moment, medium-wide framing, subtle depth of field.",
    "Visual style: sophisticated contemporary editorial illustration with painterly realism, soft textured brushwork, believable anatomy, expressive but restrained faces, warm natural color grading, realistic modern Germany, inclusive and respectful representation.",
    "Character continuity: Suri is a Kurdish man in his late twenties, olive complexion, short dark wavy hair, brown eyes, slim-to-average build; early chapters show a navy travel jacket, charcoal trousers, practical shoes and one dark suitcase. Preserve his face and appearance across every chapter, allowing clothing to evolve naturally with work, study, season and time.",
    "Story position: Chapter " + chapterId + ", Scene " + scene.n + " — “" + clean(scene.title) + "”.",
    "Location and time: " + (clean(scene.place) || "Continue naturally from the previous scene."),
    "Scene event: " + sceneBeat(scene),
    focus(scene),
    "Mood must match the event and show Suri's gradual journey from uncertainty to belonging and professional confidence.",
    "Keep architecture, transit, objects, clothing and weather culturally and geographically plausible for Germany.",
    "Do not add captions, speech bubbles, UI elements, flags as decoration, readable signage, readable documents, brand logos or watermarks. Do not make it look like stock photography, 3D animation, anime or a children's cartoon."
  ].join(" ");
}

const chapters = Object.entries(JOURNEY_STORIES).sort(([a], [b]) => Number(a) - Number(b));
const missing = chapters.flatMap(([chapterId, scenes]) =>
  scenes.filter((scene) => !scene.img).map((scene) => ({ chapterId, scene }))
);
const out = [
  "# Journey — Görselsiz Sahneler İçin Görsel Üretim Promptları",
  "",
  "Toplam: **" + chapters.length + " bölüm, " + missing.length + " görselsiz sahne**.",
  "",
  "Promptlar İngilizcedir. Her görsel 16:9 yatay üretilmeli ve Suri'nin yüzü/temel görünümü bütün seri boyunca aynı tutulmalıdır.",
  ""
];

for (const [chapterId, scenes] of chapters) {
  const missingScenes = scenes.filter((scene) => !scene.img);
  if (!missingScenes.length) continue;
  out.push("## Bölüm " + chapterId, "");
  for (const scene of missingScenes) {
    const fileName = "journey-" + String(chapterId).padStart(2, "0") + "-scene-" + String(scene.n).padStart(2, "0") + ".webp";
    out.push("### Sahne " + scene.n + ": " + clean(scene.title), "", prompt(chapterId, scene), "", "Önerilen dosya adı: " + fileName, "");
  }
}

await mkdir(new URL("../docs/", import.meta.url), { recursive: true });
await writeFile(OUTPUT_PATH, out.join("\n"), "utf8");
console.log("Created prompt catalog with " + missing.length + " prompts.");
