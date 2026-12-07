// Suri design tokens. Values live in src/theme.css (CSS variables) so a level can re-theme the whole app.
export const R = { sm: 12, md: 16, lg: 24, pill: 999 };
export const FS = { xs: 12, sm: 14, md: 16, lg: 20, xl: 28 };
export const SH = {
  card: "var(--sh-card)",
  lift: "var(--sh-lift)",
  dark: "var(--sh-dark)",
  press: "var(--sh-press)",
  glow: "0 8px 22px -4px color-mix(in srgb, var(--acc) 55%, transparent)",
};
export const COLOR = {
  primary: "var(--acc-btn)", primaryDk: "var(--acc-dk)", tint: "var(--acc-lt)",
  accent: "var(--acc)", accentDk: "var(--acc-dk)",
  ink: "var(--ink)", muted: "var(--muted)", line: "var(--line)", bg: "var(--page)",
};

// Shared card shell: raised, mat blue-grey surface lit from the top-left.
export const CARD = { background: "var(--surface)", borderRadius: 24, boxShadow: "var(--sh-card)" };

// Append a hex alpha ("22") to a colour; works for CSS variables too.
export const A = (c, hh) => (typeof c === "string" && c.startsWith("var("))
  ? `color-mix(in srgb, ${c} ${Math.round(parseInt(hh, 16) / 255 * 100)}%, transparent)`
  : c + hh;

// Per-level accent families (main / light surface / dark tone), shared with theme.css.
export const LEVEL_PALETTE = {
  A1: { acc: "#FF6B1A", lt: "#FFE2D1", dk: "#A33C00" },
  A2: { acc: "#FF5A0F", lt: "#FFDCC8", dk: "#9A3300" },
  B1: { acc: "#FFC800", lt: "#FFF0B3", dk: "#7A5C00" },
  B2: { acc: "#FFBE00", lt: "#FFEBA6", dk: "#735500" },
  C1: { acc: "#E5342B", lt: "#FDDCD9", dk: "#8E120C" },
  C2: { acc: "#E5002B", lt: "#FFD8DF", dk: "#86001B" },
};

// Re-theme the whole app for one CEFR level (sets <html data-level>).
// Levels no longer re-theme the whole app: only content inside a [data-lv] wrapper uses the level palette.
export function setThemeLevel() { /* kept for compatibility */ }
