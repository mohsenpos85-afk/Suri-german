// Payments — one place that decides HOW a purchase happens.
//  · Native app (Capacitor, iOS/Android): store billing is mandatory for digital goods → RevenueCat / StoreKit / Play Billing
//  · Web / PWA: Stripe Checkout (Apple Pay & Google Pay appear automatically there)
// Nothing is charged until the keys below exist; until then purchase() answers { ok:false, reason:"not_configured" }.
export const PLANS = [
  { id: "monthly",  price: 5.99,  per: "month" },
  { id: "yearly",   price: 39.99, per: "year", best: true, trialDays: 7 },
  { id: "lifetime", price: 89.99, per: "once" },
];
export function platform() {
  try { const c = window.Capacitor; if (c?.getPlatform) { const p = c.getPlatform(); if (p === "ios" || p === "android") return p; } } catch { /* */ }
  try { const ua = navigator.userAgent || ""; if (/iPhone|iPad|iPod/i.test(ua)) return "ios-web"; if (/Android/i.test(ua)) return "android-web"; } catch { /* */ }
  return "web";
}
const isNative = () => { const p = platform(); return p === "ios" || p === "android"; };
export async function purchase(planId) {
  try {
    if (isNative()) {
      const P = window.Capacitor?.Plugins?.Purchases; // RevenueCat plugin (add @revenuecat/purchases-capacitor + public SDK key)
      if (!P) return { ok: false, reason: "not_configured" };
      const off = await P.getOfferings(); const pkg = off?.current?.availablePackages?.find((x) => x.identifier === `$rc_${planId}` || x.identifier === planId);
      if (!pkg) return { ok: false, reason: "not_configured" };
      const r = await P.purchasePackage({ aPackage: pkg });
      return { ok: !!r?.customerInfo?.entitlements?.active?.pro, reason: "done" };
    }
    const url = import.meta.env.VITE_CHECKOUT_URL; // serverless endpoint that creates a Stripe Checkout session and returns { url }
    if (!url) return { ok: false, reason: "not_configured" };
    const res = await fetch(url, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ plan: planId }) });
    const j = await res.json(); if (j?.url) { window.location.href = j.url; return { ok: true, reason: "redirect" }; }
    return { ok: false, reason: "error" };
  } catch { return { ok: false, reason: "error" }; }
}
