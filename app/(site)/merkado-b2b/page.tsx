import type { Metadata } from "next";
import { LayoutDashboard, PhoneOff, Repeat, Smartphone, Tags, TrendingUp, UsersRound } from "lucide-react";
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
  // Same layout as the Dealio page: two-column hero and pillar cards with the text left and the mockup right.
  desktopCards: true,
  workflowFirst: true,
  // Pillar cards on the dark surface (white text, cyan icons) instead of white cards.
  warmPillars: true,
  // Transparent mockups sit straight on the page, without the image box.
  framelessMockups: true,
  // Hero fills the screen below the navbar, text centered vertically; stats follow in their own band.
  fullHeightHero: true,
  eyebrow: "⚡ Portal de pedidos B2B para distribuidoras y mayoristas",
  brand: "Merkado B2B",
  headline: "El portal de pedidos diarios para uso de sus clientes.",
  subheadline:
    "Restaurantes, comercios y compradores comerciales consultan su catálogo y sus precios, repiten el pedido de todos los días y lo envían en minutos. Sin llamadas cruzadas ni pedidos transcritos a mano.",
  heroPlaceholder: "Panel de pedidos de Merkado B2B en escritorio y catálogo del cliente en el celular",
  // Code-rendered mockups: scripts/mockups/merkado-b2b/*.html -> public/merkado-b2b/*.webp (npm run mockups -- merkado-b2b; filenames carry the version, see MERKADO_VERSION).
  heroImage: "/merkado-b2b/hero-v2.webp",
  stats: [
    { value: "1 clic", text: "Para repetir el pedido habitual y ajustar solo lo que cambia." },
    { value: "24/7", text: "Recepción de pedidos, también fuera del horario de oficina." },
    { value: "100%", text: "De los pedidos revisados por su equipo antes de facturar." },
  ],
  pillars: [
    {
      icon: Smartphone,
      title: "Catálogo y Precios por Cuenta",
      text: "Cada cliente entra con su usuario y ve su catálogo por rubro (carnes, pastas, panadería, verduras, secos) con su propia lista de precios.",
      placeholder: "Catálogo móvil con la lista de precios de la cuenta del cliente",
      image: "/merkado-b2b/pillar-catalogo-v2.webp",
    },
    {
      icon: Repeat,
      title: "Pedido Habitual en un Clic",
      text: "El último pedido y los favoritos quedan guardados: el cliente repite, ajusta cantidades o peso y envía. El pedido diario sale en minutos.",
      placeholder: "Pedido habitual en el celular, listo para repetir y ajustar cantidades",
      image: "/merkado-b2b/pillar-habitual-v2.webp",
    },
    {
      icon: LayoutDashboard,
      title: "Recepción Ordenada en el Panel",
      text: "Todos los pedidos llegan estructurados a un solo panel, listos para validar stock, ajustar cantidades y pasar a facturación.",
      placeholder: "Panel de escritorio con los pedidos del día",
      image: "/merkado-b2b/pillar-panel-v2.webp",
      stacked: true,
    },
  ],
  features: [
    {
      id: "cliente",
      eyebrow: "Para sus clientes",
      title: "El pedido de todos los días, en un par de clics.",
      items: [
        "Pedido habitual y favoritos guardados para repetir sin volver a buscar.",
        "Búsqueda ágil por rubro: frescos, cortes de carne, especialidades.",
        "Selección de cantidades o peso, desde el celular o la computadora.",
      ],
      placeholder: "Catálogo y resumen del pedido en el celular del cliente",
      image: "/merkado-b2b/feature-cliente-v2.webp",
      reverse: false,
    },
    {
      id: "comercio",
      eyebrow: "Para la distribuidora",
      title: "Su catálogo y sus precios, siempre al día.",
      items: [
        "Panel para ajustar precios por rubro o por cliente en segundos.",
        "Alta de productos, cuentas de clientes y roles de usuario.",
        "Bandeja única de pedidos entrantes, sin transcribir nada a mano.",
      ],
      placeholder: "Panel de escritorio con las listas de precios por cliente",
      image: "/merkado-b2b/feature-comercio-v2.webp",
      reverse: true,
    },
  ],
  workflowEyebrow: "Cómo funciona",
  workflowTitle: "Cómo funciona para la distribuidora y sus clientes",
  workflowSubtitle:
    "Una plataforma estándar para la distribución mayorista, puesta en marcha y acompañada por nuestro equipo local. Sin desarrollos a medida.",
  steps: [
    {
      role: "Pegasus Pixels / Distribuidora",
      title: "Puesta en Marcha Local",
      text: "Nuestro equipo carga su catálogo, sus listas de precios y las cuentas de sus clientes, y capacita a su oficina.",
      details: [{ label: "Después", text: "soporte local continuo para altas, cambios y dudas del día a día." }],
    },
    {
      role: "Cliente Horeca / Comercio",
      title: "Acceso al Catálogo",
      text: "Cada cliente entra con su usuario desde el celular o la computadora y ve los productos y precios que le corresponden.",
      details: [{ label: "Privacidad", text: "ninguna cuenta ve los precios ni las condiciones de otra." }],
    },
    {
      role: "Cliente Horeca / Comercio",
      title: "El Pedido del Día",
      text: "Repite su pedido habitual o arma uno nuevo, ajusta cantidades o peso y lo envía, a cualquier hora.",
      details: [{ label: "Estado", text: "el pedido ingresa como \"Solicitud Pendiente de Confirmación\", sin prometer stock ni emitir cobro automático." }],
    },
    {
      role: "Oficina Central / Depósito",
      title: "Validación y Despacho",
      text: "Su equipo revisa los pedidos en el panel, ajusta faltantes y confirma. El cliente recibe la actualización al instante.",
      details: [{ label: "Resultado", text: "los datos validados pasan a su sistema de facturación para emitir la factura o el remito." }],
    },
  ],
  objection: {
    eyebrow: "Objeción clave resuelta",
    title: "¿Inventario en tiempo real no automatizado? Ningún problema.",
    highlight: "Merkado B2B no requiere que su depósito cuente con sensores automáticos ni integración de stock en tiempo real para empezar a operar.",
    text: "La plataforma ordena la toma de pedidos de sus clientes. Su equipo administrativo mantiene el 100% del control para revisar el depósito físico, modificar unidades si no hay existencias completas y aprobar la orden antes de generar cualquier factura.",
  },
  benefits: {
    eyebrow: "Capacidades clave",
    title: "Hecho para la Distribución Mayorista",
    subtitle: "Funciones prácticas para tomar el pedido diario de cada cliente sin errores ni demoras.",
    items: [
      { icon: Tags, title: "Listas de Precios por Cliente", text: "Configure tarifas diferenciadas, descuentos por volumen y condiciones comerciales acordadas para cada hotel, restaurante o comercio minorista." },
      { icon: Repeat, title: "Repetición de Pedidos en 1 Clic", text: "Los jefes de cocina y encargados de compras guardan sus \"favoritos habituales\" para reordenar el insumo de la semana en segundos." },
      { icon: PhoneOff, title: "Captura de Pedidos Confiable", text: "Adiós a las llamadas cruzadas, los audios y la transcripción manual. Cada pedido entra estructurado, con producto, cantidad y cliente." },
      { icon: TrendingUp, title: "Precios Siempre al Día", text: "Actualice listas de precios por rubro o familia de productos al instante ante variaciones de costo en origen o frigorífico." },
      { icon: UsersRound, title: "Acceso Claro por Cuenta", text: "Usuarios y permisos para clientes, preventistas en calle y administradores de depósito, cada uno con lo que necesita ver." },
    ],
  },
  simulator: {
    eyebrow: "Simulador interactivo de flujo",
    title: "Experimente la Plataforma",
    subtitle: "Seleccione cada pestaña para visualizar cómo interactúan las tres vistas principales del sistema.",
    tabs: [
      {
        label: "Vista Cliente / Preventista",
        title: "Vista Cliente / Preventista",
        text: "La app que usan sus clientes comerciales, y sus preventistas en la calle, para armar el pedido del día desde el celular con el catálogo y los precios de su propia cuenta.",
        items: [
          "Catálogo por rubro con buscador y la lista de precios asignada a cada cuenta.",
          "Pedido habitual guardado: se repite en un clic y solo se ajustan cantidades o peso.",
          "Resumen con total estimado, fecha de entrega y nota para el depósito antes de enviar.",
          "La orden llega como \"Solicitud de Pedido\" y el cliente sigue su estado hasta que la distribuidora confirma el stock.",
        ],
        device: "mobile-pair",
        placeholder: "Resumen del pedido y solicitud enviada con su estado, en el celular del cliente",
        image: "/merkado-b2b/sim-cliente-pair-v2.webp",
      },
      {
        label: "Panel Admin: Validación de Stock",
        title: "Panel Admin: Validación de Stock",
        text: "Interfaz de escritorio para la oficina central donde se revisa el pedido, se confirman existencias físicas y se ajustan cantidades.",
        device: "desktop",
        placeholder: "Validación de stock en el panel: cantidad pedida frente a confirmada",
        image: "/merkado-b2b/sim-validacion-v2.webp",
      },
      {
        label: "Confirmación y Facturación",
        title: "Confirmación y Facturación",
        text: "Generación del pedido final validado listo para la emisión de factura legal y armado de ruta de entrega.",
        device: "desktop",
        placeholder: "Pedido confirmado, enviado a facturación y asignado a una ruta de reparto",
        image: "/merkado-b2b/sim-confirmacion-v2.webp",
      },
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
      { q: "¿Es un desarrollo a medida?", a: "No. Merkado B2B es una plataforma estándar para la distribución mayorista que se licencia. Lo que se ajusta es la configuración: su catálogo, sus listas de precios y las cuentas de sus clientes. La puesta en marcha y el soporte los hace nuestro equipo local." },
      { q: "¿Es necesario reemplazar nuestro sistema de facturación actual?", a: "No. Merkado B2B funciona como la capa de recepción y validación de pedidos. Una vez confirmada la orden, los datos se pasan a su sistema de facturación habitual." },
      { q: "¿Qué sucede si un cliente pide 50 kg de un corte y solo tenemos 30 kg en depósito?", a: "En la validación, el administrador ajusta la cantidad a 30 kg. El cliente recibe una notificación con la actualización y la factura se emite únicamente por los 30 kg despachados." },
      { q: "¿Mis clientes pueden ver los precios de otros clientes?", a: "No. Cada cuenta comercial accede con sus credenciales y visualiza exclusivamente la lista de precios y condiciones de pago asignadas a su razón social." },
      { q: "¿Los preventistas pueden usar la plataforma en calle?", a: "Sí. Merkado B2B está optimizado para dispositivos móviles, permitiendo a los vendedores tomar pedidos en el local del cliente de manera ágil." },
    ],
  },
  cta: {
    heading: "Dele a sus clientes un portal para el pedido de todos los días.",
    body: "Licencie Merkado B2B: una plataforma estándar para distribuidoras y mayoristas, con puesta en marcha y soporte de nuestro equipo local.",
    label: "Solicitar Demostración de Merkado B2B",
    note: "Le mostramos el portal funcionando con productos y precios de su rubro.",
  },
};

export default function MerkadoB2BPage() {
  return <ProductLanding content={content} />;
}
