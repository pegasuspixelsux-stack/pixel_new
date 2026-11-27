import { interpolate, useCurrentFrame } from "remotion";
import { SceneText } from "../../components/Text";
import { Scene } from "../../components/Scene";
import { useEnter } from "../../components/anim";
import { colors, fitScale, fontFamily } from "../../theme";
import { stores } from "./stores";

// 0:14-0:19. Orders arrive complete: a place's order list fills with written orders (items, notes, delivery or
// pickup). Teaser level only.
const TEXT_H = 338;
const PANEL = { width: 888, height: 760 };
const SCALE = fitScale(TEXT_H, PANEL.width, PANEL.height);
const store = stores.burger;

const orders = [
  { id: "#214", client: "Martina", mode: "Delivery", detail: "2 doble cheddar · 1 papas", total: "$ 960", time: "21:12" },
  { id: "#213", client: "Juan", mode: "Retiro", detail: "1 combo del día · sin pickles", total: "$ 490", time: "21:05" },
  { id: "#212", client: "Sofía", mode: "Delivery", detail: "2 crispy chicken · 2 aros", total: "$ 1.100", time: "20:58" },
  { id: "#211", client: "Diego", mode: "Retiro", detail: "1 doble cheddar · 1 papas", total: "$ 570", time: "20:51" },
];

export const RetailOrders: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const panel = useEnter(6, 100);
  const count = Math.round(interpolate(frame, [20, 20 + orders.length * 14], [0, orders.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const badge = useEnter(20 + orders.length * 14 + 8, 140);
  return (
    <Scene duration={duration} text={<SceneText caption="Pedidos ordenados" title="Cada pedido llega completo y claro." body="Productos, aclaraciones y forma de entrega, sin audios para descifrar." />}>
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
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.015em" }}>Pedidos de hoy</div>
            <div style={{ fontSize: 22, color: colors.inkMuted, marginTop: 4 }}>{store.name} · turno noche</div>
          </div>
          <span style={{ fontSize: 40, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: store.color, background: store.soft, borderRadius: 18, padding: "8px 22px" }}>{count}</span>
        </div>
        {orders.map((o, i) => {
          const p = easeIn(frame, 20 + i * 14);
          return (
            <div
              key={o.id}
              style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 24px", borderRadius: 20, background: "#fff", border: `2px solid ${colors.line}`, opacity: p, transform: `translateX(${interpolate(p, [0, 1], [120, 0])}px)` }}
            >
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 27, fontWeight: 700 }}>
                  {o.client} <span style={{ fontSize: 21, fontWeight: 500, color: colors.inkMuted }}>{o.id} · {o.time}</span>
                </div>
                <div style={{ fontSize: 21, color: colors.inkMuted, marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{o.detail}</div>
              </div>
              <div style={{ textAlign: "right" }}>
                <div style={{ fontSize: 27, fontWeight: 800, fontVariantNumeric: "tabular-nums" }}>{o.total}</div>
                <span style={{ display: "inline-block", marginTop: 6, fontSize: 18, fontWeight: 700, color: o.mode === "Delivery" ? store.color : colors.ok, background: o.mode === "Delivery" ? store.soft : colors.okSoft, borderRadius: 999, padding: "4px 12px" }}>{o.mode}</span>
              </div>
            </div>
          );
        })}
      </div>
      <div
        style={{ position: "absolute", bottom: 0, left: "50%", transform: `translate(-50%, ${interpolate(badge, [0, 1], [30, 0])}px)`, opacity: badge, fontFamily, fontSize: 30, fontWeight: 700, color: colors.ink, background: colors.accent, borderRadius: 999, padding: "18px 34px", whiteSpace: "nowrap" }}
      >
        0 audios para descifrar
      </div>
    </Scene>
  );
};

// Ease-out for list items, computed from the scene frame (no hook, so it can run inside the map).
function easeIn(frame: number, start: number): number {
  const t = interpolate(frame, [start, start + 12], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  return 1 - Math.pow(1 - t, 3);
}
