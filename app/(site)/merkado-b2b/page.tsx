import type { Metadata } from "next";
import { ClipboardCheck, Clock, MapPin, Receipt, Repeat, Tags } from "lucide-react";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";

export const metadata: Metadata = {
  title: "Merkado B2B | Portal de pedidos diarios para distribuidoras y mayoristas | Pegasus Pixels",
  description:
    "El portal de pedidos que las distribuidoras le dan a sus clientes: catálogo y precios por cuenta, pedidos repetidos en un clic y recepción ordenada. Plataforma estándar con implementación y soporte locales.",
  // Own title and URL for the share card; the image falls back to the site default (/og/default.jpg) until this page gets its own.
  openGraph: {
    title: "Merkado B2B | Portal de pedidos diarios para distribuidoras y mayoristas | Pegasus Pixels",
    description:
      "El portal de pedidos que las distribuidoras le dan a sus clientes: catálogo y precios por cuenta, pedidos repetidos en un clic y recepción ordenada. Plataforma estándar con implementación y soporte locales.",
    url: "/merkado-b2b",
    siteName: "Pegasus Pixels",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Pegasus Pixels: infraestructura digital para empresas modernas" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

const content: ProductLandingContent = {
  // Three blocks only: hero, one benefits grid, closing CTA + contact. Optional sections stay empty on purpose.
  desktopCards: true,
  framelessMockups: true,
  // Hero fills the screen below the navbar, text centered vertically.
  fullHeightHero: true,
  // No cards or panels: text and images sit directly on the page.
  boxless: true,
  // Dark green page background with lighter green glows (app/globals.css), and a matching CTA banner.
  themeClass: "theme-merkado-b2b",
  ctaTone: "theme",
  eyebrow: "⚡ Portal de pedidos B2B para distribuidoras y mayoristas",
  brand: "Merkado B2B",
  headline: "Pedidos diarios sin llamadas, audios ni transcripción manual.",
  subheadline:
    "Sus clientes comerciales piden desde el celular o la computadora con su catálogo y sus precios. Usted recibe cada pedido completo y listo para preparar.",
  // Second hero button: full-screen video on phones, the player page on desktop (config/videos.ts). WhatsApp stays
  // in the closing CTA and contact.
  secondaryCta: { label: "▶ Ver video", href: "/videos/merkado-b2b", video: "/video/merkado-b2b-promo-v2.mp4" },
  heroPlaceholder: "Panel de pedidos de Merkado B2B en escritorio y catálogo del cliente en el celular",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/*.html -> public/merkado-b2b/*.webp (npm run mockups -- merkado-b2b; filenames carry the version, see MERKADO_VERSION).
  heroImage: "/merkado-b2b/hero-v2.webp",
  pillars: [],
  features: [],
  // No step-by-step walkthrough on this page: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Lo que gana su distribuidora",
    items: [
      { icon: ClipboardCheck, title: "Pedidos ordenados, sin transcribir", text: "Cada orden llega estructurada, con producto, cantidad y cliente, lista para revisar antes de facturar." },
      { icon: Repeat, title: "Recompra rápida", text: "Sus clientes repiten el pedido habitual en un clic y ajustan solo lo que cambia." },
      { icon: Tags, title: "Precios por cuenta", text: "Catálogo y tarifas diferenciadas por cliente, que usted actualiza al instante ante cambios de costo." },
      { icon: Clock, title: "Recepción 24/7", text: "Los pedidos entran a cualquier hora, desde el celular o la computadora, también fuera del horario de oficina." },
      { icon: Receipt, title: "Sin cambiar su facturación", text: "Los pedidos confirmados pasan a su sistema de facturación actual. No hace falta reemplazar nada." },
      { icon: MapPin, title: "Acompañamiento local", text: "Puesta en marcha y soporte directo en Punta del Este, Maldonado, Uruguay. Sin desarrollos a medida." },
    ],
  },
  examples: {
    eyebrow: "Ejemplos",
    title: "Un catálogo con la marca de cada distribuidora",
    subtitle: "Así se ve Merkado B2B en tres rubros: sus colores, su logo y sus ofertas.",
    items: [
      { image: "/merkado-b2b/example-carnes-v2.webp", alt: "Catálogo de un mercado de carnes en rojo, con oferta de asado de tira y cortes por caja", title: "Mercado de Carnes El Corral", text: "Carnes: cortes por caja y ofertas de la semana." },
      { image: "/merkado-b2b/example-huerta-v2.webp", alt: "Catálogo de frutas y verduras en verde, con oferta de tomate y productos por cajón", title: "La Huerta", text: "Frutas y verduras: la cosecha del día, por cajón." },
      { image: "/merkado-b2b/example-agua-v2.webp", alt: "Catálogo de agua embotellada en celeste, con bidones y packs con reparto", title: "Aguas del Este", text: "Agua embotellada: bidones y packs con reparto." },
    ],
  },
  matrix: [],
  cta: {
    heading: "Véalo funcionando con productos de su rubro.",
    body: "Le muestro Merkado B2B con su catálogo y sus precios de ejemplo, en una demo breve y sin compromiso.",
    label: "Solicitar Demostración",
    note: "Respuesta directa, sin intermediarios.",
  },
};

export default function MerkadoB2BPage() {
  return <ProductLanding content={content} />;
}
