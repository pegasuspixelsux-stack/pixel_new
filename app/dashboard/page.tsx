import Link from "next/link";
import { initialProjects, projectBySlug, type ProjectStatus } from "@/config/projects";
import { leads } from "@/config/crm";
import { siteConfig } from "@/config/site.config";
import { DataTable, PageHeader } from "@/components/dashboard-ui";
import DonutChart from "@/components/DonutChart";
import { listLeads } from "@/lib/store";
import { LEAD_STAGES, OTHER_PLATFORM, PLATFORMS, STAGE_COLORS, platformOf } from "@/lib/leads-meta";

// Reads the latest leads for the charts on every visit.
export const dynamic = "force-dynamic";

const countByStatus = (status: ProjectStatus) =>
  initialProjects.filter((p) => p.status === status).length;

// Mock figures; replace with real queries when the data layer exists.
const kpis = [
  { label: "Proyectos activos", value: String(countByStatus("Activo")), delta: `de ${initialProjects.length} publicados` },
  { label: "En desarrollo", value: String(countByStatus("En Desarrollo")), delta: `${countByStatus("Completado")} completados` },
  { label: "Consultas abiertas", value: String(leads.length), delta: "+14 hoy" },
  { label: "Ingresos del mes", value: "USD 2.840.000", delta: "+8% vs. mes anterior" },
];

export default async function DashboardOverviewPage() {
  // Real leads from the site's contact form, for the charts.
  const realLeads = await listLeads();
  const byPlatform = (list: typeof realLeads) =>
    [...PLATFORMS, OTHER_PLATFORM].map((p) => ({ label: p.label, color: p.color, value: list.filter((l) => platformOf(l.type).key === p.key).length }));
  const interest = byPlatform(realLeads);
  const won = byPlatform(realLeads.filter((l) => l.status === "Cerrado"));
  const stages = LEAD_STAGES.map((s) => ({ label: s, color: STAGE_COLORS[s], value: realLeads.filter((l) => l.status === s).length }));
  const latestLeads = [...leads].sort((a, b) => b.score - a.score).slice(0, 4);

  return (
    <>
      <PageHeader eyebrow={siteConfig.tagline} title="Panel de Control" />

      <section aria-label="Indicadores clave" className="grid grid-cols-1 gap-6 sm:grid-cols-2 xl:grid-cols-4">
        {kpis.map((kpi) => (
          <div
            key={kpi.label}
            className="flex flex-col gap-4 rounded-2xl border border-fg/10 bg-surface/70 p-6 backdrop-blur-md"
          >
            <span className="t-small text-fg/60">{kpi.label}</span>
            <span className="font-inter-display text-[2.25rem] leading-none font-semibold tracking-[-0.025em]">{kpi.value}</span>
            <span className="t-caption text-fg/50">{kpi.delta}</span>
          </div>
        ))}
      </section>

      <section aria-label="Consultas por plataforma y etapa" className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <h2 className="t-h3">Consultas del sitio</h2>
          <Link href="/dashboard/pipeline" className="t-small text-fg/60 transition-colors duration-200 hover:text-fg">
            Ver pipeline
          </Link>
        </div>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2 2xl:grid-cols-3">
          <DonutChart title="Consultas por plataforma" subtitle="Qué producto genera más interés" slices={interest} centerLabel="consultas" empty="Todavía no hay consultas del formulario." />
          <DonutChart title="Etapas del pipeline" subtitle="Dónde está cada consulta" slices={stages} centerLabel="en seguimiento" empty="Todavía no hay consultas del formulario." />
          <DonutChart title="Ventas cerradas por plataforma" subtitle="Consultas en etapa Cerrado" slices={won} centerLabel="cerradas" empty="Todavía no hay ventas cerradas." />
        </div>
      </section>

      <section className="flex flex-col gap-6">
        <div className="flex items-end justify-between">
          <h2 className="t-h3">Últimas consultas</h2>
          <Link href="/dashboard/leads" className="t-small text-fg/60 transition-colors duration-200 hover:text-fg">
            Ver todas
          </Link>
        </div>
        <DataTable headers={["Lead", "Proyecto de interés", "Etapa", "Puntaje"]}>
          {latestLeads.map((l) => (
            <tr key={l.name + l.projectSlug} className="border-t border-fg/10">
              <td className="py-4 pr-6">{l.name}</td>
              <td className="py-4 pr-6 text-fg/60">{projectBySlug(l.projectSlug)?.title}</td>
              <td className="py-4 pr-6">{l.stage}</td>
              <td className="py-4 font-inter-display text-[1.0625rem] font-semibold">{l.score}</td>
            </tr>
          ))}
        </DataTable>
      </section>
    </>
  );
}
