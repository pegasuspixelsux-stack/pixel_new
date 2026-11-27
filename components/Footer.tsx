"use client";

import Link from "next/link";
import { Feather } from "lucide-react";
import { siteConfig } from "@/config/site.config";

// Same platforms as the contact form options (Nauta has no landing page yet, so it links to its project page).
// `file` entries are static files (the promo video), opened in a new tab instead of client-side navigation.
const solutions: { label: string; href: string; file?: boolean }[] = [
  { label: "Merkado B2B — Distribuidoras", href: "/merkado-b2b" },
  // Promo videos open their player page (config/videos.ts), which links back to the landing page after playing.
  { label: "Merkado B2B — Video", href: "/videos/merkado-b2b" },
  { label: "Merkado — Video", href: "/videos/merkado" },
  { label: "Dealio — Video", href: "/videos/dealio" },
  { label: "Oikos — Video", href: "/videos/oikos" },
  { label: "Nostos — Video", href: "/videos/nostos" },
  { label: "Dealio — Automotriz", href: "/dealio" },
  { label: "Oikos — Inmobiliario", href: "/oikos" },
  { label: "Nostos — Alquileres", href: "/nostos" },
  { label: "Merkado — Catálogos", href: "/merkado" },
  { label: "Nauta — Náutica", href: "/proyectos/nauta-pde-directorio" },
  { label: "Marketing Digital y Sitios Web", href: "/servicios/marketing-y-web" },
  { label: "Consultoría Tecnológica", href: "/#servicios" },
  { label: "Automatización de Procesos", href: "/#servicios" },
];

const company = [
  { label: "Sobre Nosotros", href: "/nosotros" },
  { label: "Cómo Trabajamos", href: "/#como-trabajamos" },
  { label: "Preguntas Frecuentes", href: "/#faq" },
  { label: "Contacto", href: "/#contacto" },
];


const legal = [
  { label: "Política de Privacidad", href: "#" },
  { label: "Términos de Uso", href: "#" },
  { label: "Política de Cookies", href: "#" },
  // Opens the dashboard; logged-out visitors are sent to the login page first.
  { label: "Admin", href: "/dashboard" },
];

const columnHeading = "mb-4 t-caption font-medium tracking-wider text-fg uppercase";
const columnLink = "t-caption text-fg/60 transition-colors duration-200 hover:text-fg";

export default function Footer() {
  return (
    <footer className="relative z-10 w-full pb-[max(3rem,env(safe-area-inset-bottom))]">
      <div className="mx-auto flex w-full max-w-[1440px] flex-col px-6 pt-12 pb-8 lg:px-16">
        {/* Navigation columns */}
        <div className="grid grid-cols-2 gap-10 border-b border-fg/10 py-12 md:grid-cols-4">
          <div className="col-span-2 flex flex-col gap-4 md:col-span-1">
            <Link href="/" className="flex w-fit items-center gap-2.5">
              <Feather size={18} strokeWidth={1.5} aria-hidden />
              <span className="flex items-baseline gap-1.5">
                <span className="font-inter-display text-[1.0625rem] font-semibold tracking-[-0.01em]">Pegasus</span>
                <span className="t-caption font-medium uppercase tracking-[0.2em]">Pixels</span>
              </span>
            </Link>
            <p className="max-w-xs t-caption text-fg/60">Soluciones y plataformas comerciales para industrias específicas.</p>
          </div>

          <div>
            <p className={columnHeading}>Soluciones</p>
            <ul className="flex flex-col gap-2.5">
              {solutions.map((item) => (
                <li key={item.label}>
                  {item.file ? (
                    <a href={item.href} target="_blank" rel="noopener noreferrer" className={columnLink}>
                      {item.label}
                    </a>
                  ) : (
                    <Link href={item.href} className={columnLink}>
                      {item.label}
                    </Link>
                  )}
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={columnHeading}>Empresa</p>
            <ul className="flex flex-col gap-2.5">
              {company.map((item) => (
                <li key={item.label}>
                  <Link href={item.href} className={columnLink}>
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <p className={columnHeading}>Contacto Directo</p>
            <ul className="flex flex-col gap-2.5 t-caption text-fg/60">
              <li>
                <span className="text-fg">Ubicación:</span> {siteConfig.address.city}, {siteConfig.address.state}, {siteConfig.address.country}
              </li>
              <li>
                <span className="text-fg">Email:</span>{" "}
                <a href={`mailto:${siteConfig.contact.email}`} className="break-all transition-colors duration-200 hover:text-fg">
                  {siteConfig.contact.email}
                </a>
              </li>
              <li>
                <span className="text-fg">Teléfono / WhatsApp:</span>{" "}
                <a href={`https://wa.me/${siteConfig.contact.whatsapp.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="transition-colors duration-200 hover:text-fg">
                  {siteConfig.contact.phone}
                </a>
              </li>
            </ul>
          </div>
        </div>

        {/* Legal */}
        <div className="flex flex-col items-center justify-between gap-4 pt-8 t-caption text-fg/50 md:flex-row">
          <p>© {new Date().getFullYear()} {siteConfig.name}. Todos los derechos reservados.</p>
          <div className="flex flex-wrap items-center justify-center gap-x-6 gap-y-3">
            {legal.map((item) => (
              <a key={item.label} href={item.href} className="transition-colors duration-200 hover:text-fg/80">
                {item.label}
              </a>
            ))}
          </div>
        </div>
      </div>
    </footer>
  );
}
