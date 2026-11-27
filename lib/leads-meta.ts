// Lead stages and platforms, shared by the store, the API, the dashboard charts and the pipeline (client-safe: no
// server imports).

// Pipeline stages in order. "Cerrado" keeps its original value so leads stored before the 6-stage pipeline stay valid.
export const LEAD_STAGES = ["Nuevo", "Contactado", "Demo agendada", "Propuesta enviada", "Cerrado", "Perdido"] as const;
export type LeadStatus = (typeof LEAD_STAGES)[number];
export const isLeadStatus = (v: unknown): v is LeadStatus => typeof v === "string" && (LEAD_STAGES as readonly string[]).includes(v);

// Stage colors: one blue hue light -> dark in pipeline order (ordinal ramp; the lightest step still clears 2:1 on
// white), "Perdido" in neutral gray. Values from the dataviz reference ramp.
export const STAGE_COLORS: Record<LeadStatus, string> = {
  Nuevo: "#84b9f3",
  Contactado: "#519ced",
  "Demo agendada": "#257de0",
  "Propuesta enviada": "#1b64be",
  Cerrado: "#0f4a96",
  Perdido: "#a3a3a3",
};

// Labels for every value the contact form has sent (older form versions included).
export const LEAD_TYPE_LABELS: Record<string, string> = {
  diagnostic: "Diagnóstico operativo",
  doordash: "DoorDash: Registro y Optimización",
  web: "Sitio web y catálogo digital",
  leads: "Captación de leads y automatización",
  systems: "Sistemas de gestión y POS",
  other: "Otro",
  consulting: "Consultoría Tecnológica & Automatización",
  dealio: "Plataforma Dealio (Automotriz)",
  oikos: "Plataforma Oikos (Inmobiliaria)",
  nomos: "Plataforma Nomos (Corporativo)",
  custom: "Desarrollo Web & Sistemas a Medida",
  "merkado-b2b": "Merkado B2B (Distribuidoras y Mayoristas)",
  merkado: "Plataforma Merkado (Catálogos)",
  nauta: "Plataforma Nauta (Náutica)",
  nostos: "Plataforma Nostos (Alquileres)",
  "meta-ads": "Meta Ads",
  "google-ads": "Google Ads",
  "sitio-web": "Sitio web / Landing",
  "paquete-temporada": "Paquete Temporada",
};

// Platforms charted on their own, each with a fixed color (validated categorical palette, slots 1-5 in order);
// every other value folds into "Otros" (neutral gray) so a chart never has more than 6 parts.
export const PLATFORMS = [
  { key: "merkado-b2b", label: "Merkado B2B", color: "#257de0" },
  { key: "dealio", label: "Dealio", color: "#f47230" },
  { key: "oikos", label: "Oikos", color: "#00b894" },
  { key: "merkado", label: "Merkado", color: "#f2a600" },
  { key: "nostos", label: "Nostos", color: "#ee7fac" },
] as const;
export const OTHER_PLATFORM = { key: "otros", label: "Otros", color: "#a3a3a3" } as const;

export const platformOf = (type: string) => PLATFORMS.find((p) => p.key === type) ?? OTHER_PLATFORM;
