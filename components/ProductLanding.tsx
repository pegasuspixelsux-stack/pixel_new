import Image from "next/image";
import type { LucideIcon } from "lucide-react";
import { ArrowRight, Check, Plus } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import CtaBanner from "@/components/CtaBanner";
import Contact from "@/components/Contact";
import Reveal from "@/components/Reveal";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import FlowSimulator, { type FlowSimulatorTab } from "@/components/FlowSimulator";
import VideoButton from "@/components/VideoButton";
import LitCard from "@/components/LitCard";
import { body, caption, cardHover, ctaButton, eyebrow, figure, glass, h2, lead, mockupFrame, secondaryButton, subhead, title2, title3 } from "@/components/landing-styles";

export interface ProductLandingContent {
  eyebrow: string;
  /** Optional product name shown as the first line of the h1, in the accent color. */
  brand?: string;
  headline: string;
  subheadline: string;
  heroPlaceholder: string;
  /** Optional real hero image in /public. When set it replaces the placeholder (the placeholder text is then its alt text). */
  heroImage?: string;
  pillars: { icon: LucideIcon; title: string; text: string; placeholder: string; /** Optional real screenshot in /public that replaces the placeholder. */ image?: string; /** Extra classes for the image, e.g. a scale or translate to reframe it. */ imageClassName?: string; /** From lg, stack the mockup above the text instead of placing them side by side. */ stacked?: boolean }[];
  /** Optional 4:3 image in /public per feature; it replaces the placeholder (the placeholder text is then its alt text). */
  features: { id: string; eyebrow: string; title: string; items: string[]; placeholder: string; image?: string; reverse: boolean }[];
  workflowTitle: string;
  /** Optional eyebrow and subtitle for the "Cómo funciona" section (default eyebrow: "Cómo funciona"). */
  workflowEyebrow?: string;
  workflowSubtitle?: string;
  /** Steps may carry a role chip and labelled detail lines (e.g. Estado / Acción / Resultado). */
  /** An empty list hides the "Cómo funciona" section. */
  steps: { title: string; text: string; role?: string; details?: { label: string; text: string }[] }[];
  /** Second hero button (default: "Ver Cómo Funciona" to #como-funciona). External links open in a new tab. */
  /** `video`: MP4 path; on phones the button plays it full screen on the page (VideoButton), on desktop it links to `href`. */
  secondaryCta?: { label: string; href: string; external?: boolean; video?: string };
  matrix: { problem: string; result: string }[];
  cta: { heading: string; body: string; label: string; /** Optional micro-copy under the buttons. */ note?: string };
  /** Optional class from globals.css (e.g. "theme-oikos") that fixes the page's palette. */
  themeClass?: string;
  /** Use the desktop pillar card layout (text left / mockup right, stacked panel card) at every screen size. */
  desktopCards?: boolean;
  /** Dark blue boxes with white text for the "Cómo funciona" steps. */
  navySteps?: boolean;
  /** Hero in one column at every size: centered text on top, visual below. */
  stackedHero?: boolean;
  /** Render the "Cómo funciona" section right below the hero instead of after the features. */
  workflowFirst?: boolean;
  /** Pillar cards in the dark warm palette (rust-brown, white text, lemon icons) instead of white cards with black text. */
  warmPillars?: boolean;
  /** Show hero, feature and simulator images without the framed box (for transparent mockups). */
  framelessMockups?: boolean;
  /** Hero fills the viewport below the sticky navbar with its content vertically centered; the stats move to a band below it. */
  fullHeightHero?: boolean;
  /** No cards or panels: steps, pillars, benefits, FAQ, simulator and table sit directly on the page (text and images only). */
  boxless?: boolean;
  /** Closing CTA banner palette: "warm" (default, dark plum) or "theme" (the page theme's --cta-bg / --cta-fg). */
  ctaTone?: "warm" | "theme";
  /** Optional examples row (rendered right after the benefits): one phone mockup per line of business, with a caption. */
  examples?: { eyebrow: string; title: string; subtitle?: string; items: { image: string; alt: string; title: string; text: string }[] };
  /** Optional grid of other business types (photo, name, example items), rendered right after the examples. */
  categories?: { eyebrow: string; title: string; subtitle?: string; items: { image: string; alt: string; title: string; text: string }[] };
  /** Optional two-column objection-handling section, rendered right after the workflow section. */
  /** Optional benefits grid, rendered just before the value matrix. */
  benefits?: { eyebrow: string; title: string; subtitle?: string; items: { icon: LucideIcon; title: string; text: string }[] };
  /** Optional interactive tabbed simulator, rendered just before the value matrix (after the benefits). */
  simulator?: { eyebrow: string; title: string; subtitle: string; tabs: FlowSimulatorTab[] };
  /** Optional FAQ accordion, rendered between the value matrix and the final CTA. */
  faq?: { eyebrow: string; title: string; items: { q: string; a: string }[] };
  objection?: { eyebrow: string; title: string; highlight: string; text: string };
  /** Optional highlighted stats shown at the bottom of the hero. */
  stats?: { value: string; text: string }[];
}

const container = "mx-auto w-full max-w-[1440px] px-6 lg:px-16";
const section = "border-t border-fg/10 py-16 md:py-24 lg:py-32";

export default function ProductLanding({ content }: { content: ProductLandingContent }) {
  const { pillars, features, steps, matrix } = content;
  const d = content.desktopCards === true;
  const navy = content.navySteps === true;
  const sh = content.stackedHero === true;
  const workflowFirst = content.workflowFirst === true;
  const warm = content.warmPillars === true;
  const frameless = content.framelessMockups === true;
  const frame = frameless ? "" : mockupFrame;
  const full = content.fullHeightHero === true;
  const boxless = content.boxless === true;
  // Card chrome (rounded glass box with padding and hover glow), or nothing when the page is boxless.
  const card = boxless ? "" : `rounded-2xl p-6 lg:p-8 ${glass} ${cardHover}`;
  const cell = boxless ? "py-4 pr-6 lg:py-5" : "px-5 py-4 lg:px-8 lg:py-5";
  // Hero stats: inside the hero grid, or in their own band below a full-height hero.
  const statsList = content.stats && (
    <dl className={`grid gap-8 border-t border-fg/10 pt-10 sm:grid-cols-3 sm:gap-6 ${sh ? "text-center" : "lg:col-span-2"}`}>
      {content.stats.map(({ value, text }) => (
        <div key={value} className="flex flex-col gap-2">
          <dt className={`${figure} text-[1.75rem] text-accent md:text-[2.25rem]`}>{value}</dt>
          <dd className={`max-w-xs ${subhead} text-fg/70 ${sh ? "mx-auto" : ""}`}>{text}</dd>
        </div>
      ))}
    </dl>
  );
  const objection = content.objection && (
    <Reveal>
      <section className={section}>
        <div className={`${container} grid items-start gap-8 lg:grid-cols-2 lg:gap-16`}>
          <div className="flex flex-col gap-4">
            <span className={eyebrow}>{content.objection.eyebrow}</span>
            <h2 className={h2}>{content.objection.title}</h2>
          </div>
          <div className="flex flex-col gap-6">
            <p className={`${title2} text-accent`}>{content.objection.highlight}</p>
            <p className={`${body} text-fg/70`}>{content.objection.text}</p>
          </div>
        </div>
      </section>
    </Reveal>
  );
  const benefits = content.benefits && (
    <Reveal>
      <section className={section}>
        <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
          <div className="flex max-w-3xl flex-col gap-4">
            <span className={eyebrow}>{content.benefits.eyebrow}</span>
            <h2 className={h2}>{content.benefits.title}</h2>
            {content.benefits.subtitle && <p className={`max-w-2xl ${lead} text-fg/70`}>{content.benefits.subtitle}</p>}
          </div>
          {/* 6-column grid: five items = three cards then two wider ones; any other count = three per row. */}
          <ul className={`grid grid-cols-1 gap-6 md:grid-cols-6 lg:gap-8 ${boxless ? "gap-y-10 lg:gap-y-14" : ""}`}>
            {content.benefits.items.map(({ icon: Icon, title, text }, i, all) => (
              <LitCard as="li" key={title} className={`flex flex-col gap-4 ${all.length === 5 && i >= 3 ? "md:col-span-3" : "md:col-span-2"} ${card}`}>
                <Icon size={28} aria-hidden className="text-accent" />
                <h3 className={title3}>{title}</h3>
                <p className={`${body} text-fg/70`}>{text}</p>
              </LitCard>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
  const examples = content.examples && (
    <Reveal>
      <section className={section}>
        <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
          <div className="flex max-w-3xl flex-col gap-4">
            <span className={eyebrow}>{content.examples.eyebrow}</span>
            <h2 className={h2}>{content.examples.title}</h2>
            {content.examples.subtitle && <p className={`max-w-2xl ${lead} text-fg/70`}>{content.examples.subtitle}</p>}
          </div>
          {/* One row: three phones side by side from md; on phones the row scrolls sideways (snap) instead of stacking. */}
          <ul className="-mx-6 flex snap-x snap-mandatory gap-6 overflow-x-auto px-6 pb-2 md:mx-0 md:grid md:grid-cols-3 md:overflow-visible md:px-0 md:pb-0 lg:gap-8">
            {content.examples.items.map(({ image, alt, title, text }) => (
              <li key={title} className="flex w-[66%] shrink-0 snap-center flex-col items-center gap-4 text-center md:w-auto">
                {/* Phones capped at 18rem wide (about 36rem tall) so the row reads as a set of examples, not full-size screens. */}
                <div className="relative aspect-[240/478] w-full max-w-[18rem]">
                  <Image src={image} alt={alt} fill sizes="(min-width: 768px) 18rem, 66vw" className="object-contain object-top" />
                </div>
                <div className="flex max-w-[18rem] flex-col gap-1">
                  <h3 className={title3}>{title}</h3>
                  <p className={`${subhead} text-fg/70`}>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
  const categories = content.categories && (
    <Reveal>
      <section className={section}>
        <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
          <div className="flex max-w-3xl flex-col gap-4">
            <span className={eyebrow}>{content.categories.eyebrow}</span>
            <h2 className={h2}>{content.categories.title}</h2>
            {content.categories.subtitle && <p className={`max-w-2xl ${lead} text-fg/70`}>{content.categories.subtitle}</p>}
          </div>
          <ul className="grid grid-cols-2 gap-x-6 gap-y-10 md:grid-cols-3 lg:grid-cols-5 lg:gap-x-8">
            {content.categories.items.map(({ image, alt, title, text }) => (
              <li key={title} className="flex flex-col gap-4">
                <div className="relative aspect-square w-full overflow-hidden rounded-2xl">
                  <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 18vw, (min-width: 768px) 30vw, 45vw" className="object-cover" />
                </div>
                <div className="flex flex-col gap-1">
                  <h3 className={title3}>{title}</h3>
                  <p className={`${subhead} text-fg/70`}>{text}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>
    </Reveal>
  );
  const simulator = content.simulator && (
    <Reveal>
      <section className={section}>
        <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
          <div className="flex max-w-3xl flex-col gap-4">
            <span className={eyebrow}>{content.simulator.eyebrow}</span>
            <h2 className={h2}>{content.simulator.title}</h2>
            <p className={`max-w-2xl ${lead} text-fg/70`}>{content.simulator.subtitle}</p>
          </div>
          <FlowSimulator tabs={content.simulator.tabs} frameless={content.framelessMockups} boxless={boxless} />
        </div>
      </section>
    </Reveal>
  );
  const faq = content.faq && (
    <Reveal>
      <section className={section}>
        <div className={`${container} grid items-start gap-10 lg:grid-cols-[1fr_2fr] lg:gap-16`}>
          <div className="flex flex-col gap-4">
            <span className={eyebrow}>{content.faq.eyebrow}</span>
            <h2 className={h2}>{content.faq.title}</h2>
          </div>
          <div className="flex flex-col gap-4">
            {content.faq.items.map(({ q, a }) => (
              <details key={q} className={`group ${boxless ? "border-t border-fg/15 pt-5 pb-1 last:border-b last:pb-5" : `rounded-2xl p-5 lg:p-6 ${glass}`}`}>
                <summary className={`flex cursor-pointer list-none items-start justify-between gap-4 ${title3} [&::-webkit-details-marker]:hidden`}>
                  {q}
                  <Plus size={22} aria-hidden className="mt-1 shrink-0 text-accent transition-transform group-open:rotate-45" />
                </summary>
                <p className={`mt-4 ${body} text-fg/70`}>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>
    </Reveal>
  );
  const workflow = steps.length > 0 && (
        <Reveal>
          <section id="como-funciona" className={`${section} scroll-mt-24`}>
            <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
              <div className="flex max-w-3xl flex-col gap-4">
                <span className={eyebrow}>{content.workflowEyebrow ?? "Cómo funciona"}</span>
                <h2 className={h2}>{content.workflowTitle}</h2>
                {content.workflowSubtitle && <p className={`max-w-2xl ${lead} text-fg/70`}>{content.workflowSubtitle}</p>}
              </div>
              {/* Four steps sit 2x2 on tablets and in one row on wide screens; three steps keep the original three columns. */}
              <ol className={`grid grid-cols-1 gap-6 lg:gap-8 ${steps.length === 4 ? "md:grid-cols-2 xl:grid-cols-4" : "md:grid-cols-3"}`}>
                {steps.map((step, i) => (
                  <LitCard as="li" key={step.title} className={`flex flex-col gap-4 ${boxless ? "" : `rounded-2xl p-6 lg:p-8 ${navy ? "border border-white/15 bg-surface text-white" : glass} ${cardHover}`}`}>
                    <span className={`${figure} text-[1.75rem] text-accent`}>
                      {String(i + 1).padStart(2, "0")}
                    </span>
                    {step.role && (
                      <span className={`w-fit rounded-full border px-3 py-1 ${caption} ${navy ? "border-white/25 text-white/80" : "border-fg/20 text-fg/60"}`}>
                        {step.role}
                      </span>
                    )}
                    <h3 className={title3}>{step.title}</h3>
                    <p className={`${body} ${navy ? "text-white/80" : "text-fg/70"}`}>{step.text}</p>
                    {step.details?.map((d) => (
                      <p key={d.label} className={`${body} ${navy ? "text-white/80" : "text-fg/70"}`}>
                        <strong className={`font-medium ${navy ? "text-white" : "text-fg"}`}>{d.label}:</strong> {d.text}
                      </p>
                    ))}
                  </LitCard>
                ))}
              </ol>
            </div>
          </section>
        </Reveal>
  );

  return (
    <div className={content.themeClass}>
      <Navbar />
      <main className="relative flex w-full flex-1 flex-col">
        {/* Hero */}
        {/* Full height: from lg the hero (text + mockup side by side) fills the viewport below the sticky navbar (md:h-20);
            on smaller screens the text column fills it (h-14 / md:h-20) and the mockup follows below the fold. */}
        <section className={full ? "flex flex-col justify-center py-8 lg:min-h-[calc(100svh-5rem)]" : "pt-8 pb-16 md:pt-12 lg:pt-16 lg:pb-24"}>
          <div className={`${container} grid items-center gap-12 ${sh ? "" : "lg:grid-cols-2 lg:gap-16"}`}>
            <div className={`flex flex-col gap-6 ${sh ? "mx-auto max-w-3xl items-center text-center" : ""} ${full ? "min-h-[calc(100svh-7.5rem)] justify-center md:min-h-[calc(100svh-9rem)] lg:min-h-0" : ""}`}>
              <span className={eyebrow}>{content.eyebrow}</span>
              <h1 className="t-h1">
                {content.brand && <span className="mb-2 block text-accent">{content.brand}</span>}
                {content.headline}
              </h1>
              <p className={`${sh ? "max-w-2xl" : "max-w-xl"} ${lead} text-fg/70`}>
                {content.subheadline}
              </p>
              <div className={`flex flex-col gap-4 pt-2 sm:flex-row ${sh ? "w-full sm:justify-center" : ""}`}>
                <a href="#contacto" className={`${ctaButton} justify-center ${sh ? "sm:flex-1" : ""}`}>
                  Solicitar Demo
                  <ArrowRight size={16} aria-hidden />
                </a>
                {content.secondaryCta?.video ? (
                  <VideoButton href={content.secondaryCta.href} src={content.secondaryCta.video} label={content.secondaryCta.label} className={`${secondaryButton} justify-center ${sh ? "sm:flex-1" : ""}`} />
                ) : (
                  <a
                    href={content.secondaryCta?.href ?? "#como-funciona"}
                    {...(content.secondaryCta?.external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
                    className={`${secondaryButton} justify-center ${sh ? "sm:flex-1" : ""}`}
                  >
                    {content.secondaryCta?.label ?? "Ver Cómo Funciona"}
                  </a>
                )}
              </div>
            </div>
            {content.heroImage ? (
              // Full-height hero: the square mockup is capped to the space below the navbar (5rem) and the hero padding (4rem).
              <div className={`relative aspect-square w-full overflow-hidden ${frame} ${full ? "mx-auto lg:max-w-[calc(100svh-9rem)]" : ""}`}>
                <Image
                  src={content.heroImage}
                  alt={content.heroPlaceholder}
                  fill
                  priority
                  sizes="(min-width: 1024px) 50vw, calc(100vw - 3rem)"
                  className="object-cover"
                />
              </div>
            ) : (
              <ImagePlaceholder label={content.heroPlaceholder} aspect="aspect-square" />
            )}
            {!full && statsList}
          </div>
        </section>
        {full && statsList && (
          <section className="pb-16 lg:pb-24">
            <div className={container}>{statsList}</div>
          </section>
        )}

        {workflowFirst && workflow}
        {workflowFirst && objection}

        {/* Pilares (skipped when empty) */}
        {pillars.length > 0 && (
        <Reveal>
          <section className={section}>
            <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
              <div className="flex max-w-3xl flex-col gap-4">
                <span className={eyebrow}>Pilares del sistema</span>
                <h2 className={h2}>Tres piezas, un solo sistema comercial.</h2>
              </div>
              {/* Pillar cards: image behind the text on small screens, side by side (text left, mockup right) from lg, except stacked cards (mockup above, text below). */}
              <ul className="grid grid-cols-1 gap-6 md:grid-cols-3 lg:gap-8">
                {pillars.map(({ icon: Icon, title, text, placeholder, image, imageClassName, stacked }) => (
                  <LitCard
                    as="li"
                    key={title}
                    className={`relative isolate flex min-h-[24rem] flex-col overflow-hidden ${boxless ? "" : `rounded-2xl ${warm ? "bg-surface text-white" : "bg-white text-black"}`} ${
                      d ? (stacked ? "justify-end" : "justify-center") : stacked ? "justify-end lg:justify-end" : "justify-end lg:justify-center"
                    } ${boxless ? "" : `${glass} ${cardHover}`}`}
                  >
                    {/* Transparent mockups (frameless): every card image gets the same 24px top inset and is pinned to the top, so the
                        phones and the dashboard start on one line. */}
                    {/* Image behind the text on small screens, side by side (text left, mockup right) from lg, except stacked cards (mockup above, text below). With desktopCards the desktop layout applies at every size. */}
                    <div
                      className={`absolute inset-0 -z-20 ${
                        d
                          ? stacked ? (boxless ? "inset-x-0 top-0 bottom-[48%]" : "inset-x-6 top-6 bottom-[48%]") : `left-1/2 ${boxless ? "top-0 bottom-0 right-0" : frameless ? "top-6 bottom-6 right-4" : ""}`
                          : stacked ? "lg:inset-x-6 lg:top-6 lg:bottom-[48%]" : "lg:left-1/2"
                      }`}
                    >
                      {image ? (
                        <Image src={image} alt={placeholder} fill sizes="(min-width: 1024px) 17vw, (min-width: 768px) 33vw, calc(100vw - 3rem)" className={`object-contain ${frameless ? "object-top" : d ? "object-center" : "object-top lg:object-center"} ${imageClassName ?? ""}`} />
                      ) : (
                        <ImagePlaceholder label={placeholder} flush labelClassName={warm ? "text-white/60" : undefined} className={`absolute inset-0 !border-0 ${warm ? "" : "text-black"}`} />
                      )}
                    </div>
                    <div aria-hidden className={`absolute inset-x-0 bottom-0 -z-10 h-3/5 bg-gradient-to-t ${warm ? "from-surface via-surface/90" : "from-white via-white/90"} to-transparent ${d ? "hidden" : "lg:hidden"}`} />
                    <div className={`relative flex flex-col gap-3 ${boxless ? "pr-4" : d ? "p-4 lg:p-6" : "p-5 lg:p-6"} ${stacked ? "" : d ? "w-1/2" : "lg:w-1/2"}`}>
                      <Icon size={22} aria-hidden className={warm ? "text-accent" : "text-black/70"} />
                      <div className="flex flex-col gap-2">
                        <h3 className={title3}>{title}</h3>
                        <p className={`${d ? subhead : body} ${warm ? "text-white/70" : "text-black/70"}`}>{text}</p>
                      </div>
                    </div>
                  </LitCard>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>
        )}

        {/* Funcionalidades (skipped when empty) */}
        {features.length > 0 && (
        <Reveal>
          <section className={section}>
            <div className={`${container} flex flex-col gap-16 lg:gap-24`}>
              {features.map((feature) => (
                <div key={feature.id} className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
                  <div className={`flex flex-col gap-6 ${feature.reverse ? "lg:order-2" : ""}`}>
                    <span className={eyebrow}>{feature.eyebrow}</span>
                    <h2 className={h2}>{feature.title}</h2>
                    <ul className="flex flex-col gap-3">
                      {feature.items.map((item) => (
                        <li key={item} className={`flex items-start gap-3 ${subhead} text-fg/80`}>
                          <Check size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>
                  </div>
                  {feature.image ? (
                    <div className={`relative aspect-[4/3] w-full overflow-hidden ${frame} ${feature.reverse ? "lg:order-1" : ""}`}>
                      <Image src={feature.image} alt={feature.placeholder} fill sizes="(min-width: 1024px) 50vw, calc(100vw - 3rem)" className="object-cover" />
                    </div>
                  ) : (
                    <ImagePlaceholder label={feature.placeholder} aspect="aspect-[4/3]" className={feature.reverse ? "lg:order-1" : ""} />
                  )}
                </div>
              ))}
            </div>
          </section>
        </Reveal>
        )}

        {!workflowFirst && workflow}
        {!workflowFirst && objection}

        {benefits}

        {examples}

        {categories}

        {simulator}

        {/* Matriz de valor (skipped when empty) */}
        {matrix.length > 0 && (
        <Reveal>
          <section className={section}>
            <div className={`${container} flex flex-col gap-10 lg:gap-14`}>
              <div className="flex max-w-3xl flex-col gap-4">
                <span className={eyebrow}>Matriz de valor</span>
                <h2 className={h2}>Problema resuelto, resultado comercial.</h2>
              </div>
              <div className={`overflow-x-auto ${boxless ? "" : "rounded-2xl border border-fg/15"}`}>
                <table className={`w-full min-w-[34rem] border-collapse text-left ${subhead}`}>
                  <caption className="sr-only">Problemas que resuelve la plataforma y el resultado comercial de cada uno</caption>
                  <thead>
                    <tr className={boxless ? "" : "bg-fg/[0.06]"}>
                      <th scope="col" className={`${cell} ${caption} text-fg/60`}>
                        Problema resuelto
                      </th>
                      <th scope="col" className={`${cell} ${caption} text-accent`}>
                        Resultado comercial
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {matrix.map((row) => (
                      <tr key={row.problem} className="border-t border-fg/10">
                        <th scope="row" className={`${cell} align-top font-normal text-fg/70`}>
                          {row.problem}
                        </th>
                        <td className={`${cell} align-top font-medium`}>
                          <span className="flex items-start gap-2">
                            <ArrowRight size={16} aria-hidden className="mt-1 shrink-0 text-accent" />
                            {row.result}
                          </span>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          </section>
        </Reveal>
        )}

        {faq}

        {/* CTA final */}
        <Reveal>
          <CtaBanner heading={content.cta.heading} body={content.cta.body} primaryHref="#contacto" primaryLabel={content.cta.label} note={content.cta.note} tone={content.ctaTone ?? "warm"} />
        </Reveal>

        {/* Same contact section as the home page (id="contacto"), so the CTA buttons and the header button scroll to it. */}
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Reveal>
        <Footer />
      </Reveal>
    </div>
  );
}
