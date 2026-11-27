// Copy for /servicios/marketing-y-web (growth services outside the platforms: Meta Ads, Google Ads, websites,
// tracking). Keyed by locale so EN and PT can be added later without touching the page: add `en` / `pt` objects with
// the same shape and pick one by route or locale.
//
// Placeholders still to fill in are written as [PLACEHOLDER] (search for "[" in this file).

export type MarketingLocale = "es";

export interface MarketingCopy {
  meta: { title: string; description: string };
  hero: { label: string; title: string; subtitle: string; primaryCta: string; whatsappCta: string };
  services: {
    eyebrow: string;
    title: string;
    intro: string;
    items: { title: string; text: string; points: { label: string; text: string }[] }[];
  };
  seasonPack: { eyebrow: string; title: string; text: string; includes: string[]; pricePrefix: string; price: string; priceNote: string; cta: string };
  audience: { eyebrow: string; title: string; intro: string; items: string[] };
  process: { eyebrow: string; title: string; intro: string; steps: { title: string; time: string; text: string }[]; stepCta: string };
  platforms: { eyebrow: string; title: string; intro: string; items: { name: string; text: string; href: string }[] };
  faq: { eyebrow: string; title: string; intro: string; items: { q: string; a: string }[] };
}

export const marketingCopy: Record<MarketingLocale, MarketingCopy> = {
  es: {
    meta: {
      title: "Agencia de marketing digital en Punta del Este | Meta Ads, Google Ads y diseño web | Pegasus Pixels",
      description:
        "Meta Ads y Google Ads en Uruguay, diseño web y landing pages en Punta del Este. Experiencia de agencia en Estados Unidos, ahora local en Maldonado: campañas y sitios listos antes de la temporada.",
    },
    hero: {
      label: "Servicios de crecimiento",
      title: "Más reservas y consultas esta temporada.",
      subtitle:
        "Experiencia en una agencia de Estados Unidos gestionando campañas de Meta y Google Ads y creando sitios web, ahora trabajando con negocios locales en Punta del Este y Maldonado.",
      primaryCta: "Pedí tu revisión gratis",
      whatsappCta: "Hablar por WhatsApp",
    },
    services: {
      eyebrow: "Qué hacemos",
      title: "Campañas y sitios que traen clientes.",
      intro: "Cuatro servicios que se combinan según lo que tu negocio necesita para la temporada.",
      items: [
        {
          title: "Meta Ads (Facebook e Instagram)",
          text: "Campañas pensadas para que el cliente te escriba: chats de WhatsApp y formularios de contacto, no solo likes.",
          points: [
            { label: "Mensajes y formularios", text: "Anuncios que abren un chat de WhatsApp o un formulario de consulta." },
            { label: "Segmentación por mercado", text: "Buenos Aires, Córdoba, São Paulo, Porto Alegre y Montevideo." },
            { label: "Retargeting", text: "Volvés a mostrarte a quien ya visitó tu sitio o tus redes." },
          ],
        },
        {
          title: "Google Ads",
          text: "Aparecé cuando alguien ya está buscando lo que ofrecés, en el momento en que está por decidir.",
          points: [
            { label: "Búsquedas con intención", text: "Términos como «alquiler punta del este» o «rent a car punta del este»." },
            { label: "Seguimiento de conversiones", text: "Sabés qué búsquedas terminan en una consulta o reserva." },
            { label: "Perfil de Google Business", text: "Ficha optimizada para aparecer en Maps y en búsquedas locales." },
          ],
        },
        {
          title: "Sitios web y landing pages",
          text: "Sitios rápidos y claros, hechos para convertir visitas en consultas desde el celular.",
          points: [
            { label: "Framer o WordPress", text: "La herramienta adecuada para tu negocio, fácil de mantener." },
            { label: "Mobile-first y en tres idiomas", text: "Español, inglés y portugués, con WhatsApp integrado." },
            { label: "Rápido y con SEO local", text: "Carga veloz y estructura lista para búsquedas en Punta del Este." },
          ],
        },
        {
          title: "Medición y reportes",
          text: "Todo medido desde el primer día, y un informe mensual en lenguaje simple.",
          points: [
            { label: "Meta Pixel y Conversions API", text: "Seguimiento confiable de las acciones que importan." },
            { label: "GA4 y Google Tag Manager", text: "Analítica ordenada para tomar decisiones con datos." },
            { label: "Reporte mensual", text: "Qué se invirtió, qué funcionó y qué hacemos el mes siguiente." },
          ],
        },
      ],
    },
    seasonPack: {
      eyebrow: "Paquete Temporada",
      title: "Anuncios y landing page funcionando en 5 a 7 días.",
      text: "Para llegar a la temporada con todo listo: una landing page enfocada en consultas y campañas activas en Meta y Google.",
      includes: ["Landing page en español, inglés y portugués", "Campañas de Meta Ads y Google Ads", "Medición de conversiones configurada", "WhatsApp integrado"],
      pricePrefix: "Desde USD",
      price: "[PRECIO]",
      priceNote: "Gestión de campañas. El presupuesto de anuncios lo pagás directo a Meta y Google.",
      cta: "Quiero el Paquete Temporada",
    },
    audience: {
      eyebrow: "Para quién es",
      title: "Negocios de Punta del Este que necesitan clientes.",
      intro: "No hace falta cambiar de software: trabajamos sobre lo que ya tenés para traerte más consultas.",
      items: ["Inmobiliarias", "Alquileres temporarios", "Restaurantes y paradores", "Hoteles y posadas", "Rent-a-car", "Comercios"],
    },
    process: {
      eyebrow: "Cómo trabajamos",
      title: "De la revisión al lanzamiento, en días.",
      intro: "Un proceso corto y claro, pensado para llegar a tiempo a la temporada.",
      steps: [
        { title: "Revisión gratis", time: "Sin costo", text: "Miramos tus anuncios, tu sitio y tu ficha de Google, y te decimos qué mejorar primero." },
        { title: "Propuesta y plan", time: "24 a 48 hs", text: "Te pasamos un plan concreto: canales, mercados, presupuesto sugerido y qué entregamos." },
        { title: "Lanzamiento en días", time: "5 a 7 días", text: "Configuramos la medición, armamos la landing y salimos con las campañas." },
        { title: "Optimización y reporte", time: "Semanal y mensual", text: "Ajustamos las campañas cada semana y te enviamos un reporte mensual en lenguaje simple." },
      ],
      stepCta: "Pedí tu revisión",
    },
    platforms: {
      eyebrow: "El siguiente paso",
      title: "Cuando tu negocio esté listo, sumá una plataforma.",
      intro: "Las campañas y el sitio se conectan con nuestras plataformas para ordenar las consultas y el seguimiento.",
      items: [
        { name: "Oikos", text: "Para inmobiliarias y desarrollos: catálogo de propiedades y consultas ordenadas.", href: "/oikos" },
        { name: "Dealio", text: "Para automotoras: unidades publicadas e interesados calificados.", href: "/dealio" },
        { name: "Merkado B2B", text: "Para distribuidoras y mayoristas: pedidos diarios sin llamadas ni audios.", href: "/merkado-b2b" },
      ],
    },
    faq: {
      eyebrow: "Preguntas frecuentes",
      title: "Preguntas frecuentes.",
      intro: "Lo que más nos preguntan antes de empezar.",
      items: [
        {
          q: "¿Quién paga el presupuesto de los anuncios?",
          a: "Vos, directamente a Meta y a Google con tu propia tarjeta. Nosotros cobramos solamente la gestión de las campañas.",
        },
        {
          q: "¿En cuánto tiempo sale todo?",
          a: "Con el Paquete Temporada, los anuncios y la landing page quedan funcionando en 5 a 7 días desde que aprobás el plan y tenemos los accesos.",
        },
        {
          q: "¿Hay un plazo mínimo?",
          a: "Sí, trabajamos con un plazo mínimo de [PLAZO MÍNIMO: 3 meses], el tiempo que necesitan las campañas para aprender y optimizarse.",
        },
        {
          q: "¿Las cuentas y el sitio son míos?",
          a: "Sí. Las cuentas de anuncios, la analítica y el sitio web quedan a nombre de tu negocio. Vos mantenés la propiedad de todo.",
        },
        {
          q: "¿Trabajan en inglés y portugués?",
          a: "Sí. Armamos campañas y sitios en español, inglés y portugués para llegar a turistas de Argentina, Brasil y Estados Unidos. [CONFIRMAR: idiomas de atención al cliente]",
        },
      ],
    },
  },
};
