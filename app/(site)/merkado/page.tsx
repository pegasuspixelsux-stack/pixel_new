import type { Metadata } from "next";
import { Clock, MapPin, MessageSquareOff, Repeat, Smartphone, Sparkles } from "lucide-react";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";

// Merkado (always with K): online ordering for restaurants and neighborhood shops (pizzerías, hamburgueserías,
// pastas, rotiserías, sushi, cafeterías, minimercados). Same structure as the Merkado B2B page, in a wine/bordó theme.
const description =
  "Pedidos online para locales gastronómicos y comercios de cercanía: catálogo con fotos y precios, pedidos rápidos desde el celular y acompañamiento local en Punta del Este.";

export const metadata: Metadata = {
  title: "Merkado | Pedidos online para locales gastronómicos y comercios | Pegasus Pixels",
  description,
  // Own title and URL for the share card; the image falls back to the site default (/og/default.jpg) until this page gets its own.
  openGraph: {
    title: "Merkado | Pedidos online para locales gastronómicos y comercios | Pegasus Pixels",
    description,
    url: "/merkado",
    siteName: "Pegasus Pixels",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Pegasus Pixels: infraestructura digital para empresas modernas" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

const content: ProductLandingContent = {
  // Same blocks as Merkado B2B: hero, one benefits grid, examples, other business types, closing CTA + contact.
  desktopCards: true,
  framelessMockups: true,
  fullHeightHero: true,
  boxless: true,
  // Dark wine / bordó background with a warm cream accent (app/globals.css .theme-merkado), matching CTA banner.
  themeClass: "theme-merkado",
  ctaTone: "theme",
  eyebrow: "⚡ Pedidos online para locales gastronómicos y comercios de cercanía",
  brand: "Merkado",
  headline: "Pedidos rápidos para su local, sin llamadas ni audios.",
  subheadline:
    "Sus clientes eligen del catálogo con fotos y precios, desde el celular o la computadora, y envían el pedido listo. Usted lo recibe completo y ordenado.",
  // Second hero button: full-screen video on phones, the player page on desktop (config/videos.ts). WhatsApp stays
  // in the closing CTA and contact.
  secondaryCta: { label: "▶ Ver video", href: "/videos/merkado", video: "/video/merkado-promo-v1.mp4" },
  heroPlaceholder: "Catálogos de Merkado en el celular: una hamburguesería y una pizzería con sus ofertas y productos",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/merkado-*.html -> public/merkado/*.webp (npm run mockups -- merkado-retail).
  heroImage: "/merkado/merkado-hero-v1.webp",
  pillars: [],
  features: [],
  // No step-by-step walkthrough: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Lo que gana su local",
    items: [
      { icon: Smartphone, title: "Pedidos en pocos toques", text: "Sus clientes arman el pedido desde el celular o la computadora, a su ritmo, sin esperar que atiendan el teléfono." },
      { icon: MessageSquareOff, title: "Menos errores, sin audios", text: "Cada pedido llega escrito y completo: productos, cantidades, aclaraciones y forma de entrega." },
      { icon: Sparkles, title: "Catálogo claro y tentador", text: "Fotos, precios y descripciones siempre al día. Lo que no hay se pausa en un momento." },
      { icon: Repeat, title: "El pedido de siempre, rápido", text: "Los clientes habituales repiten su pedido favorito o lo arman en segundos." },
      { icon: Clock, title: "Promos y combos destacados", text: "La oferta del día aparece primero, en la portada del catálogo, para vender más en cada pedido." },
      { icon: MapPin, title: "Acompañamiento local", text: "Puesta en marcha y soporte directo en Punta del Este, Maldonado, Uruguay. Sin desarrollos a medida." },
    ],
  },
  examples: {
    eyebrow: "Ejemplos",
    title: "Un catálogo con la identidad de cada local",
    subtitle: "Así se ve Merkado en tres rubros: sus colores, su logo y sus promos.",
    items: [
      { image: "/merkado/merkado-burger-v1.webp", alt: "Catálogo de una hamburguesería en naranja, con combo del día y hamburguesas, papas y aros de cebolla", title: "La Brasa Burgers", text: "Hamburguesas: combos, extras y papas." },
      { image: "/merkado/merkado-pizza-v1.webp", alt: "Catálogo de una pizzería en rojo sobre fondo oscuro, con promo 2x1 y pizzas por tamaño", title: "Lo de Nino", text: "Pizzería: promos del día y pizzas por tamaño." },
      { image: "/merkado/merkado-pastas-v1.webp", alt: "Catálogo de una fábrica de pastas en dorado sobre fondo crema, con ravioles caseros y pastas por kilo", title: "Pastas La Nonna", text: "Pastas frescas: por kilo, con salsas." },
    ],
  },
  categories: {
    eyebrow: "Otros rubros",
    title: "Para los pedidos de todos los días",
    subtitle: "Los rubros que más se piden por delivery y para llevar en Punta del Este.",
    items: [
      { image: "/merkado/rubros/empanadas.webp", alt: "Empanadas doradas en un plato", title: "Empanadas y rotisería", text: "Por docena, platos del día y minutas." },
      { image: "/merkado/rubros/chivito.webp", alt: "Sándwich de carne con queso", title: "Chivitos y sándwiches", text: "Chivitos, sándwiches y milanesas al pan." },
      { image: "/merkado/rubros/sushi.webp", alt: "Bandeja de sushi con rolls y nigiris", title: "Sushi", text: "Piezas, combinados y promos por cantidad." },
      { image: "/merkado/rubros/helado.webp", alt: "Cucurucho de helado con bochas de colores", title: "Cafetería y heladería", text: "Helados por kilo, café y pastelería." },
      { image: "/merkado/rubros/minimercado.webp", alt: "Interior de un minimercado con frutas y verduras", title: "Minimercado y bebidas", text: "Almacén, bebidas y pedidos para el fin de semana." },
    ],
  },
  matrix: [],
  cta: {
    heading: "Véalo funcionando con el menú de su local.",
    body: "Le muestro Merkado con sus productos y precios de ejemplo, en una demo breve y sin compromiso.",
    label: "Solicitar Demostración",
    note: "Respuesta directa, sin intermediarios.",
  },
};

export default function MerkadoPage() {
  return <ProductLanding content={content} />;
}
