// Intro: eyebrow, heading and sub-line on the left, the story on the right, then three pillars in a row underneath.
const pillars = [
  {
    title: "Experiencia real en cada rubro",
    text: "Nuestras plataformas nacen de conocer la operación diaria desde adentro—desde el salón de ventas automotriz y la gestión inmobiliaria hasta el ritmo de restaurantes y distribuidoras.",
  },
  {
    title: "Tu propia instancia y base de datos",
    text: "Cada empresa opera en su propio entorno dedicado e independiente, manteniendo el control total de su información comercial, sus clientes y su crecimiento.",
  },
  {
    title: "Atención directa con quien construye el sistema",
    text: "Contás con implementación ágil, capacitación clara y soporte cercano en español e inglés, hablando siempre con quien conoce el producto a fondo.",
  },
];

export default function CaptureSection() {
  return (
    <section id="captacion" className="relative scroll-mt-24 py-12 md:py-14 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1440px] grid-cols-1 gap-8 px-6 md:grid-cols-2 md:gap-10 lg:grid-cols-12 lg:gap-16 lg:px-16">
        <div className="flex flex-col gap-6 md:col-span-1 lg:col-span-6">
          <span className="block text-xs font-medium tracking-widest text-accent uppercase">Sobre Pegasus Pixels</span>
          <h2 className="font-inter-display text-4xl font-medium leading-[1.05] tracking-[-0.03em] md:text-3xl lg:text-5xl">
            Plataformas listas para operar. Respaldo directo en tu industria.
          </h2>
          <p className="text-sm leading-relaxed text-fg/60 md:text-base">
            Más de 25 años construyendo tecnología comercial para empresas en Latinoamérica y Estados Unidos.
          </p>
        </div>
        <div className="flex flex-col gap-5 leading-relaxed text-fg/70 md:col-span-1 md:self-center md:text-base lg:col-span-5 lg:col-start-8">
          <p>
            Pegasus Pixels desarrolla y licencia plataformas comerciales especializadas para empresas en Latinoamérica y Estados Unidos. Liderada directamente por su fundador, Alejandro González, nuestra práctica combina más de 25 años de experiencia web con décadas de operación real en los sectores automotriz, inmobiliario y gastronómico.
          </p>
          <p>
            Licenciamos sistemas activos y probados para cada rubro, implementados sobre tu propia base de datos independiente con mantenimiento continuo y acompañamiento directo. Cada despliegue llega listo para trabajar, con infraestructura estable y soporte real para que tu equipo se enfoque en cerrar ventas.
          </p>
        </div>

        <ul className="mt-4 grid grid-cols-1 gap-8 md:col-span-2 md:grid-cols-3 md:gap-6 lg:col-span-12 lg:mt-8 lg:gap-10">
          {pillars.map(({ title, text }, i) => (
            <li key={title} className="flex flex-col gap-3 border-t border-fg/15 pt-6">
              <span className="text-xs font-medium tracking-widest text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="font-inter-display text-xl font-medium tracking-[-0.02em] lg:text-2xl">{title}</h3>
              <p className="text-sm leading-relaxed text-fg/70 md:text-base">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
