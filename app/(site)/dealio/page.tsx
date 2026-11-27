import type { Metadata } from "next";
import { CarFront, ClipboardList, MapPin, MessageSquareText, UserCheck } from "lucide-react";
import { siteUrl } from "@/config/site-url";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";

// Share card (WhatsApp, Facebook, X). The image URL is absolute, built from NEXT_PUBLIC_SITE_URL.
const ogTitle = "Dealio | Tu Showroom Digital para Agendar Visitas a tu Concesionaria";
const ogDescription =
  "Presenta tu inventario con máxima velocidad y convierte interesados en citas presenciales. Facilita que tus clientes agenden su visita a tu concesionaria directamente por WhatsApp en segundos.";
const ogImage = `${siteUrl}/og/dealio.jpg`;

export const metadata: Metadata = {
  title: "Dealio | Plataforma comercial para concesionarias | Pegasus Pixels",
  description:
    "Publique sus unidades en un catálogo rápido y capte interesados calificados las 24 horas, listos para hacer el seguimiento. Puesta en marcha y soporte local en Punta del Este.",
  openGraph: {
    title: ogTitle,
    description: ogDescription,
    url: `${siteUrl}/dealio`,
    siteName: "Pegasus Pixels",
    type: "website",
    locale: "es_ES",
    images: [{ url: ogImage, width: 1200, height: 630, type: "image/jpeg", alt: "Dealio: showroom digital para agendar visitas a tu concesionaria" }],
  },
  twitter: { card: "summary_large_image", title: ogTitle, description: ogDescription, images: [ogImage] },
};

// Dealio: car dealers publish their units and capture qualified leads to follow up (no orders). Same structure as
// the Merkado pages, in a black + blue theme with an orange accent (app/globals.css .theme-dealio).

const content: ProductLandingContent = {
  desktopCards: true,
  framelessMockups: true,
  fullHeightHero: true,
  boxless: true,
  themeClass: "theme-dealio",
  ctaTone: "theme",
  eyebrow: "⚡ La plataforma comercial para concesionarias y automotoras",
  brand: "Dealio",
  headline: "Publique sus autos y capte interesados reales, las 24 horas.",
  subheadline:
    "Un catálogo rápido para mostrar cada unidad y consultas que llegan calificadas, con presupuesto, permuta y unidad de interés, listas para hacer el seguimiento.",
  // Second hero button: full-screen video on phones, the player page on desktop (config/videos.ts). WhatsApp stays
  // in the closing CTA and contact.
  secondaryCta: { label: "▶ Ver video", href: "/videos/dealio", video: "/video/dealio-promo-v1.mp4" },
  heroPlaceholder: "Catálogos de Dealio en el celular: una automotora de sedanes y una de SUV, con su unidad destacada y sus autos publicados",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/dealio-*.html -> public/dealio/*.webp (npm run mockups -- dealio-page).
  heroImage: "/dealio/dealio-hero-v1.webp",
  pillars: [],
  features: [],
  // No step-by-step walkthrough: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Lo que gana su concesionaria",
    items: [
      { icon: CarFront, title: "Catálogo ágil y siempre al día", text: "Fichas limpias con fotos, año, kilómetros y precio, y filtros rápidos para que el comprador explore sin fricción." },
      { icon: UserCheck, title: "Interesados calificados 24/7", text: "Cada consulta llega con presupuesto, permuta y unidad buscada, también fuera de hora. Usted sabe con quién hablar primero." },
      { icon: ClipboardList, title: "Inventario ordenado", text: "El estado de cada unidad, claro, para no ofrecer autos ya señados o vendidos." },
      { icon: MessageSquareText, title: "Seguimiento comercial simple", text: "Contactos y consultas en un solo lugar para agilizar llamadas, visitas y cierres." },
      { icon: MapPin, title: "Acompañamiento local directo", text: "Puesta en marcha y soporte cercano en Punta del Este, Maldonado, Uruguay. Sin desarrollos a medida." },
    ],
  },
  examples: {
    eyebrow: "Ejemplos",
    title: "Un catálogo con la marca de cada automotora",
    subtitle: "Así se ve Dealio en tres perfiles de concesionaria: sus colores, su logo y sus unidades destacadas.",
    items: [
      { image: "/dealio/dealio-suv-v1.webp", alt: "Catálogo de una automotora de SUV en negro y naranja, con una SUV 4x4 destacada y unidades con año, kilómetros y precio", title: "SUV y camionetas", text: "Andes Autos: unidades destacadas y financiación." },
      { image: "/dealio/dealio-sedan-v1.webp", alt: "Catálogo de una automotora de sedanes en blanco y azul, con un sedán automático destacado y compactos publicados", title: "Sedanes y compactos", text: "Punta Motors: oportunidades y toma de usados." },
      { image: "/dealio/dealio-pickup-v1.webp", alt: "Catálogo de una automotora de utilitarios en celeste y naranja, con una pick-up 4x4 destacada y furgones publicados", title: "Pick-ups y utilitarios", text: "Campo Utilitarios: unidades listas para trabajar." },
    ],
  },
  matrix: [],
  cta: {
    heading: "Véalo funcionando con unidades de su automotora.",
    body: "Le muestro Dealio con sus autos de ejemplo y cómo llegan las consultas, en una demo breve y sin compromiso.",
    label: "Solicitar Demostración",
    note: "Respuesta directa, sin intermediarios.",
  },
};

export default function DealioPage() {
  return <ProductLanding content={content} />;
}
