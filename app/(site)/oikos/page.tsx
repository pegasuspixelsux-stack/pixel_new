import type { Metadata } from "next";
import { Building2, ClipboardList, ListChecks, MapPin, Users } from "lucide-react";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Oikos | Plataforma comercial para inmobiliarias y desarrollos | Pegasus Pixels",
  description:
    "Muestre sus propiedades y desarrollos en un catálogo rápido y reciba consultas ordenadas las 24 horas, guiadas por presupuesto, zona y operación. Puesta en marcha y soporte local en Punta del Este.",
  // Own title and URL for the share card; the image falls back to the site default (/og/default.jpg) until this page gets its own.
  openGraph: {
    title: "Oikos | Plataforma comercial para inmobiliarias y desarrollos | Pegasus Pixels",
    description:
      "Muestre sus propiedades y desarrollos en un catálogo rápido y reciba consultas ordenadas las 24 horas, guiadas por presupuesto, zona y operación. Puesta en marcha y soporte local en Punta del Este.",
    url: "/oikos",
    siteName: "Pegasus Pixels",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Pegasus Pixels: infraestructura digital para empresas modernas" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

// Oikos: real estate agencies and developers show their properties and receive ordered inquiries (guided by
// questions, not an open AI bot); agents log calls and visits themselves. Same structure as Merkado and Dealio,
// in a charcoal + champagne theme (app/globals.css .theme-oikos).

const content: ProductLandingContent = {
  desktopCards: true,
  framelessMockups: true,
  fullHeightHero: true,
  boxless: true,
  themeClass: "theme-oikos",
  ctaTone: "theme",
  eyebrow: "⚡ La plataforma comercial para inmobiliarias y desarrollos",
  brand: "Oikos",
  headline: "Muestre sus propiedades y reciba consultas ordenadas, las 24 horas.",
  subheadline:
    "Un catálogo ágil de propiedades y desarrollos, y consultas que llegan guiadas por presupuesto, zona y tipo de operación, listas para que cada asesor haga el seguimiento.",
  // Second hero button: full-screen video on phones, the player page on desktop (config/videos.ts). WhatsApp stays
  // in the closing CTA and contact.
  secondaryCta: { label: "▶ Ver video", href: "/videos/oikos", video: "/video/oikos-promo-v1.mp4" },
  heroPlaceholder: "Catálogos de Oikos en el celular: una inmobiliaria de casas y una de apartamentos, con su propiedad destacada y sus propiedades publicadas",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/oikos-*.html -> public/oikos/*.webp (npm run mockups -- oikos-page).
  heroImage: "/oikos/oikos-hero-v1.webp",
  pillars: [],
  features: [],
  // No step-by-step walkthrough: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Lo que gana su inmobiliaria",
    items: [
      { icon: Building2, title: "Catálogo ágil y siempre al día", text: "Propiedades y desarrollos en venta o alquiler con fotos limpias, ubicación y filtros rápidos, desde el celular o la computadora." },
      { icon: ListChecks, title: "Consultas ordenadas 24/7", text: "Un guiado por preguntas clave (presupuesto, zona, operación, vivienda o inversión) para recibir consultas claras, también fuera de hora." },
      { icon: ClipboardList, title: "Cartera centralizada", text: "La disponibilidad de cada unidad, clara, para no ofrecer propiedades ya reservadas o cerradas." },
      { icon: Users, title: "Seguimiento comercial ordenado", text: "Interesados y consultas en una sola base, para que cada asesor organice sus llamadas, visitas y cierres." },
      { icon: MapPin, title: "Acompañamiento local directo", text: "Puesta en marcha y soporte cercano en Punta del Este, Maldonado, Uruguay. Sin desarrollos a medida." },
    ],
  },
  examples: {
    eyebrow: "Ejemplos",
    title: "Un catálogo con la identidad de cada inmobiliaria",
    subtitle: "Así se ve Oikos en tres perfiles del rubro: sus colores, su logo y sus propiedades destacadas.",
    items: [
      { image: "/oikos/oikos-apto-v1.webp", alt: "Catálogo de una inmobiliaria de apartamentos en carbón y dorado, con un apartamento con vista al mar destacado", title: "Apartamentos y vista al mar", text: "Mansa Propiedades: venta y alquiler en la península y Playa Mansa." },
      { image: "/oikos/oikos-casa-v1.webp", alt: "Catálogo de una inmobiliaria de casas en blanco y verde, con una residencia con piscina destacada", title: "Casas y residencias", text: "Lomas Inmobiliaria: casas en los barrios de Punta del Este." },
      { image: "/oikos/oikos-desarrollo-v1.webp", alt: "Catálogo de una desarrolladora en piedra y dorado, con una torre en pozo destacada y proyectos con precios desde", title: "Desarrollos e inversión", text: "Faro Desarrollos: proyectos en pozo con precios desde." },
    ],
  },
  matrix: [],
  cta: {
    heading: "Véalo funcionando con propiedades de su inmobiliaria.",
    body: "Le muestro Oikos con sus propiedades de ejemplo y cómo llegan las consultas, en una presentación breve y sin compromiso.",
    label: "Agendar presentación",
    note: "Respuesta directa, sin intermediarios.",
  },
};

export default function OikosPage() {
  return <ProductLanding content={content} />;
}
