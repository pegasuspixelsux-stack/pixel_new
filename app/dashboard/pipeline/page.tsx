import { PageHeader } from "@/components/dashboard-ui";
import LeadStatusSelect from "@/components/LeadStatusSelect";
import { listLeads } from "@/lib/store";
import { LEAD_STAGES, LEAD_TYPE_LABELS, STAGE_COLORS, platformOf } from "@/lib/leads-meta";

// Always read the latest leads; this page must not be prerendered.
export const dynamic = "force-dynamic";

const dateFormat = new Intl.DateTimeFormat("es", { dateStyle: "medium" });

// Follow-up board: one column per pipeline stage (Nuevo -> Cerrado, plus Perdido). Each card moves to another
// stage with its selector, which saves through /api/leads and refreshes the board.
export default async function DashboardPipelinePage() {
  const leads = await listLeads();
  const open = leads.filter((l) => l.status !== "Cerrado" && l.status !== "Perdido").length;

  return (
    <>
      <PageHeader
        eyebrow="Seguimiento"
        title="Pipeline de leads"
        description={`${leads.length} ${leads.length === 1 ? "consulta" : "consultas"} · ${open} en seguimiento. Cambie la etapa de cada una para moverla en el tablero.`}
      />

      <div className="-mx-6 overflow-x-auto px-6 pb-2 lg:-mx-12 lg:px-12">
        <div className="grid min-w-[1380px] grid-cols-6 gap-4">
          {LEAD_STAGES.map((stage) => {
            const items = leads.filter((l) => l.status === stage);
            return (
              <section key={stage} aria-label={stage} className="flex min-h-[24rem] flex-col gap-3 rounded-2xl border border-fg/10 bg-fg/[0.03] p-3">
                <header className="flex items-center gap-2 px-1 pt-1">
                  <span aria-hidden className="size-2.5 rounded-full" style={{ background: STAGE_COLORS[stage] }} />
                  <h2 className="t-small flex-1 font-semibold">{stage}</h2>
                  <span className="t-caption rounded-full bg-surface px-2 py-0.5 font-semibold tabular-nums text-fg/70">{items.length}</span>
                </header>
                {items.length === 0 ? (
                  <p className="t-caption px-1 text-fg/45">Sin consultas</p>
                ) : (
                  items.map((lead) => {
                    const platform = platformOf(lead.type);
                    return (
                      <article key={lead.id} className="flex flex-col gap-2 rounded-xl border border-fg/10 bg-surface p-3 shadow-[0_1px_2px_rgba(22,19,32,0.04)]">
                        <div className="flex flex-col">
                          <p className="t-small font-semibold [overflow-wrap:anywhere]">{lead.name}</p>
                          <span className="t-caption text-fg/50">{dateFormat.format(new Date(lead.createdAt))}</span>
                        </div>
                        <span className="t-caption inline-flex w-fit items-center gap-1.5 rounded-full border border-fg/10 px-2 py-0.5 text-fg/70" title={LEAD_TYPE_LABELS[lead.type] ?? lead.type}>
                          <span aria-hidden className="size-2 rounded-full" style={{ background: platform.color }} />
                          {platform.label}
                        </span>
                        {lead.message && <p className="t-caption line-clamp-3 text-fg/65">{lead.message}</p>}
                        <div className="t-caption flex flex-col gap-0.5 text-fg/60">
                          <a href={`mailto:${lead.email}`} className="truncate hover:text-fg">
                            {lead.email}
                          </a>
                          {lead.phone && (
                            <a href={`https://wa.me/${lead.phone.replace(/\D/g, "")}`} target="_blank" rel="noopener noreferrer" className="hover:text-fg">
                              {lead.phone}
                            </a>
                          )}
                        </div>
                        <LeadStatusSelect id={lead.id} status={lead.status} block />
                      </article>
                    );
                  })
                )}
              </section>
            );
          })}
        </div>
      </div>
    </>
  );
}
