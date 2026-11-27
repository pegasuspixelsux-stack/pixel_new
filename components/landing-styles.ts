// Class strings shared by the service/project landing pages (ProjectLanding, ProjectDetail), so they stay in sync.

export const glass = "border border-fg/15 bg-fg/[0.05] md:backdrop-blur-md";
// Frame behind product mockups (hero, feature rows, flow simulator): the same dark surface as the pillar cards,
// so transparent mockups sit on one consistent background.
export const mockupFrame = "rounded-2xl border border-fg/15 bg-surface";
// Type roles live in app/globals.css (t-h1 ... t-caption); these names map the landing components onto them.
export const eyebrow = "t-caption font-medium tracking-[0.18em] text-accent uppercase";
export const h2 = "t-h2";

// Role aliases used by ProductLanding and FlowSimulator.
export const figure = "font-inter-display font-semibold leading-none tracking-[-0.025em]"; // add a size: stats, step numbers
export const title2 = "t-h3"; // block subtitles: simulator panel, objection highlight
export const title3 = "t-title"; // card, step and FAQ titles
export const lead = "t-body"; // hero and section intros (body size; the brief has no separate lead size)
export const body = "t-body"; // paragraphs and answers
export const subhead = "t-small"; // list items, table cells, secondary text, tab labels
export const caption = "t-caption font-medium tracking-wider uppercase"; // chips and table headers
// Same hover as the home page boxes: accent border, glow and a small lift (also on touch, via LitCard).
export const cardHover =
  "transition-[border-color,box-shadow,transform] duration-300 ease-out motion-safe:lit:-translate-y-1 lit:border-accent/70 lit:shadow-[0_0_35px_var(--accent-glow)]";
export const ctaButton =
  "inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 t-small font-semibold text-canvas transition-[background-color,box-shadow,transform] duration-300 ease-out hover:bg-accent/90 hover:shadow-[0_0_40px_var(--accent-glow)] active:scale-[0.97]";
export const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-fg/40 px-8 py-4 t-small font-semibold transition-[background-color,transform] duration-200 ease-out hover:bg-fg/5 active:scale-[0.97]";
