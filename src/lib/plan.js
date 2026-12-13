// Plan / entitlement. For now: A1 is free, every other level needs the Pro plan.
// Pro is a local flag until real payments exist (open the app once with ?pro=1 to switch it on, ?pro=0 to switch it off).
const KEY = "suri_plan";
export const FREE_LEVELS = ["A1"];
export function isPro() {
  try {
    const q = new URLSearchParams(window.location.search).get("pro");
    if (q === "1") localStorage.setItem(KEY, "pro");
    if (q === "0") localStorage.removeItem(KEY);
    return localStorage.getItem(KEY) === "pro";
  } catch { return false; }
}
export const isLevelOpen = (id) => !id || FREE_LEVELS.includes(id) || isPro();
export const UP = {
  tr: { t: "Pro ile açılır", s: "A1 ücretsiz. A2'den C2'ye kadar tüm seviyeler Pro planında.", b: "Pro'ya geç", soon: "Ödeme yakında açılacak.", back: "Geri" },
  en: { t: "Unlocked with Pro", s: "A1 is free. Levels A2 to C2 are part of the Pro plan.", b: "Go Pro", soon: "Payments open soon.", back: "Back" },
  es: { t: "Se abre con Pro", s: "A1 es gratis. Los niveles A2 a C2 forman parte del plan Pro.", b: "Pasar a Pro", soon: "Los pagos se abrirán pronto.", back: "Atrás" },
  uk: { t: "Відкривається з Pro", s: "A1 безкоштовний. Рівні A2–C2 входять до плану Pro.", b: "Перейти на Pro", soon: "Оплата скоро відкриється.", back: "Назад" },
  ar: { t: "يُفتح مع Pro", s: "المستوى A1 مجاني. المستويات من A2 إلى C2 ضمن خطة Pro.", b: "الترقية إلى Pro", soon: "الدفع سيتوفر قريبًا.", back: "رجوع" },
  fa: { t: "با Pro باز می‌شود", s: "سطح A1 رایگان است. سطح‌های A2 تا C2 در طرح Pro هستند.", b: "ارتقا به Pro", soon: "پرداخت به‌زودی فعال می‌شود.", back: "بازگشت" },
  ku: { t: "بە Pro دەکرێتەوە", s: "A1 بێبەرامبەرە. ئاستەکانی A2 تا C2 لە پلانی Pro دان.", b: "بڕۆ بۆ Pro", soon: "پارەدان بەم زووانە دەکرێتەوە.", back: "گەڕانەوە" },
};

// Paywall texts: plan names, labels and pay-button wording
export const PW = {
  tr: { head: "Suri Pro", sub: "A2'den C2'ye tüm seviyeler, günlük plan ve kelimeler", monthly: "Aylık", yearly: "Yıllık", lifetime: "Tek seferlik", perMonth: "/ay", perYear: "/yıl", once: "bir kez", best: "En iyi fiyat", trial: "7 gün ücretsiz", save: "%44 tasarruf", approx: "ayda", apple: "Apple Pay ile öde", google: "Google Play ile öde", card: "Kartla öde", soon: "Ödeme yakında açılacak.", err: "Ödeme tamamlanamadı. Tekrar dene.", restore: "Satın almayı geri yükle", terms: "İstediğin zaman iptal edebilirsin.", feats: ["A2–C2 tüm dersler ve sınavlar", "Günlük bölüm ve günün kelimesi tüm seviyelerde", "Your Journey 60 bölümün tamamı"] },
  en: { head: "Suri Pro", sub: "All levels A2 to C2, daily plan and words", monthly: "Monthly", yearly: "Yearly", lifetime: "Lifetime", perMonth: "/mo", perYear: "/yr", once: "one time", best: "Best value", trial: "7 days free", save: "Save 44%", approx: "per month", apple: "Pay with Apple Pay", google: "Pay with Google Play", card: "Pay by card", soon: "Payments open soon.", err: "Payment failed. Try again.", restore: "Restore purchase", terms: "Cancel any time.", feats: ["All A2–C2 lessons and exams", "Daily plan and word of the day at every level", "All 60 chapters of Your Journey"] },
  es: { head: "Suri Pro", sub: "Todos los niveles A2 a C2, plan diario y palabras", monthly: "Mensual", yearly: "Anual", lifetime: "Pago único", perMonth: "/mes", perYear: "/año", once: "una vez", best: "Mejor precio", trial: "7 días gratis", save: "Ahorra 44%", approx: "al mes", apple: "Pagar con Apple Pay", google: "Pagar con Google Play", card: "Pagar con tarjeta", soon: "Los pagos se abrirán pronto.", err: "El pago falló. Inténtalo de nuevo.", restore: "Restaurar compra", terms: "Cancela cuando quieras.", feats: ["Todas las lecciones y exámenes A2–C2", "Plan diario y palabra del día en todos los niveles", "Los 60 capítulos de Your Journey"] },
  uk: { head: "Suri Pro", sub: "Усі рівні A2–C2, щоденний план і слова", monthly: "Щомісяця", yearly: "Щороку", lifetime: "Одноразово", perMonth: "/міс", perYear: "/рік", once: "раз", best: "Найкраща ціна", trial: "7 днів безкоштовно", save: "Економія 44%", approx: "на місяць", apple: "Сплатити через Apple Pay", google: "Сплатити через Google Play", card: "Сплатити карткою", soon: "Оплата скоро відкриється.", err: "Оплата не пройшла. Спробуй ще раз.", restore: "Відновити покупку", terms: "Скасувати можна будь-коли.", feats: ["Усі уроки та іспити A2–C2", "Щоденний план і слово дня на всіх рівнях", "Усі 60 розділів Your Journey"] },
  ar: { head: "Suri Pro", sub: "كل المستويات من A2 إلى C2 والخطة اليومية والكلمات", monthly: "شهري", yearly: "سنوي", lifetime: "مرة واحدة", perMonth: "/شهر", perYear: "/سنة", once: "مرة واحدة", best: "أفضل سعر", trial: "7 أيام مجانًا", save: "وفّر 44%", approx: "شهريًا", apple: "ادفع عبر Apple Pay", google: "ادفع عبر Google Play", card: "ادفع بالبطاقة", soon: "الدفع سيتوفر قريبًا.", err: "فشلت عملية الدفع. حاول مجددًا.", restore: "استعادة الشراء", terms: "يمكنك الإلغاء في أي وقت.", feats: ["كل دروس واختبارات A2–C2", "الخطة اليومية وكلمة اليوم في كل المستويات", "كل الفصول الـ60 في Your Journey"] },
  fa: { head: "Suri Pro", sub: "همهٔ سطح‌های A2 تا C2، برنامهٔ روزانه و واژه‌ها", monthly: "ماهانه", yearly: "سالانه", lifetime: "یک‌بار", perMonth: "/ماه", perYear: "/سال", once: "یک بار", best: "بهترین قیمت", trial: "۷ روز رایگان", save: "۴۴٪ صرفه‌جویی", approx: "در ماه", apple: "پرداخت با Apple Pay", google: "پرداخت با Google Play", card: "پرداخت با کارت", soon: "پرداخت به‌زودی فعال می‌شود.", err: "پرداخت انجام نشد. دوباره تلاش کن.", restore: "بازیابی خرید", terms: "هر زمان می‌توانی لغو کنی.", feats: ["همهٔ درس‌ها و آزمون‌های A2–C2", "برنامهٔ روزانه و واژهٔ روز در همهٔ سطح‌ها", "هر ۶۰ فصل Your Journey"] },
  ku: { head: "Suri Pro", sub: "هەموو ئاستەکانی A2 تا C2، پلانی ڕۆژانە و وشەکان", monthly: "مانگانە", yearly: "ساڵانە", lifetime: "یەک جار", perMonth: "/مانگ", perYear: "/ساڵ", once: "یەک جار", best: "باشترین نرخ", trial: "٧ ڕۆژ بێبەرامبەر", save: "٪٤٤ کەمتر", approx: "مانگانە", apple: "پارەدان بە Apple Pay", google: "پارەدان بە Google Play", card: "پارەدان بە کارت", soon: "پارەدان بەم زووانە دەکرێتەوە.", err: "پارەدان سەرکەوتوو نەبوو. دووبارە هەوڵبدەوە.", restore: "گەڕاندنەوەی کڕین", terms: "هەر کاتێک دەتوانیت هەڵیبوەشێنیتەوە.", feats: ["هەموو وانە و تاقیکردنەوەکانی A2–C2", "پلانی ڕۆژانە و وشەی ڕۆژ لە هەموو ئاستەکان", "هەر ٦٠ بەشەکەی Your Journey"] },
};
