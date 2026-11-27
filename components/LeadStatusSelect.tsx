"use client";

import { useRouter } from "next/navigation";
import { useState } from "react";
import { LEAD_STAGES, type LeadStatus } from "@/lib/leads-meta";

// Lets the dashboard change a lead's status; saves through /api/leads and refreshes the table.
/** block: full width (pipeline cards); default inline (leads table). */
export default function LeadStatusSelect({ id, status, block = false }: { id: string; status: LeadStatus; block?: boolean }) {
  const router = useRouter();
  const [value, setValue] = useState(status);
  const [saving, setSaving] = useState(false);

  async function change(next: LeadStatus) {
    const previous = value;
    setValue(next);
    setSaving(true);
    const res = await fetch("/api/leads", {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ id, status: next }),
    }).catch(() => null);
    setSaving(false);
    if (res?.ok) router.refresh();
    else setValue(previous);
  }

  return (
    <select
      value={value}
      disabled={saving}
      onChange={(e) => change(e.target.value as LeadStatus)}
      aria-label="Estado del lead"
      className={`t-caption rounded-full border border-fg/20 bg-surface px-3 py-1 text-fg focus:border-accent focus:outline-none ${block ? "w-full" : ""}`}
    >
      {LEAD_STAGES.map((s) => (
        <option key={s} value={s} className="bg-canvas text-fg">
          {s}
        </option>
      ))}
    </select>
  );
}
