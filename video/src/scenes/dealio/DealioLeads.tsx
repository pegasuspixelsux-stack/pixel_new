import { interpolate, useCurrentFrame } from "remotion";
import { SceneText } from "../../components/Text";
import { Scene } from "../../components/Scene";
import { useEnter } from "../../components/anim";
import { colors, fitScale, fontFamily } from "../../theme";
import { dealer } from "./dealer";

// 0:14-0:19. Leads ready to follow up: the dealer's list of interested buyers fills in, each with the unit, budget
// and how hot it is. Teaser level only.
const TEXT_H = 338;
const PANEL = { width: 888, height: 760 };
const SCALE = fitScale(TEXT_H, PANEL.width, PANEL.height);

const leads = [
  { name: "Martín R.", unit: "SUV 4x4 2022", detail: "US$ 30–35 mil · entrega usado", time: "22:14", level: "Alta" },
  { name: "Lucía P.", unit: "Sedán full 2022", detail: "Contado · este mes", time: "19:40", level: "Alta" },
  { name: "Andrés G.", unit: "Pick-up doble cabina", detail: "Financiación · 3 meses", time: "17:05", level: "Media" },
  { name: "Carla M.", unit: "Crossover 1.6", detail: "US$ 20–23 mil · sin usado", time: "11:22", level: "Media" },
];

export const DealioLeads: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const panel = useEnter(6, 100);
  const count = Math.round(interpolate(frame, [20, 20 + leads.length * 14], [0, leads.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const badge = useEnter(20 + leads.length * 14 + 8, 140);
  return (
    <Scene duration={duration} text={<SceneText caption="Seguimiento simple" title="Interesados listos para el seguimiento." body="Cada contacto con su unidad y sus datos, para llamar primero a quien está listo." />}>
      <div
        style={{
          width: PANEL.width,
          fontFamily,
          background: "#fafafc",
          color: colors.ink,
          borderRadius: 36,
          padding: 36,
          boxShadow: "0 50px 100px rgba(0,0,0,0.45), 0 0 0 2px rgba(255,255,255,0.12)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          opacity: panel,
          transform: `translateY(${interpolate(panel, [0, 1], [120, 0])}px) scale(${SCALE})`,
          transformOrigin: "top center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.015em" }}>Interesados</div>
            <div style={{ fontSize: 22, color: colors.inkMuted, marginTop: 4 }}>{dealer.name} · esta semana</div>
          </div>
          <span style={{ fontSize: 40, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: dealer.color, background: dealer.soft, borderRadius: 18, padding: "8px 22px" }}>{count}</span>
        </div>
        {leads.map((l, i) => {
          const p = easeIn(frame, 20 + i * 14);
          const hot = l.level === "Alta";
          return (
            <div
              key={l.name}
              style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 24px", borderRadius: 20, background: "#fff", border: `2px solid ${colors.line}`, opacity: p, transform: `translateX(${interpolate(p, [0, 1], [120, 0])}px)` }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 27, fontWeight: 700 }}>
                  {l.name} <span style={{ fontSize: 21, fontWeight: 500, color: colors.inkMuted }}>· {l.time}</span>
                </div>
                <div style={{ fontSize: 21, color: colors.inkMuted, marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {l.unit} · {l.detail}
                </div>
              </div>
              <span style={{ fontSize: 18, fontWeight: 700, color: hot ? "#fff" : "#92400e", background: hot ? dealer.color : "#fef3c7", borderRadius: 999, padding: "6px 14px", whiteSpace: "nowrap" }}>Interés {l.level.toLowerCase()}</span>
            </div>
          );
        })}
      </div>
      <div
        style={{ position: "absolute", bottom: 0, left: "50%", transform: `translate(-50%, ${interpolate(badge, [0, 1], [30, 0])}px)`, opacity: badge, fontFamily, fontSize: 30, fontWeight: 700, color: colors.ink, background: colors.accent, borderRadius: 999, padding: "18px 34px", whiteSpace: "nowrap" }}
      >
        0 consultas perdidas fuera de hora
      </div>
    </Scene>
  );
};

// Ease-out for list items, computed from the scene frame (no hook, so it can run inside the map).
function easeIn(frame: number, start: number): number {
  const t = interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return 1 - Math.pow(1 - t, 3);
}
