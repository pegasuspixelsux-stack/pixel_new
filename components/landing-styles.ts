// Class strings shared by the service/project landing pages (ProjectLanding, ProjectDetail), so they stay in sync.

export const glass = "border border-fg/15 bg-fg/[0.05] md:backdrop-blur-md";
// Frame behind product mockups (hero, feature rows, flow simulator): the same dark surface as the pillar cards,
// so transparent mockups sit on one consistent background.
export const mockupFrame = "rounded-2xl border border-fg/15 bg-surface";
export const eyebrow = "text-xs font-medium tracking-[0.18em] text-accent uppercase";
export const h2 = "font-inter-display text-3xl leading-tight font-medium tracking-[-0.03em] md:text-5xl";

// Type roles for the product landings, after the Apple HIG scale (Title 2/3, Body 17, Subheadline 15, Caption 12),
// mobile -> desktop. Titles use Inter Display at weight 500 (the only cut loaded); text uses the site sans (Geist).
export const figure = "font-inter-display font-medium leading-none tracking-[-0.03em]"; // add a size: stats, step numbers
export const title2 = "font-inter-display text-[1.375rem] leading-tight font-medium tracking-[-0.02em] lg:text-[1.75rem]"; // 22 -> 28px
export const title3 = "font-inter-display text-xl leading-snug font-medium tracking-[-0.02em] lg:text-[1.375rem]"; // 20 -> 22px
export const lead = "text-[1.0625rem] leading-relaxed md:text-xl"; // 17 -> 20px: hero and section intros
export const body = "text-[1.0625rem] leading-relaxed"; // 17px
export const subhead = "text-[0.9375rem] leading-relaxed"; // 15px: secondary text, narrow cards, tab labels
export const caption = "text-xs font-medium tracking-wider uppercase"; // 12px: chips and table headers
// Same hover as the home page boxes: accent border, glow and a small lift (also on touch, via LitCard).
export const cardHover =
  "transition-[border-color,box-shadow,transform] duration-300 ease-out motion-safe:lit:-translate-y-1 lit:border-accent/70 lit:shadow-[0_0_35px_var(--accent-glow)]";
export const ctaButton =
  "inline-flex items-center gap-2 rounded-full bg-accent px-8 py-4 text-sm font-semibold text-canvas transition-[background-color,box-shadow,transform] duration-300 ease-out hover:bg-accent/90 hover:shadow-[0_0_40px_var(--accent-glow)] active:scale-[0.97]";
export const secondaryButton =
  "inline-flex items-center gap-2 rounded-full border border-fg/40 px-8 py-4 text-sm font-semibold transition-[background-color,transform] duration-200 ease-out hover:bg-fg/5 active:scale-[0.97]";
