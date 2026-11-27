"use client";

import { CONTACT_SELECT_EVENT } from "@/components/contact-select";

// Link to the contact form that also preselects a service. On the same page it picks the option and scrolls to the
// form without a reload (and keeps ?servicio= in the URL); without JavaScript the plain href does the same on load.
export default function ServiceCta({ servicio, className, children }: { servicio: string; className?: string; children: React.ReactNode }) {
  const href = `?servicio=${servicio}#contacto`;
  return (
    <a
      href={href}
      className={className}
      onClick={(e) => {
        const form = document.getElementById("contacto");
        if (!form) return;
        e.preventDefault();
        window.history.replaceState(null, "", href);
        window.dispatchEvent(new CustomEvent(CONTACT_SELECT_EVENT, { detail: servicio }));
        form.scrollIntoView({ behavior: "smooth", block: "start" });
      }}
    >
      {children}
    </a>
  );
}
