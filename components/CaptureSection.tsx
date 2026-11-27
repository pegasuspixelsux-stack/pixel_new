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
          <span className="t-caption block font-medium tracking-widest text-accent uppercase">Sobre Pegasus Pixels</span>
          <h2 className="t-h2">
            Plataformas listas para operar. Respaldo directo en tu industria.
          </h2>
          <p className="t-body text-fg/60">
            Más de 25 años construyendo tecnología comercial para empresas en Latinoamérica y Estados Unidos.
          </p>
        </div>
        <div className="t-body flex flex-col gap-5 text-fg/70 md:col-span-1 md:self-center lg:col-span-5 lg:col-start-8">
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
              <span className="t-caption font-medium text-accent">{String(i + 1).padStart(2, "0")}</span>
              <h3 className="t-title">{title}</h3>
              <p className="t-body text-fg/70">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
