import Link from "next/link";
import { ArrowRight } from "lucide-react";
import HorizontalPin from "@/components/HorizontalPin";
import Image from "next/image";
import LitCard from "@/components/LitCard";
import { cardHover, glass } from "@/components/landing-styles";

type Platform = {
  name: string;
  tag: string;
  subtitle: string;
  text: string;
  // Code-rendered mockup (scripts/mockups/<name>.html -> npm run mockups), 1680x1260, same 4:3 as the holder.
  image: string;
  alt: string;
  href: string;
  // The flagship card gets an accent border and a "Plataforma principal" pill.
  featured?: boolean;
};

// The three flagship platforms, Merkado B2B first. Each links to its own landing page.
const platforms: Platform[] = [
  {
    name: "Merkado B2B",
    tag: "Distribuidoras & Mayoristas B2B",
    subtitle: "Portal Privado de Pedidos B2B",
    text: "Plataforma privada de abastecimiento para distribuidoras y proveedores de restaurantes y comercios. Tus clientes ingresan con su teléfono y PIN de 4 dígitos para cargar pedidos recurrentes en segundos, ordenando tu despacho y facturación diaria.",
    image: "/plataformas/merkadob2b.webp",
    alt: "Merkado B2B: tablero de pedidos de la distribuidora con nivel de precio y responsable de cada pedido, y en el celular la lista de favoritos de un restaurante con cantidades del día y el pedido confirmado",
    href: "/merkado-b2b",
    featured: true,
  },
  {
    name: "Oikos",
    tag: "Inmobiliarias · Temas: Oceanus, Calypso, Pelion, Cortex",
    subtitle: "Plataforma Comercial Inmobiliaria",
    text: "Sitio web y gestión comercial para agencias inmobiliarias. Captura consultas entrantes las 24 horas mediante calificación guiada y organiza el seguimiento de llamadas, visitas y cartera en un entorno dedicado por agencia.",
    image: "/plataformas/oikos.webp",
    alt: "Oikos: ficha de una casa en venta con galería de fotos y una consulta calificada, y en el celular una propiedad en alquiler de temporada con el formulario de disponibilidad",
    href: "/oikos",
  },
  {
    name: "Dealio",
    tag: "Automotoras · Tema Aero",
    subtitle: "Plataforma de Gestión para Concesionarios",
    text: "Gestión integral de inventario vehicular y embudo de prospectos para automotoras. Publicá unidades con fichas completas, filtrá compradores por intención real y ordená el seguimiento comercial desde un solo tablero.",
    image: "/plataformas/dealio-v2.webp",
    alt: "Dealio: catálogo de una automotora con autos publicados, fotos, año, kilómetros, precio y botón de consulta, y en el celular una SUV con su ficha y la consulta guiada por presupuesto y usado",
    href: "/dealio",
  },
];

export default function ProductsSection() {
  return (
    <section id="plataformas" className="relative scroll-mt-24 py-12 md:py-14 lg:py-16">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col gap-10 px-6 lg:gap-14 lg:px-16">
        <div className="flex max-w-3xl flex-col gap-4">
          <span className="t-caption block font-medium tracking-widest text-accent uppercase">Plataformas especializadas</span>
          <h2 className="t-h2">Sistemas comerciales diseñados para cada industria.</h2>
          <p className="t-body max-w-2xl text-fg/70">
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
                <Image src={p.image} alt={p.alt} fill sizes="(min-width: 1024px) 33vw, (min-width: 768px) 100vw, 82vw" quality={75} className="object-cover" />
                {p.featured && (
                  <span className="absolute bottom-3 left-4 rounded-full bg-accent px-3 py-1 t-caption font-semibold tracking-widest text-bright-lemon-950 uppercase">
                    Plataforma principal
                  </span>
                )}
              </div>
              <div className="flex flex-1 flex-col gap-4 p-6 lg:p-8">
                <span className="t-caption self-start rounded-full border border-fg/15 px-3 py-1 font-medium text-fg/70">{p.tag}</span>
                <div className="flex flex-col gap-2">
                  <h3 className="t-h3 text-accent">{p.name}</h3>
                  <p className="t-body font-medium text-fg/90">{p.subtitle}</p>
                </div>
                <p className="leading-relaxed text-fg/70">{p.text}</p>
                <Link href={p.href} className="t-small mt-auto inline-flex items-center gap-1.5 pt-2 font-medium text-accent transition-[gap] duration-200 hover:gap-2.5">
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
