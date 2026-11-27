import type { Metadata } from "next";
import { Clock, LayoutDashboard, MapPin, PhoneOff, Repeat, Smartphone, Tags } from "lucide-react";
import ProductLanding, { type ProductLandingContent } from "@/components/ProductLanding";
import { siteConfig } from "@/config/site.config";

const whatsappHref = `https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`;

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
  // Same layout as the Dealio page: two-column hero and pillar cards with the text left and the mockup right.
  desktopCards: true,
  workflowFirst: true,
  // Pillar cards on the dark surface (white text, cyan icons) instead of white cards.
  warmPillars: true,
  // Transparent mockups sit straight on the page, without the image box.
  framelessMockups: true,
  // Hero fills the screen below the navbar, text centered vertically; stats follow in their own band.
  fullHeightHero: true,
  // No cards or panels: text and images sit directly on the page.
  boxless: true,
  // Dark green page background with lighter green glows (app/globals.css), and a matching CTA banner.
  themeClass: "theme-merkado-b2b",
  ctaTone: "theme",
  eyebrow: "⚡ Portal de pedidos B2B para distribuidoras y mayoristas",
  brand: "Merkado B2B",
  headline: "El portal de pedidos diarios para uso de sus clientes.",
  subheadline:
    "Restaurantes, comercios y compradores comerciales consultan su catálogo y sus precios, repiten el pedido de todos los días y lo envían en minutos. Sin llamadas cruzadas ni pedidos transcritos a mano.",
  secondaryCta: { label: "Hablar por WhatsApp", href: whatsappHref, external: true },
  heroPlaceholder: "Panel de pedidos de Merkado B2B en escritorio y catálogo del cliente en el celular",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/*.html -> public/merkado-b2b/*.webp (npm run mockups -- merkado-b2b; filenames carry the version, see MERKADO_VERSION).
  heroImage: "/merkado-b2b/hero-v2.webp",
  stats: [
    { value: "1 clic", text: "Para repetir el pedido habitual y ajustar solo lo que cambia." },
    { value: "24/7", text: "Sus clientes envían pedidos también fuera del horario de oficina." },
    { value: "0", text: "Pedidos para transcribir a mano: todo llega completo y ordenado." },
  ],
  pillars: [
    {
      icon: Smartphone,
      title: "Catálogo y Precios por Cuenta",
      text: "Cada cliente ve su catálogo con sus propios precios y condiciones, siempre actualizados.",
      placeholder: "Catálogo móvil con la lista de precios de la cuenta del cliente",
      image: "/merkado-b2b/pillar-catalogo-v2.webp",
    },
    {
      icon: Repeat,
      title: "Pedido Habitual en un Clic",
      text: "Lo de siempre se repite en un clic y se ajusta solo lo que cambia. El pedido diario sale en minutos.",
      placeholder: "Pedido habitual en el celular, listo para repetir y ajustar cantidades",
      image: "/merkado-b2b/pillar-habitual-v2.webp",
    },
    {
      icon: LayoutDashboard,
      title: "Todos los Pedidos en un Solo Lugar",
      text: "Los pedidos llegan completos y ordenados a su panel, listos para preparar. Sin transcribir nada a mano.",
      placeholder: "Panel de escritorio con los pedidos del día",
      image: "/merkado-b2b/pillar-panel-v2.webp",
      stacked: true,
    },
  ],
  features: [
    {
      id: "cliente",
      eyebrow: "Para sus clientes",
      title: "El pedido de todos los días, en pocos clics.",
      items: [
        "Repiten su pedido habitual sin volver a buscar.",
        "Encuentran rápido lo que necesitan, por rubro.",
        "Piden desde el celular o la computadora, a cualquier hora.",
      ],
      placeholder: "Catálogo y resumen del pedido en el celular del cliente",
      image: "/merkado-b2b/feature-cliente-v2.webp",
      reverse: false,
    },
    {
      id: "comercio",
      eyebrow: "Para la distribuidora",
      title: "Menos llamadas, menos errores, más pedidos.",
      items: [
        "Precios por rubro o por cliente, actualizados en segundos.",
        "Menos tiempo administrativo y menos errores de transcripción.",
        "Puesta en marcha y soporte local directo en Punta del Este.",
      ],
      placeholder: "Panel de escritorio con las listas de precios por cliente",
      image: "/merkado-b2b/feature-comercio-v2.webp",
      reverse: true,
    },
  ],
  // No step-by-step walkthrough on this page: an empty list hides the "Cómo funciona" section.
  workflowTitle: "",
  steps: [],
  benefits: {
    eyebrow: "Beneficios",
    title: "Hecho para la Distribución Mayorista",
    subtitle: "Pedidos diarios más rápidos para sus clientes y menos trabajo administrativo para su equipo.",
    items: [
      { icon: Clock, title: "Pedidos Diarios Ágiles", text: "Sus clientes arman y envían el pedido del día en minutos, desde el celular o la computadora, a cualquier hora." },
      { icon: PhoneOff, title: "Menos Transcripción y Errores", text: "Los pedidos llegan completos y ordenados. Sin llamadas cruzadas, audios ni tipeo a mano." },
      { icon: Tags, title: "Precios y Condiciones por Cuenta", text: "Cada cliente ve su catálogo con sus precios y condiciones. Usted los actualiza al instante." },
      { icon: Repeat, title: "El Pedido Habitual en 1 Clic", text: "El cliente repite lo de siempre y ajusta solo lo que cambia." },
      { icon: MapPin, title: "Acompañamiento Local Directo", text: "Puesta en marcha y atención directa desde Punta del Este, Maldonado, Uruguay. Sin desarrollos a medida." },
    ],
  },
  matrix: [
    { problem: "Pedidos por teléfono y llamadas cruzadas", result: "Pedidos que entran solos, a cualquier hora" },
    { problem: "Pedidos transcritos a mano, con errores", result: "Pedidos estructurados, con producto, cantidad y cliente" },
    { problem: "El mismo pedido armado desde cero cada día", result: "Pedido habitual repetido en un clic" },
    { problem: "Clientes que preguntan precios uno por uno", result: "Catálogo con precios por cuenta, 24/7" },
    { problem: "Cambios de precio que tardan en llegar a todos", result: "Precios actualizados al instante desde el panel" },
  ],
  faq: {
    eyebrow: "Preguntas frecuentes",
    title: "Preguntas Frecuentes",
    items: [
      { q: "¿Es un desarrollo a medida?", a: "No. Es una plataforma estándar para distribuidoras y mayoristas, con puesta en marcha y acompañamiento local directo." },
      { q: "¿Es necesario reemplazar nuestro sistema de facturación actual?", a: "No. Merkado B2B se suma a su forma de trabajar: los pedidos confirmados pasan a su sistema de facturación actual." },
      { q: "¿Mis clientes pueden ver los precios de otros clientes?", a: "No. Cada cuenta ve solo su catálogo, sus precios y sus condiciones." },
      { q: "¿Los preventistas pueden usar la plataforma en calle?", a: "Sí. Pueden tomar pedidos desde el celular, con el catálogo y los precios de cada cliente." },
    ],
  },
  cta: {
    heading: "Dele a sus clientes un portal para el pedido de todos los días.",
    body: "Solicite una demostración o escríbame por WhatsApp al +598 91 028 324 o a pegasus.pixels.ux@gmail.com. Atención local directa en Punta del Este, Maldonado, Uruguay.",
    label: "Solicitar Demostración",
    note: "Le muestro el portal funcionando con productos y precios de su rubro.",
  },
};

export default function MerkadoB2BPage() {
  return <ProductLanding content={content} />;
}
