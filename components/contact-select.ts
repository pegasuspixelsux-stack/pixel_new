// Preselecting the contact form's "Solución o plataforma de interés" option (client-safe, no React).
// - On load, Contact reads ?servicio=<value> from the URL.
// - In-page links (ServiceCta) dispatch CONTACT_SELECT_EVENT so the option changes without a reload.

export const CONTACT_SELECT_EVENT = "contact:select";

export const CONTACT_OPTIONS = [
  { value: "merkado-b2b", label: "Merkado B2B (Distribuidoras y Mayoristas)" },
  { value: "dealio", label: "Plataforma Dealio (Automotriz)" },
  { value: "oikos", label: "Plataforma Oikos (Inmobiliaria)" },
  { value: "nostos", label: "Plataforma Nostos (Alquileres)" },
  { value: "merkado", label: "Plataforma Merkado (Catálogos)" },
  { value: "nauta", label: "Plataforma Nauta (Náutica)" },
  // Growth services (/servicios/marketing-y-web)
  { value: "meta-ads", label: "Meta Ads" },
  { value: "google-ads", label: "Google Ads" },
  { value: "sitio-web", label: "Sitio web / Landing" },
  { value: "paquete-temporada", label: "Paquete Temporada" },
  { value: "other", label: "Otro / Consulta general" },
] as const;

export const isContactOption = (v: string | null): v is (typeof CONTACT_OPTIONS)[number]["value"] => !!v && CONTACT_OPTIONS.some((o) => o.value === v);
