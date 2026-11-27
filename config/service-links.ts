// config/service-links.ts
// Name and URL of each service page, in the order they appear in the navbar "Servicios" dropdown and the footer.
// Kept separate from config/service-pages.ts (the full page copy) because the navbar and footer import it, and long
// copy would add to every page's JavaScript.
//
// The four "Ecosistema digital de conversión" slugs must match the records in config/service-pages.ts. DoorDash and
// Ingeniería de Menú and Marketing y Sitios Web have their own static pages under app/(site)/servicios/.

export const serviceLinks = [
  { label: "Marketing y Sitios Web", footerLabel: "Marketing Digital y Sitios Web", slug: "marketing-y-web" },
  // Hidden from the nav and footer (not part of the Punta del Este focus), but the pages still exist by URL:
  // catalogos-digitales, agente-de-calificacion, conexion-directa, pipeline-de-seguimiento, doordash, ingenieria-de-menu.
] as const;
