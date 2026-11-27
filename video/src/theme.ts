import { loadFont } from "@remotion/google-fonts/Inter";

// Inter in the weights the type scale uses (regular body, semibold titles, bold headlines).
export const { fontFamily } = loadFont("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });

// Page palettes, one per video. Components read them through CSS variables (var(--p-...)), set on each
// composition's root with paletteVars(), so both promos share the same components.
export const palettes = {
  // Merkado B2B page (app/globals.css .theme-merkado-b2b): dark green base, cyan accent.
  b2b: {
    bg: "#061a12", glowA: "rgba(56, 176, 112, 0.55)", glowA2: "rgba(30, 112, 72, 0.2)", glowB: "rgba(126, 214, 152, 0.35)", glowB2: "rgba(62, 150, 96, 0.14)",
    center: "rgba(3, 16, 10, 0.75)", center2: "rgba(3, 16, 10, 0.4)", text: "#f2fbf5", textMuted: "rgba(242, 251, 245, 0.72)", accent: "#66ffff", accentRgb: "102, 255, 255",
  },
  // Merkado page (app/globals.css .theme-merkado): dark wine / bordo base, warm cream accent.
  retail: {
    bg: "#1a0609", glowA: "rgba(168, 38, 60, 0.55)", glowA2: "rgba(110, 22, 38, 0.24)", glowB: "rgba(214, 96, 110, 0.32)", glowB2: "rgba(150, 50, 64, 0.15)",
    center: "rgba(18, 3, 6, 0.85)", center2: "rgba(18, 3, 6, 0.5)", text: "#fdf2f3", textMuted: "rgba(253, 242, 243, 0.74)", accent: "#ffd2b8", accentRgb: "255, 210, 184",
  },
  // Dealio page (app/globals.css .theme-dealio): black base, deep blue glows, orange accent.
  dealio: {
    bg: "#04060b", glowA: "rgba(30, 90, 220, 0.5)", glowA2: "rgba(18, 50, 140, 0.22)", glowB: "rgba(60, 140, 255, 0.3)", glowB2: "rgba(30, 80, 180, 0.14)",
    center: "rgba(2, 3, 7, 0.9)", center2: "rgba(2, 3, 7, 0.55)", text: "#f4f6fa", textMuted: "rgba(244, 246, 250, 0.74)", accent: "#ff8a3d", accentRgb: "255, 138, 61",
  },
  // Oikos page (app/globals.css .theme-oikos): warm charcoal base, stone glows, champagne-gold accent.
  oikos: {
    bg: "#121214", glowA: "rgba(150, 132, 104, 0.45)", glowA2: "rgba(96, 84, 66, 0.2)", glowB: "rgba(214, 186, 130, 0.28)", glowB2: "rgba(140, 118, 80, 0.12)",
    center: "rgba(10, 10, 12, 0.88)", center2: "rgba(10, 10, 12, 0.5)", text: "#f5f2ec", textMuted: "rgba(245, 242, 236, 0.74)", accent: "#e6c88a", accentRgb: "230, 200, 138",
  },
  // Nostos page (app/globals.css .theme-nostos): the only light palette. Ivory base, turquoise and coral corner
  // glows, dark ink text, deep teal accent with white text on it.
  nostos: {
    bg: "#fbf7ef", glowA: "rgba(120, 206, 214, 0.5)", glowA2: "rgba(150, 216, 222, 0.18)", glowB: "rgba(244, 170, 140, 0.4)", glowB2: "rgba(246, 196, 170, 0.16)",
    center: "rgba(251, 247, 239, 0.6)", center2: "rgba(251, 247, 239, 0.25)", text: "#14232b", textMuted: "rgba(20, 35, 43, 0.72)", accent: "#0f7c87", accentRgb: "15, 124, 135",
    onAccent: "#ffffff", line: "rgba(20, 35, 43, 0.25)",
  },
} as const;
export type Palette = (typeof palettes)[keyof typeof palettes];

/** CSS variables for a palette; put them on the composition root. */
export const paletteVars = (p: Palette) =>
  ({
    "--p-bg": p.bg, "--p-glow-a": p.glowA, "--p-glow-a2": p.glowA2, "--p-glow-b": p.glowB, "--p-glow-b2": p.glowB2,
    "--p-center": p.center, "--p-center2": p.center2, "--p-text": p.text, "--p-text-muted": p.textMuted, "--p-accent": p.accent, "--p-accent-rgb": p.accentRgb,
    // Optional: text on the accent (default the app ink) and outline color for chips (default white 30%).
    "--p-on-accent": "onAccent" in p ? p.onAccent : "#161320", "--p-line": "line" in p ? p.line : "rgba(255,255,255,0.3)",
  }) as React.CSSProperties;

/** Accent with alpha, from the palette's RGB triplet (works inside any CSS color). */
export const accentA = (alpha: number) => `rgba(var(--p-accent-rgb), ${alpha})`;

// Colors used by components: page colors come from the active palette; the in-app UI neutrals are shared.
export const colors = {
  bg: "var(--p-bg)",
  text: "var(--p-text)",
  textMuted: "var(--p-text-muted)",
  accent: "var(--p-accent)",
  ink: "#161320",
  inkMuted: "#6b6878",
  line: "#e9e8ef",
  soft: "#f4f5f7",
  brand: "#2f9e4f",
  ok: "#16a34a",
  okSoft: "#dcfce7",
} as const;

// Type scale: the site's HIG-style roles, scaled up for a 1080px-wide vertical frame.
export const type = {
  hero: { fontSize: 84, lineHeight: 1.08, letterSpacing: "-0.025em", fontWeight: 700 },
  title: { fontSize: 68, lineHeight: 1.12, letterSpacing: "-0.02em", fontWeight: 700 },
  body: { fontSize: 38, lineHeight: 1.4, letterSpacing: "-0.01em", fontWeight: 400 },
  caption: { fontSize: 28, lineHeight: 1.3, letterSpacing: "0.16em", fontWeight: 600, textTransform: "uppercase" as const },
} as const;

// Layout: 1080x1920. Text stays inside the safe area (clear of the top/bottom UI social apps overlay); mockups are
// allowed further down, to `visualBottom` px above the bottom edge, so they can be as large as possible.
export const layout = { width: 1080, height: 1920, sidePadding: 96, safeTop: 150, safeBottom: 260, visualBottom: 40, gap: 44, visualSide: 40 } as const;

/** Largest scale for a mockup of `w` x `h` px placed under a text block `textHeight` px tall. */
export const fitScale = (textHeight: number, w: number, h: number) =>
  Math.min((layout.height - layout.visualBottom - layout.safeTop - textHeight - layout.gap) / h, (layout.width - 2 * layout.visualSide) / w);
export const fps = 30;
