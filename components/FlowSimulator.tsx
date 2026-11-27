"use client";

import { useRef, useState, type KeyboardEvent } from "react";
import Image from "next/image";
import { Check } from "lucide-react";
import ImagePlaceholder from "@/components/ImagePlaceholder";
import { body, figure, glass, mockupFrame, subhead, title2 } from "@/components/landing-styles";

export interface FlowSimulatorTab {
  /** Short tab label. */
  label: string;
  /** Heading of the panel. */
  title: string;
  text: string;
  /** Optional supporting points, shown as a check list under the text. */
  items?: string[];
  /** "mobile" shows a tall phone-shaped frame, "mobile-pair" a square one for two phones side by side, "desktop" a wide screen-shaped one. */
  device: "mobile" | "mobile-pair" | "desktop";
  /** Placeholder caption (also the alt text when `image` is set). */
  placeholder: string;
  /** Optional real screenshot in /public that replaces the placeholder. */
  image?: string;
}

// Accessible tabs (roving tabindex, arrow/Home/End keys). Only the active panel is rendered.
/** frameless: show the image without the framed box (for transparent mockups). */
/** boxless: the panel sits on the page without its glass box. */
export default function FlowSimulator({ tabs, frameless = false, boxless = false }: { tabs: FlowSimulatorTab[]; frameless?: boolean; boxless?: boolean }) {
  const [active, setActive] = useState(0);
  const refs = useRef<(HTMLButtonElement | null)[]>([]);
  const tab = tabs[active];
  // Frame shape per device: tall phone, square pair of phones, or wide screen.
  const frameSize = { mobile: "max-w-[18rem]", "mobile-pair": "max-w-[30rem]", desktop: "" }[tab.device];
  const aspect = { mobile: "aspect-[9/16]", "mobile-pair": "aspect-square", desktop: "aspect-[16/10]" }[tab.device];

  function onKeyDown(e: KeyboardEvent) {
    const last = tabs.length - 1;
    const next = e.key === "ArrowRight" ? (active === last ? 0 : active + 1) : e.key === "ArrowLeft" ? (active === 0 ? last : active - 1) : e.key === "Home" ? 0 : e.key === "End" ? last : -1;
    if (next < 0) return;
    e.preventDefault();
    setActive(next);
    refs.current[next]?.focus();
  }

  return (
    <div className="flex flex-col gap-8">
      <div role="tablist" aria-label="Vistas del sistema" onKeyDown={onKeyDown} className="flex flex-col gap-2 sm:flex-row">
        {tabs.map((t, i) => {
          const on = i === active;
          return (
            <button
              key={t.label}
              ref={(el) => {
                refs.current[i] = el;
              }}
              type="button"
              role="tab"
              id={`flow-tab-${i}`}
              aria-selected={on}
              aria-controls="flow-panel"
              tabIndex={on ? 0 : -1}
              onClick={() => setActive(i)}
              className={`flex flex-1 items-center gap-3 rounded-xl border px-4 py-3 text-left transition-colors ${
                on ? "border-accent bg-accent/10 text-fg" : "border-fg/15 text-fg/60 hover:border-fg/30 hover:text-fg"
              }`}
            >
              <span className={`${figure} text-2xl ${on ? "text-accent" : ""}`}>{String(i + 1).padStart(2, "0")}</span>
              <span className={`${subhead} font-medium`}>{t.label}</span>
            </button>
          );
        })}
      </div>

      <div id="flow-panel" role="tabpanel" aria-labelledby={`flow-tab-${active}`} tabIndex={0} className={`grid items-center gap-8 lg:grid-cols-2 lg:gap-16 ${boxless ? "pt-2" : `rounded-2xl p-6 lg:p-10 ${glass}`}`}>
        <div className="flex flex-col gap-4">
          <h3 className={title2}>{tab.title}</h3>
          <p className={`${body} text-fg/70`}>{tab.text}</p>
          {tab.items && (
            <ul className="flex flex-col gap-3">
              {tab.items.map((item) => (
                <li key={item} className={`flex items-start gap-3 ${subhead} text-fg/80`}>
                  <Check size={18} aria-hidden className="mt-1 shrink-0 text-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          )}
        </div>
        <div className={`mx-auto w-full ${frameSize}`}>
          {tab.image ? (
            <div className={`relative w-full overflow-hidden ${frameless ? "" : mockupFrame} ${aspect}`}>
              <Image src={tab.image} alt={tab.placeholder} fill sizes="(min-width: 1024px) 40vw, 90vw" className="object-contain" />
            </div>
          ) : (
            <ImagePlaceholder label={tab.placeholder} aspect={aspect} />
          )}
        </div>
      </div>
    </div>
  );
}
