import type { Metadata } from "next";
import { ArrowRight, Check, MessageCircle } from "lucide-react";
import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import LitCard from "@/components/LitCard";
import Reveal from "@/components/Reveal";
import ServicesSection from "@/components/ServicesSection";
import HowWeWork from "@/components/HowWeWork";
import HomeFaq from "@/components/HomeFaq";
import Contact from "@/components/Contact";
import ServiceCta from "@/components/ServiceCta";
import { cardHover, ctaButton, eyebrow, glass, secondaryButton } from "@/components/landing-styles";
import { marketingCopy } from "@/config/marketing-web";
import { siteConfig } from "@/config/site.config";
import { siteUrl } from "@/config/site-url";

// Growth services outside the platforms (Meta Ads, Google Ads, websites, tracking). All copy lives in
// config/marketing-web.ts, keyed by locale; only Spanish exists for now.
const copy = marketingCopy.es;
const PATH = "/servicios/marketing-y-web";

export const metadata: Metadata = {
  title: copy.meta.title,
  description: copy.meta.description,
  alternates: { canonical: PATH },
  openGraph: { title: copy.meta.title, description: copy.meta.description, url: PATH, locale: "es_UY", type: "website" },
};

const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`;

// LocalBusiness data from config/site.config.ts (the same details the footer and contact section show).
const jsonLd = {
  "@context": "https://schema.org",
  "@type": "ProfessionalService",
  name: siteConfig.name,
  description: copy.meta.description,
  url: `${siteUrl}${PATH}`,
  telephone: siteConfig.contact.phone,
  email: siteConfig.contact.email,
  address: {
    "@type": "PostalAddress",
    streetAddress: siteConfig.address.street,
    addressLocality: siteConfig.address.city,
    addressRegion: siteConfig.address.state,
    postalCode: siteConfig.address.zip,
    addressCountry: "UY",
  },
  areaServed: [
    { "@type": "City", name: "Punta del Este" },
    { "@type": "AdministrativeArea", name: "Maldonado" },
    { "@type": "Country", name: "Uruguay" },
  ],
  openingHoursSpecification: [
    { "@type": "OpeningHoursSpecification", dayOfWeek: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday"], opens: "09:00", closes: "19:00" },
    { "@type": "OpeningHoursSpecification", dayOfWeek: "Saturday", opens: "10:00", closes: "14:00" },
  ],
  knowsAbout: ["Meta Ads", "Google Ads", "Diseño web", "Landing pages", "SEO local", "Google Analytics 4"],
};

const section = "relative scroll-mt-24 py-12 md:py-14 lg:py-16";
const container = "mx-auto w-full max-w-[1440px] px-6 lg:px-16";

export default function MarketingWebPage() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
      <div aria-hidden className="scroll-progress" />
      <Navbar />
      <main className="relative flex w-full flex-1 flex-col overflow-x-clip">
        {/* Soft accent glow behind the hero (site accent) */}
        <div aria-hidden className="pointer-events-none absolute inset-x-0 top-0 h-[640px] bg-[radial-gradient(ellipse_at_50%_0%,var(--accent-glow),transparent_65%)]" />

        {/* 1. Hero */}
        <section className="relative mx-auto flex w-full max-w-[1100px] flex-col items-center px-6 pt-20 pb-16 text-center md:pt-28 md:pb-24">
          <span className="t-caption mb-8 inline-flex items-center gap-2 rounded-full border border-accent/30 bg-accent/10 px-4 py-1.5 font-medium tracking-[0.18em] text-accent uppercase">
            <span aria-hidden className="size-1.5 rounded-full bg-accent" />
            {copy.hero.label}
          </span>
          <h1 className="t-h1 max-w-3xl text-balance">{copy.hero.title}</h1>
          <p className="t-body mx-auto mt-8 max-w-2xl text-fg/85">{copy.hero.subtitle}</p>
          <div className="mt-10 flex w-full flex-col items-stretch justify-center gap-4 sm:w-auto sm:flex-row sm:items-center">
            <a href="#contacto" className={`${ctaButton} justify-center`}>
              {copy.hero.primaryCta}
              <ArrowRight size={16} aria-hidden />
            </a>
            <a href={whatsappHref} target="_blank" rel="noopener noreferrer" className={`${secondaryButton} justify-center`}>
              <MessageCircle size={16} aria-hidden />
              {copy.hero.whatsappCta}
            </a>
          </div>
        </section>

        {/* 2. Services grid: the home page's numbered 01-04 cards */}
        <Reveal>
          <ServicesSection
            id="que-hacemos"
            eyebrow={copy.services.eyebrow}
            title={copy.services.title}
            intro={copy.services.intro}
            services={copy.services.items.map((s) => ({ title: s.title, text: s.text, items: s.points }))}
            moreLink={null}
          />
        </Reveal>

        {/* 3. Paquete Temporada */}
        <Reveal>
          <section id="paquete-temporada" className={section}>
            <div className={container}>
              <div className="grid gap-10 rounded-3xl border border-accent/40 bg-accent/[0.06] p-6 shadow-[0_0_60px_var(--accent-glow)] sm:p-10 lg:grid-cols-[1.4fr_1fr] lg:gap-16 lg:p-14">
                <div className="flex flex-col gap-5">
                  <span className={eyebrow}>{copy.seasonPack.eyebrow}</span>
                  <h2 className="t-h2">{copy.seasonPack.title}</h2>
                  <p className="t-body text-fg/80">{copy.seasonPack.text}</p>
                  <ul className="grid gap-3 sm:grid-cols-2">
                    {copy.seasonPack.includes.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-fg/85">
                        <Check size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                        <span className="leading-relaxed">{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>
                <div className="flex flex-col justify-center gap-5 rounded-2xl border border-fg/15 bg-canvas/40 p-6 sm:p-8">
                  <p className="flex flex-wrap items-baseline gap-x-3 gap-y-1">
                    <span className="t-small font-medium text-fg/80">{copy.seasonPack.pricePrefix}</span>
                    {/* TODO: price not set yet; replace [PRECIO] in config/marketing-web.ts */}
                    <span className="font-inter-display text-[2.5rem] leading-none font-semibold tracking-[-0.025em] text-accent">{copy.seasonPack.price}</span>
                  </p>
                  <p className="t-small text-fg/75">{copy.seasonPack.priceNote}</p>
                  <ServiceCta servicio="paquete-temporada" className={`${ctaButton} justify-center`}>
                    {copy.seasonPack.cta}
                    <ArrowRight size={16} aria-hidden />
                  </ServiceCta>
                </div>
              </div>
            </div>
          </section>
        </Reveal>

        {/* 4. Who it's for */}
        <Reveal>
          <section id="para-quien" className={section}>
            <div className={`${container} flex flex-col gap-10`}>
              <div className="flex max-w-3xl flex-col gap-4">
                <span className={eyebrow}>{copy.audience.eyebrow}</span>
                <h2 className="t-h2">{copy.audience.title}</h2>
                <p className="t-body text-fg/70">{copy.audience.intro}</p>
              </div>
              <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6">
                {copy.audience.items.map((item) => (
                  <li key={item} className={`t-small flex min-h-20 items-center justify-center rounded-2xl px-4 py-5 text-center font-medium ${glass}`}>
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* TODO: social proof (testimonials, client logos, results). Add only real, approved content.
        <Reveal>
          <section id="clientes" className={section}>...</section>
        </Reveal>
        */}

        {/* 5. How we work: the home page timeline */}
        <Reveal>
          <HowWeWork
            eyebrow={copy.process.eyebrow}
            title={copy.process.title}
            intro={copy.process.intro}
            steps={copy.process.steps}
            stepCta={copy.process.stepCta}
            stepHref="#contacto"
          />
        </Reveal>

        {/* 6. Next step: the platforms */}
        <Reveal>
          <section id="plataformas" className={section}>
            <div className={`${container} flex flex-col gap-10`}>
              <div className="flex max-w-3xl flex-col gap-4">
                <span className={eyebrow}>{copy.platforms.eyebrow}</span>
                <h2 className="t-h2">{copy.platforms.title}</h2>
                <p className="t-body text-fg/70">{copy.platforms.intro}</p>
              </div>
              <ul className="grid gap-4 md:grid-cols-3 md:gap-6">
                {copy.platforms.items.map((p) => (
                  <li key={p.name}>
                    <LitCard as="a" href={p.href} className={`group flex h-full flex-col gap-3 rounded-2xl p-6 lg:p-8 ${glass} ${cardHover}`}>
                      <h3 className="t-title">{p.name}</h3>
                      <p className="leading-relaxed text-fg/70">{p.text}</p>
                      <span className="t-small mt-auto inline-flex items-center gap-1.5 pt-2 font-medium text-accent transition-[gap] duration-200 group-hover:gap-2.5">
                        Ver {p.name}
                        <ArrowRight size={16} aria-hidden />
                      </span>
                    </LitCard>
                  </li>
                ))}
              </ul>
            </div>
          </section>
        </Reveal>

        {/* 7. FAQ: the home page accordion */}
        <Reveal>
          <HomeFaq eyebrow={copy.faq.eyebrow} title={copy.faq.title} intro={copy.faq.intro} items={copy.faq.items} />
        </Reveal>

        {/* 8. Contact: the shared form (?servicio=... preselects the option) */}
        <Reveal>
          <Contact />
        </Reveal>
      </main>
      <Footer />
    </>
  );
}
