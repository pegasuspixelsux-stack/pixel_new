import type { LeadgenConfig } from "./config";

// Oikos: real estate agencies show properties and receive inquiries guided by questions (budget, area, operation,
// home or investment). Fictional agency from the /oikos page examples; photos from scripts/mockups/merkado-b2b/photos.
export const oikosConfig: LeadgenConfig = {
  brand: "Oikos",
  store: { name: "Lomas Inmobiliaria", color: "#2f5d50", soft: "#dfeae6", logo: "🏡", tint: "47,93,80" },
  hook: {
    title: "Más consultas, sin:",
    pains: ["Mensajes perdidos", "Consultas sin datos", "Ya reservadas"],
    search: "Barrio, dormitorios, precio…",
    hero: { photo: "prop-hero-casa.webp", kicker: "Venta · Pinares", title: "Residencia con piscina", price: "US$ 890.000", sub: "4 dorm. · 380 m²", cta: "Consultar" },
    listTitle: "Propiedades destacadas",
    rows: [
      { photo: "prop-casa-piscina.webp", name: "Lugano", meta: "Casa · 4 dorm.", price: "US$ 980.000" },
      { photo: "prop-casa-arbol.webp", name: "Cantegril", meta: "Casa · 3 dorm.", price: "US$ 640.000" },
      { photo: "prop-living.webp", name: "Península", meta: "Apto. · 2 dorm.", price: "US$ 245.000" },
    ],
  },
  catalog: {
    caption: "Cartera al día",
    title: "Su cartera, siempre al día.",
    body: "Filtros rápidos para el comprador y cada propiedad con su estado: sin ofrecer las ya reservadas.",
    filters: ["Todas", "Casas", "Aptos.", "Terrenos"],
    selected: "Casas",
    items: [
      { photo: "prop-casa-piscina.webp", name: "Lugano", meta: "Casa · 4 dorm.", price: "US$ 980.000", type: "Casas" },
      { photo: "prop-living.webp", name: "Península", meta: "Apto. · 2 dorm.", price: "US$ 245.000", type: "Aptos." },
      { photo: "prop-casa-noche.webp", name: "Rincón", meta: "Casa · 3 dorm.", price: "US$ 890.000", type: "Casas", reserved: true },
      { photo: "prop-casa-arbol.webp", name: "Cantegril", meta: "Casa · 3 dorm.", price: "US$ 640.000", type: "Casas" },
    ],
    reservedLabel: "Reservada",
  },
  inquiry: {
    caption: "Consultas ordenadas",
    title: "Cada consulta llega guiada y clara.",
    body: "Operación, presupuesto y zona, para saber quién busca vivienda y quién invierte.",
    item: { photo: "prop-hero-casa.webp", title: "Residencia con piscina", meta: "Pinares · US$ 890.000" },
    formTitle: "Consultar por esta propiedad",
    answers: [
      { q: "Operación", a: "Compra" },
      { q: "Presupuesto", a: "US$ 800 – 950 mil" },
      { q: "¿Vivienda o inversión?", a: "Vivienda" },
    ],
    send: "Enviar consulta",
    toast: "Consulta recibida · lista para el asesor",
  },
  leads: {
    caption: "Seguimiento ordenado",
    title: "Interesados listos para el seguimiento.",
    body: "Cada consulta con su propiedad y sus datos, para que cada asesor organice llamadas y visitas.",
    panelTitle: "Consultas",
    panelSub: "Lomas Inmobiliaria · esta semana",
    rows: [
      { name: "Valeria S.", item: "Residencia Pinares", detail: "Compra · vivienda", time: "21:40", hot: true, tag: "Visita a coordinar" },
      { name: "Jorge M.", item: "Apto. Península", detail: "Inversión · contado", time: "18:12", hot: true, tag: "Llamar hoy" },
      { name: "Paula R.", item: "Casa Lugano", detail: "Compra · financiación", time: "15:05", hot: false, tag: "Seguimiento" },
      { name: "Diego F.", item: "Casa Beverly Hills", detail: "Alquiler anual", time: "10:31", hot: false, tag: "Seguimiento" },
    ],
    badge: "0 consultas perdidas fuera de hora",
  },
};

// Nostos: coastal rentals for agencies and individual owners; inquiries guided by dates, area, guests and budget.
export const nostosConfig: LeadgenConfig = {
  brand: "Nostos",
  store: { name: "Brisa Alquileres", color: "#0f8a96", soft: "#d8f1f3", logo: "🏖️", tint: "15,138,150" },
  hook: {
    title: "Alquileres, sin:",
    pains: ["Chats cruzados", "Fechas ya reservadas", "Consultas sin datos"],
    search: "Zona, fechas, huéspedes…",
    hero: { photo: "coast-hero-casa.webp", kicker: "Temporada · Punta del Este", title: "Casa frente al mar", price: "US$ 320/noche", sub: "8 huéspedes · mín. 7 noches", cta: "Consultar fechas" },
    listTitle: "Disponibles",
    rows: [
      { photo: "prop-casa-piscina.webp", name: "Pinares", meta: "Casa · 8 huésp.", price: "US$ 280/n" },
      { photo: "coast-hero-cabana.webp", name: "La Pedrera", meta: "Cabaña · 4 huésp.", price: "US$ 85/n" },
      { photo: "coast-hero-apto.webp", name: "Atlántida", meta: "Apto. · 4 huésp.", price: "US$ 110/n" },
    ],
  },
  catalog: {
    caption: "Disponibilidad al día",
    title: "Cada propiedad, con sus fechas.",
    body: "Filtros por zona y huéspedes, y cada alquiler con su estado: sin ofrecer fechas ya reservadas.",
    filters: ["Todas", "Punta", "Rocha", "Canelones"],
    selected: "Punta",
    items: [
      { photo: "prop-casa-piscina.webp", name: "Pinares", meta: "Casa · 8 huésp.", price: "US$ 280/n", type: "Punta" },
      { photo: "coast-hero-cabana.webp", name: "La Pedrera", meta: "Cabaña · 4 huésp.", price: "US$ 85/n", type: "Rocha" },
      { photo: "prop-villa.webp", name: "La Barra", meta: "Casa · 6 huésp.", price: "US$ 240/n", type: "Punta", reserved: true },
      { photo: "coast-living.webp", name: "Playa Brava", meta: "Apto. · 4 huésp.", price: "US$ 150/n", type: "Punta" },
    ],
    reservedLabel: "Reservado",
  },
  inquiry: {
    caption: "Consultas ordenadas",
    title: "Cada consulta llega con sus fechas.",
    body: "Fechas, huéspedes y presupuesto, también fuera de hora y sin chats cruzados.",
    item: { photo: "coast-hero-casa.webp", title: "Casa frente al mar", meta: "Punta del Este · US$ 320/noche" },
    formTitle: "Consultar disponibilidad",
    answers: [
      { q: "Fechas", a: "3 al 10 de enero" },
      { q: "Huéspedes", a: "6 adultos" },
      { q: "Presupuesto por noche", a: "Hasta US$ 350" },
    ],
    send: "Consultar fechas",
    toast: "Consulta recibida · fechas disponibles",
  },
  leads: {
    caption: "Seguimiento simple",
    title: "Consultas listas para confirmar.",
    body: "Cada contacto con su propiedad y sus fechas, para responder rápido y cerrar el alquiler.",
    panelTitle: "Consultas",
    panelSub: "Brisa Alquileres · temporada 2027",
    rows: [
      { name: "Familia Pérez", item: "Casa frente al mar", detail: "3–10 ene · 6 huésp.", time: "22:05", hot: true, tag: "Confirmar seña" },
      { name: "Sofía L.", item: "Apto. Brava", detail: "15–22 ene · 4 huésp.", time: "19:48", hot: true, tag: "Responder hoy" },
      { name: "Martín G.", item: "Casa con piscina", detail: "Febrero · 8 huésp.", time: "16:20", hot: false, tag: "Seguimiento" },
      { name: "Carla V.", item: "Cabaña Rocha", detail: "Carnaval · 4 huésp.", time: "11:02", hot: false, tag: "Seguimiento" },
    ],
    badge: "0 consultas perdidas entre chats",
  },
};
