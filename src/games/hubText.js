// Hub + classic game strings. Order: tr en es uk ar fa ku(Sorani) kmj(Kurmanji)
import { packLang } from "./labels.js";
const L = ["tr", "en", "es", "uk", "ar", "fa", "ku", "kmj"];
const X = {
  today: "Günün oyunu|Game of the day|Juego del día|Гра дня|لعبة اليوم|بازی امروز|یاریی ئەمڕۆ|Lîstika rojê",
  play: "Oyna|Play|Jugar|Грати|العب|بازی کن|یاری بکە|Bilîze",
  all: "Hepsi|All|Todos|Усі|الكل|همه|هەموو|Hemû",
  wort: "Kelime|Words|Palabras|Слова|كلمات|واژه|وشە|Peyv",
  gram: "Dilbilgisi|Grammar|Gramática|Граматика|قواعد|دستور زبان|ڕێزمان|Rêziman",
  hoer: "Dinleme|Listening|Escucha|Слухання|استماع|شنیداری|گوێگرتن|Guhdarî",
  wm: "Aynı anlama gelen kelimeyi bul|Find the word with the same meaning|Encuentra la palabra con el mismo significado|Знайди слово з тим самим значенням|جد الكلمة ذات المعنى نفسه|واژهٔ هم‌معنی را پیدا کن|وشەی هاوواتا بدۆزەرەوە|Peyva hemwate bibîne",
  aq: "der, die, das: doğru artikeli seç|der, die, das: pick the right article|der, die, das: elige el artículo|der, die, das: обери артикль|der, die, das: اختر أداة التعريف|der, die, das: حرف تعریف درست را بزن|der, die, das: ئارتیکڵی ڕاست هەڵبژێرە|der, die, das: artîkela rast hilbijêre",
  sp: "Kelimeleri doğru sıraya koy|Put the words in the right order|Pon las palabras en orden|Розстав слова по порядку|رتّب الكلمات بالترتيب الصحيح|واژه‌ها را به ترتیب درست بچین|وشەکان بە ڕیزی ڕاست دابنێ|Peyvan bixe rêza rast",
  zk: "Sayıları çöz, kelimeyi bul|Crack the numbers, find the word|Descifra los números y halla la palabra|Розгадай числа й знайди слово|حل الأرقام واعثر على الكلمة|عددها را رمزگشایی کن و واژه را بیاب|ژمارەکان شیبکەرەوە و وشەکە بدۆزەرەوە|Hejmaran çareser bike, peyvê bibîne",
  ref: "Verilen kelimenin seviyesi|Level of the given word|Nivel de la palabra dada|Рівень даного слова|مستوى الكلمة المعطاة|سطح واژهٔ داده‌شده|ئاستی وشە دراوەکە|Asta peyva dayî",
  match: "Aranan kelimenin seviyesi|Level of the word to find|Nivel de la palabra buscada|Рівень шуканого слова|مستوى الكلمة المطلوبة|سطح واژهٔ موردنظر|ئاستی وشەی داواکراو|Asta peyva ku tê gerîn",
  cat: "Kelime türü|Word type|Tipo de palabra|Частина мови|نوع الكلمة|نوع واژه|جۆری وشە|Cureyê peyvê",
  verb: "Fiil|Verb|Verbo|Дієслово|فعل|فعل|کردار|Lêker", noun: "İsim|Noun|Sustantivo|Іменник|اسم|اسم|ناو|Navdêr", adj: "Sıfat|Adjective|Adjetivo|Прикметник|صفة|صفت|ئاوەڵناو|Rengdêr",
  same: "İki seviye farklı olmalı|Choose two different levels|Elige dos niveles distintos|Обери два різні рівні|اختر مستويين مختلفين|دو سطح متفاوت انتخاب کن|دوو ئاستی جیاواز هەڵبژێرە|Du astên cuda hilbijêre",
  find: "Hangi kelime aynı anlama geliyor?|Which word means the same?|¿Qué palabra significa lo mismo?|Яке слово означає те саме?|أي كلمة تحمل المعنى نفسه؟|کدام واژه هم‌معنی است؟|کام وشە هەمان واتای هەیە؟|Kîjan peyv heman wateyê dide?",
  sndOn: "Efekt seslerini aç|Turn sound effects on|Activar efectos de sonido|Увімкнути звукові ефекти|تشغيل المؤثرات الصوتية|روشن کردن صداها|دەنگی کاریگەرییەکان بکەرەوە|Dengên efektan veke",
  sndOff: "Efekt seslerini kapat|Turn sound effects off|Desactivar efectos de sonido|Вимкнути звукові ефекти|إيقاف المؤثرات الصوتية|خاموش کردن صداها|دەنگی کاریگەرییەکان بکوژێنەرەوە|Dengên efektan bigire",
  solved: "Çözüldü|Solved|Resuelto|Розкрито|حُلّت|حل شد|شیکار بوو|Çareser bû",
  tap: "Kelimelere sırayla dokun|Tap the words in order|Toca las palabras en orden|Торкайся слів по порядку|اضغط على الكلمات بالترتيب|واژه‌ها را به ترتیب لمس کن|بە ڕیز دەست لە وشەکان بدە|Bi rêzê li peyvan bitikîne",
};
const T = Object.fromEntries(Object.entries(X).map(([k, v]) => [k, v.split("|")]));
export const hubT = (lang) => { const i = Math.max(0, L.indexOf(packLang(lang))); return (k) => (T[k] ? T[k][i] : k); };
export const HUB_KEYS = T;
