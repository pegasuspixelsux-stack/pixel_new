import { loadFont } from "@remotion/google-fonts/Inter";

// Inter in the weights the type scale uses (regular body, semibold titles, bold headlines).
export const { fontFamily } = loadFont("normal", { weights: ["400", "500", "600", "700", "800"], subsets: ["latin"] });

// Same palette as the Merkado B2B page (app/globals.css .theme-merkado-b2b): dark green base, cyan accent.
export const colors = {
  bg: "#061a12",
  glowTopLeft: "rgba(56, 176, 112, 0.55)",
  glowBottomRight: "rgba(126, 214, 152, 0.35)",
  text: "#f2fbf5",
  textMuted: "rgba(242, 251, 245, 0.72)",
  accent: "#66ffff",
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
