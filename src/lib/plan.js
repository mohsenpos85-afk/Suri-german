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
