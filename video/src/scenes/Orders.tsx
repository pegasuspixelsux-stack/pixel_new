import { interpolate, useCurrentFrame } from "remotion";
import { SceneText } from "../components/Text";
import { Scene } from "../components/Scene";
import { useEnter } from "../components/anim";
import { colors, fitScale, fontFamily } from "../theme";

// 0:14-0:19. Orders arrive structured: a distributor's inbox fills with complete orders, ready to review before
// invoicing. Teaser level only: no internal rules or workflow steps.
// Text block height (caption + two-line title + two-line body) and the panel's natural size, used to scale it up.
const TEXT_H = 338;
const PANEL = { width: 888, height: 760 };
const SCALE = fitScale(TEXT_H, PANEL.width, PANEL.height);

const orders = [
  { id: "#1132", client: "Bistró Manantiales", items: 5, total: "$ 11.580", time: "06:41" },
  { id: "#1131", client: "Parrilla La Barra", items: 7, total: "$ 33.478", time: "06:12" },
  { id: "#1130", client: "Almacén San Carlos", items: 4, total: "$ 8.215", time: "23:48" },
  { id: "#1129", client: "Hotel Punta Ballena", items: 9, total: "$ 41.300", time: "22:30" },
];

export const Orders: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const panel = useEnter(6, 100);
  const count = Math.round(interpolate(frame, [20, 20 + orders.length * 14], [0, orders.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const badge = useEnter(20 + orders.length * 14 + 8, 140);
  return (
    <Scene duration={duration} text={<SceneText caption="Pedidos ordenados" title="Cada pedido llega completo y listo." body="Producto, cantidad y cliente, sin transcribir nada a mano." />}>
      <div
        style={{
          width: 888,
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
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.015em" }}>Pedidos de hoy</div>
            <div style={{ fontSize: 22, color: colors.inkMuted, marginTop: 4 }}>Del Sur Mayorista · reparto de mañana</div>
          </div>
          <span style={{ fontSize: 40, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: "#0b6b75", background: "#e0fbfc", borderRadius: 18, padding: "8px 22px" }}>{count}</span>
        </div>
        {orders.map((o, i) => {
          const p = easeIn(frame, 20 + i * 14);
          return (
            <div
              key={o.id}
              style={{
                display: "flex",
                alignItems: "center",
                gap: 20,
                padding: "22px 24px",
                borderRadius: 20,
                background: "#fff",
                border: `2px solid ${colors.line}`,
                opacity: p,
                transform: `translateX(${interpolate(p, [0, 1], [120, 0])}px)`,
              }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 27, fontWeight: 700 }}>{o.client}</div>
                <div style={{ fontSize: 21, color: colors.inkMuted, marginTop: 4 }}>
                  {o.id} · {o.items} ítems · recibido {o.time}
                </div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 27, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{o.total}</div>
                <span style={{ display: "inline-block", marginTop: 6, fontSize: 18, fontWeight: 700, color: colors.ok, background: colors.okSoft, borderRadius: 999, padding: "4px 12px" }}>Listo para revisar</span>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{
          position: "absolute",
          bottom: 0,
          left: "50%",
          transform: `translate(-50%, ${interpolate(badge, [0, 1], [30, 0])}px)`,
          opacity: badge,
          fontFamily,
          fontSize: 30,
          fontWeight: 700,
          color: colors.ink,
          background: colors.accent,
          borderRadius: 999,
          padding: "18px 34px",
          whiteSpace: "nowrap",
        }}
      >
        0 pedidos para transcribir a mano
      </div>
    </Scene>
  );
};

// Ease-out for list items, computed from the scene frame (no hook, so it can run inside the map).
function easeIn(frame: number, start: number): number {
  const t = interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return 1 - Math.pow(1 - t, 3);
}
