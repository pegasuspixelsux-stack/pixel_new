import type { Metadata } from "next";
import { CalendarCheck, Images, ListChecks, MapPin, MessageSquareText } from "lucide-react";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";

// Nostos: coastal vacation and seasonal rentals. For real estate agencies focused on rentals in Punta del Este,
// Rocha and Canelones, and adaptable for individual owners promoting their own property. Inquiries are guided by
// questions (dates, area, guests, budget), not an open AI bot. Same structure as Oikos, in the site's only light
// theme (app/globals.css .theme-nostos).

const description =
  "Alquileres temporarios en Punta del Este, Rocha y Canelones: publique propiedades, reciba consultas ordenadas las 24 horas y coordine reservas. Para inmobiliarias y propietarios particulares.";

export const metadata: Metadata = {
  title: "Nostos | Alquileres temporarios y de temporada en la costa | Pegasus Pixels",
  description,
  // Own title and URL for the share card; the image falls back to the site default (/og/default.jpg) until this page gets its own.
  openGraph: {
    title: "Nostos | Alquileres temporarios y de temporada en la costa | Pegasus Pixels",
    description,
    url: "/nostos",
    siteName: "Pegasus Pixels",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Pegasus Pixels: infraestructura digital para empresas modernas" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

const content: ProductLandingContent = {
  desktopCards: true,
  framelessMockups: true,
  fullHeightHero: true,
  boxless: true,
  themeClass: "theme-nostos",
  ctaTone: "theme",
  eyebrow: "Nostos — Alquileres temporarios y de temporada",
  brand: "Nostos",
  headline: "Alquileres en la costa, ordenados y listos para consultar.",
  subheadline:
    "Para inmobiliarias enfocadas en alquileres, y adaptable para propietarios particulares, en Punta del Este, Rocha y Canelones: publique sus propiedades, reciba consultas ordenadas las 24 horas y coordine reservas sin perder mensajes entre chats.",
  // Second hero button: full-screen video on phones, the player page on desktop (config/videos.ts). WhatsApp stays
  // in the closing CTA and contact.
  secondaryCta: { label: "▶ Ver video", href: "/videos/nostos", video: "/video/nostos-promo-v1.mp4" },
  heroPlaceholder: "Catálogos de Nostos en el celular: una casa de verano en Punta del Este y una cabaña de propietario en Rocha, con precio por noche y consulta de fechas",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/nostos-*.html -> public/nostos/*.webp (npm run mockups -- nostos-page).
  heroImage: "/nostos/nostos-hero-v1.webp",
  pillars: [],
  features: [],
  // No step-by-step walkthrough: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Lo que gana con Nostos",
    items: [
      { icon: Images, title: "Catálogo costero ágil y claro", text: "Publique y actualice sus alquileres con fotos limpias, zona, capacidad y disponibilidad, desde el celular o la computadora." },
      { icon: ListChecks, title: "Consultas ordenadas 24/7", text: "Un guiado por preguntas clave (fechas, zona, huéspedes, presupuesto) para captar interesados sin perder mensajes fuera de hora." },
      { icon: CalendarCheck, title: "Disponibilidad bajo control", text: "El estado de cada propiedad, claro, para no ofrecer fechas ya reservadas o comprometidas." },
      { icon: MessageSquareText, title: "Seguimiento comercial simple", text: "Consultas y contactos ordenados para responder más rápido, coordinar visitas y cerrar alquileres." },
      { icon: MapPin, title: "Acompañamiento local directo", text: "Puesta en marcha y soporte cercano en Punta del Este, Maldonado, Uruguay, para inmobiliarias y para propietarios particulares. Sin desarrollos a medida." },
    ],
  },
  examples: {
    eyebrow: "Ejemplos",
    title: "Alquileres en la costa, listos para consultar",
    subtitle: "Así se ve Nostos para una inmobiliaria en Punta del Este, otra en Canelones y un propietario particular en Rocha.",
    items: [
      { image: "/nostos/nostos-pde-v1.webp", alt: "Catálogo de una inmobiliaria de alquileres en Punta del Este, con una casa de verano frente al mar, precio por noche y consulta de fechas", title: "Casa de verano — Punta del Este", text: "Brisa Alquileres: zona, capacidad, estadía y consulta rápida." },
      { image: "/nostos/nostos-canelones-v1.webp", alt: "Catálogo de alquileres en Canelones, con un apartamento con vista al mar en Atlántida y escapadas de temporada", title: "Apartamento en la costa — Canelones", text: "Costa Atlántida: temporada o escapadas, con datos clave y consulta directa." },
      { image: "/nostos/nostos-rocha-v1.webp", alt: "Página de un propietario particular en Rocha, con una cabaña entre dunas en La Pedrera, precio por noche y consulta de fechas", title: "Cabaña en la costa — Rocha", text: "Cabaña Mar de Fondo: un propietario particular promueve su unidad." },
    ],
  },
  matrix: [],
  cta: {
    heading: "Coordinemos una demostración con sus alquileres.",
    body: "Le muestro Nostos con propiedades de ejemplo y cómo llegan las consultas, en una demo breve y sin compromiso.",
    label: "Solicitar Demostración",
    note: "Respuesta directa, sin intermediarios.",
  },
};

export default function NostosPage() {
  return <ProductLanding content={content} />;
}
