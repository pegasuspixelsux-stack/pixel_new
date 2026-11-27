// config/navigation.ts
// Main navigation shared by the header (desktop and mobile drawer) and the footer, so labels and paths stay identical.

import { serviceLinks } from "@/config/service-links";

export interface NavItem {
  label: string;
  href: string;
  /** Short line under the label in dropdown panels. */
  description?: string;
  /** Renders a dropdown in the header and an accordion in the mobile drawer. */
  children?: NavItem[];
}

// Vertical products, grouped under "Sistemas" in the header.
const systems: NavItem[] = [
  { label: "Dealio", href: "/dealio", description: "Catálogo de unidades y captación de interesados para automotoras." },
  { label: "Nostos", href: "/nostos", description: "Alquileres temporarios en la costa, para inmobiliarias y propietarios." },
  { label: "Oikos", href: "/oikos", description: "Catálogo de propiedades y consultas ordenadas para inmobiliarias." },
  { label: "Merkado", href: "/merkado", description: "Pedidos online para locales gastronómicos y comercios de cercanía." },
  { label: "Merkado B2B", href: "/merkado-b2b", description: "Portal de pedidos diarios que las distribuidoras le dan a sus clientes." },
];

// One visible service page for now, so "Servicios" is a plain link to it (a dropdown again once there are more).
const serviciosNav: NavItem =
  serviceLinks.length === 1
    ? { label: "Servicios", href: `/servicios/${serviceLinks[0].slug}` }
    : { label: "Servicios", href: `/servicios/${serviceLinks[0].slug}`, children: serviceLinks.map((s) => ({ label: s.label, href: `/servicios/${s.slug}` })) };

// Header: Inicio | Sistemas ▾ | Servicios ▾ | Nosotros (Merkado B2B lives under Sistemas) (the button goes to the contact form).
export const mainNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  { label: "Sistemas", href: "/dealio", children: systems },
  serviciosNav,
  { label: "Nosotros", href: "/nosotros" },
];

// Footer: the full flat list, including the pages that no longer have a place in the header.
export const footerNav: NavItem[] = [
  { label: "Inicio", href: "/" },
  ...systems,
  { label: "Servicios", href: "/servicios/marketing-y-web" },
  { label: "Nosotros", href: "/nosotros" },
  { label: "Contacto", href: "#contacto" },
];
