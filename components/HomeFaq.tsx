import { Plus } from "lucide-react";

const homeItems = [
  {
    q: "¿En qué se diferencia Pegasus Pixels de una agencia web tradicional?",
    a: "No nos limitamos a diseñar interfaces visuales. Construimos soluciones integrales que combinan desarrollo web de alto rendimiento, automatización de procesos operativos y arquitectura de sistemas a medida para optimizar la rentabilidad de tu negocio.",
  },
  {
    q: "¿Cómo funcionan las plataformas propietarias como Dealio u Oikos?",
    a: "Son soluciones de infraestructura digital listas para operar. Desplegamos el sistema adaptado a la identidad de tu empresa, permitiéndote gestionar inventario, mostrar catálogos y captar clientes con tiempos de implementación significativamente reducidos.",
  },
  {
    q: "¿El desarrollo se adapta a las herramientas que ya utiliza mi empresa?",
    a: "Sí. Diseñamos nuestras soluciones e integraciones para conectar de manera fluida con tus canales de comunicación, bases de datos y sistemas actuales, eliminando tareas manuales y duplicación de datos.",
  },
  {
    q: "¿Quién mantiene el control del sistema una vez puesto en marcha?",
    a: "Tu empresa mantiene el control operativo completo sobre la plataforma. Adicionalmente, brindamos soporte y acompañamiento técnico continuo para asegurar un rendimiento óptimo en todo momento.",
  },
];

// Optional content: the defaults are the home page FAQ (other pages pass their own).
export default function HomeFaq({
  eyebrow = "Preguntas frecuentes",
  title = "Preguntas frecuentes.",
  intro = "Respuestas claras sobre nuestra metodología, modelo de trabajo e infraestructura.",
  items = homeItems,
}: { eyebrow?: string; title?: string; intro?: string; items?: { q: string; a: string }[] } = {}) {
  return (
    <section id="faq" className="relative scroll-mt-24 py-12 md:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1440px] items-start gap-10 px-6 md:px-28 lg:grid-cols-[1fr_2fr] lg:gap-16 lg:px-16">
        <div className="flex flex-col gap-4">
          <span className="t-caption block font-medium tracking-widest text-accent uppercase">{eyebrow}</span>
          <h2 className="t-h2">{title}</h2>
          <p className="t-body text-fg/70">{intro}</p>
        </div>
        <div className="flex flex-col divide-y divide-fg/20 border-y border-fg/20">
          {items.map(({ q, a }) => (
            <details key={q} className="group py-5 lg:py-6">
              <summary className="t-small flex cursor-pointer list-none items-center justify-between gap-4 font-medium [&::-webkit-details-marker]:hidden">
                {q}
                <Plus size={22} aria-hidden className="shrink-0 text-accent transition-transform group-open:rotate-45" />
              </summary>
              <p className="mt-4 max-w-3xl leading-relaxed text-fg/70 md:text-lg">{a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}
