// Strings for the polish layer. Order: tr en es uk ar fa ku(Sorani) kmr(Kurmanji)
import { kuDialect } from "../data/kuDialects.js";
const L = ["tr", "en", "es", "uk", "ar", "fa", "ku"];
const X = {
  streakT: "{n} günlük seri|{n}-day streak|Racha de {n} días|Серія: {n} дн.|سلسلة {n} أيام|زنجیرهٔ {n} روزه|زنجیرەی {n} ڕۆژ|Rêzika {n} rojan",
  streakS: "Bugün de buradasın. Her gün biraz, sonunda çok.|You are here again today. A little every day adds up.|Hoy también estás aquí. Un poco cada día suma mucho.|Ти знову тут. Щодня потроху, і буде багато.|أنت هنا اليوم أيضًا. قليل كل يوم يصنع الكثير.|امروز هم اینجایی. هر روز کمی، در آخر زیاد.|ئەمڕۆش لێرەیت. هەموو ڕۆژێک کەمێک، لە کۆتاییدا زۆر.|Tu îro jî li vir î. Her roj hinekî, di dawiyê de gelek.",
  streakBest: "En uzun serin: {n} gün|Your longest streak: {n} days|Tu mejor racha: {n} días|Найдовша серія: {n} дн.|أطول سلسلة: {n} أيام|بلندترین زنجیره: {n} روز|درێژترین زنجیرە: {n} ڕۆژ|Rêzika te ya herî dirêj: {n} roj",
  go: "Devam|Continue|Continuar|Далі|متابعة|ادامه|بەردەوامبە|Berdewam",
  favGo: "Kelimelere git|Go to the words|Ir a las palabras|До слів|اذهب إلى الكلمات|برو به واژه‌ها|بڕۆ بۆ وشەکان|Biçe peyvan",
  start: "Başla|Start|Empezar|Почати|ابدأ|شروع|دەست پێبکە|Dest pê bike",
  hi: "Merhaba! Ben yapay zekâ Almanca öğretmeninim. Kelime, cümle, dilbilgisi ya da serbest konuşma: ne istersen yaz, başlayalım.|Hello! I am your AI German teacher. Words, sentences, grammar or just a chat: write anything and we will start.|¡Hola! Soy tu profesor de alemán con IA. Palabras, frases, gramática o charla libre: escribe lo que quieras y empezamos.|Привіт! Я твій ШІ-вчитель німецької. Слова, речення, граматика чи вільна розмова: пиши що завгодно, і почнемо.|مرحبًا! أنا معلم الألمانية بالذكاء الاصطناعي. كلمات أو جمل أو قواعد أو محادثة حرة: اكتب ما تريد ولنبدأ.|سلام! من معلم آلمانی هوش مصنوعی تو هستم. واژه، جمله، دستور زبان یا گفتگوی آزاد: هر چه می‌خواهی بنویس تا شروع کنیم.|سڵاو! من مامۆستای ئەڵمانی زیرەکی دەستکردم. وشە، ڕستە، ڕێزمان یان قسەی ئازاد: چیت دەوێت بینووسە، با دەست پێبکەین.|Silav! Ez mamosteyê te yê almanî yê AI me. Peyv, hevok, rêziman an axaftina azad: çi dixwazî binivîse, em dest pê bikin.",
};
const T = Object.fromEntries(Object.entries(X).map(([k, v]) => [k, v.split("|")]));
export const PT = T;
export const pcol = (lang) => (lang === "ku" && kuDialect() === "kurmanji" ? 7 : Math.max(0, L.indexOf(lang) < 0 ? 1 : L.indexOf(lang)));
export const pt = (lang, k, v = {}) => T[k][pcol(lang)].replace(/\{(\w)\}/g, (_, x) => v[x]);
export const pdir = (lang) => (pcol(lang) >= 4 && pcol(lang) <= 6 ? "rtl" : "ltr");
// language name used in the AI teacher's instructions
export const NAT = ["Turkish", "English", "Spanish", "Ukrainian", "Arabic", "Persian", "Sorani Kurdish (Arabic script)", "Kurmanji Kurdish (Latin script)"];
