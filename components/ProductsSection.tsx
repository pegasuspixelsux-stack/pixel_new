import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HorizontalPin from "@/components/HorizontalPin";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import LitCard from "@/components/LitCard";
import { cardHover, glass } from "@/components/landing-styles";

type Platform = {
  name: string;
  tag: string;
  subtitle: string;
  text: string;
  placeholder: string;
  href: string;
  // The flagship card gets an accent border and a "Plataforma principal" pill.
  featured?: boolean;
};

// The three flagship platforms, Fresco first. Each links to its own landing page.
const platforms: Platform[] = [
  {
    name: "Fresco",
    tag: "Distribuidoras & Mayoristas B2B",
    subtitle: "Portal Privado de Pedidos B2B · Tecnología Merkado",
    text: "Plataforma privada de abastecimiento para distribuidoras y proveedores de restaurantes y comercios. Tus clientes ingresan con su teléfono y PIN de 4 dígitos para cargar pedidos recurrentes en segundos, ordenando tu despacho y facturación diaria.",
    placeholder: "CAPTURA: Fresco, portal de pedidos B2B",
    href: "/fresco",
    featured: true,
  },
  {
    name: "Oikos",
    tag: "Inmobiliarias · Temas: Oceanus, Calypso, Pelion, Cortex",
    subtitle: "Plataforma Comercial Inmobiliaria",
    text: "Sitio web y gestión comercial para agencias inmobiliarias. Captura consultas entrantes las 24 horas mediante calificación guiada y organiza el seguimiento de llamadas, visitas y cartera en un entorno dedicado por agencia.",
    placeholder: "CAPTURA: Oikos, catálogo de propiedades",
    href: "/oikos",
  },
  {
    name: "Dealio",
    tag: "Automotoras · Tema Aero",
    subtitle: "Plataforma de Gestión para Concesionarios",
    text: "Gestión integral de inventario vehicular y embudo de prospectos para automotoras. Publicá unidades con fichas completas, filtrá compradores por intención real y ordená el seguimiento comercial desde un solo tablero.",
    placeholder: "CAPTURA: Dealio, inventario y prospectos",
    href: "/dealio",
  },
];

export default function ProductsSection() {
  return (
    <section id="plataformas" className="relative scroll-mt-24 py-12 md:py-14 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 lg:gap-14 lg:px-16">
        <div className="flex max-w-3xl flex-col gap-4">
          <span className="block text-xs font-medium tracking-widest text-accent uppercase">Plataformas especializadas</span>
          <h2 className="font-inter-display text-[2.1375rem] font-medium leading-[1] tracking-[-0.03em] lg:text-[2.85rem]">Sistemas comerciales diseñados para cada industria.</h2>
          <p className="max-w-2xl text-base leading-relaxed text-fg/70 md:text-lg">
            Tres plataformas probadas, cada una operando sobre su propia base de datos independiente, con captura estructurada de operaciones y puesta en marcha directa para Latinoamérica y Estados Unidos.
          </p>
        </div>

        {/* Phones: pinned horizontal scroll (vertical scrolling slides the cards sideways). From md up: a grid, stacked until lg, three across from lg. */}
        <HorizontalPin as="ul" breakpoint="md" gridClassName="md:grid-cols-1 lg:grid-cols-3">
          {platforms.map((p) => (
            <LitCard
              as="li"
              key={p.name}
              className={`relative flex w-[82vw] shrink-0 snap-start flex-col overflow-hidden rounded-2xl md:w-auto ${glass} ${cardHover} ${p.featured ? "ring-1 ring-accent/60" : ""}`}
            >
              {/* Preview header, edge to edge */}
              <div className="relative aspect-[4/3] w-full">
                <ImagePlaceholder label={p.placeholder} flush labelClassName="text-fg/60" />
                {p.featured && (
                  <span className="absolute top-4 left-4 rounded-full bg-accent px-3 py-1 text-[11px] font-semibold tracking-widest text-bright-lemon-950 uppercase">
                    Plataforma principal
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
                <span className="self-start rounded-full border border-fg/15 px-3 py-1 text-xs font-medium text-fg/70">{p.tag}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="font-inter-display text-4xl leading-none font-medium tracking-[-0.03em] text-accent">{p.name}</h3>
                  <p className="text-lg leading-snug font-medium text-fg/90">{p.subtitle}</p>
                </div>
                <p className="leading-relaxed text-fg/70">{p.text}</p>
                <Link href={p.href} className="mt-auto inline-flex items-center gap-1.5 pt-2 text-sm font-medium text-accent transition-[gap] duration-200 hover:gap-2.5">
                  Explorar {p.name}
                  <ArrowRight size={16} aria-hidden />
                </Link>
              </div>
            </LitCard>
          ))}
        </HorizontalPin>
      </div>
    </section>
  );
}
