import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../components/Phone";
import { ProductRow, Scene, money } from "../components/Scene";
import { SceneText } from "../components/Text";
import { rise, useEnter } from "../components/anim";
import { colors, fitScale } from "../theme";

// 0:04-0:09. Quick reorder: the saved usual order is repeated with one tap, one quantity is nudged, the order goes out.
const items = [
  { photo: "bife.webp", name: "Bife de chorizo", pack: "Caja 10 kg", qty: 10, unit: "kg", price: 520 },
  { photo: "vacio.webp", name: "Asado de tira", pack: "Caja 12 kg", qty: 12, unit: "kg", price: 432 },
  { photo: "chorizo.webp", name: "Chorizo parrillero", pack: "Caja 6 kg", qty: 6, unit: "kg", price: 278 },
  { photo: "pollo.webp", name: "Pollo entero", pack: "Caja 15 kg", qty: 15, unit: "kg", price: 189 },
];
// Text block height (caption 36 + 22 + one-line title 76 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 262;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const TAP = 48; // frame the "Repetir" button is tapped
const NUDGE = 78; // frame the first quantity goes up by 2 kg

export const Reorder: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const press = interpolate(frame, [TAP, TAP + 4, TAP + 10], [1, 0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const filled = useEnter(TAP + 4, 160); // rows highlight as the usual order fills in
  const bump = interpolate(frame, [NUDGE, NUDGE + 8], [0, 2], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sent = useEnter(NUDGE + 30, 140);
  const qty = (i: number) => items[i].qty + (i === 0 ? Math.round(bump) : 0);
  const total = items.reduce((sum, it, i) => sum + qty(i) * it.price, 0);
  return (
    <Scene duration={duration} text={<SceneText caption="Recompra rápida" title="El pedido habitual, en 1 clic." body="Se repite lo de siempre y se ajusta solo lo que cambia." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title="Pedido habitual" right={<span style={{ fontSize: 20, color: colors.inkMuted }}>★ Favoritos</span>} />
        <div style={{ padding: "0 24px 18px" }}>
          <div
            style={{
              transform: `scale(${press})`,
              background: colors.ink,
              color: "#fff",
              borderRadius: 999,
              padding: "22px 0",
              textAlign: "center",
              fontSize: 28,
              fontWeight: 700,
              boxShadow: frame >= TAP ? `0 0 0 ${interpolate(frame, [TAP, TAP + 14], [0, 14], { extrapolateRight: "clamp" })}px rgba(var(--p-accent-rgb), ${interpolate(frame, [TAP, TAP + 14], [0.5, 0], { extrapolateRight: "clamp" })})` : "none",
            }}
          >
            ↻ Repetir pedido habitual
          </div>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map((it, i) => (
            <ProductRow
              key={it.name}
              photo={it.photo}
              name={it.name}
              pack={it.pack}
              style={{ borderColor: filled > 0.5 ? "#a7f3d0" : colors.line, background: filled > 0.5 ? "#f3fdf8" : "#fff" }}
              right={
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    padding: "8px 16px",
                    borderRadius: 12,
                    background: i === 0 && bump > 0 ? "#e0fbfc" : colors.soft,
                    color: i === 0 && bump > 0 ? "#0b6b75" : colors.ink,
                    transform: i === 0 ? `scale(${interpolate(frame, [NUDGE, NUDGE + 5, NUDGE + 12], [1, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` : undefined,
                  }}
                >
                  {qty(i)} {it.unit}
                </span>
              }
            />
          ))}
        </div>
        <div style={{ marginTop: "auto", padding: "22px 28px 30px", borderTop: `2px solid ${colors.line}`, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 22, color: colors.inkMuted }}>Entrega mañana 7:00</span>
          <b style={{ fontSize: 34, fontVariantNumeric: "tabular-nums" }}>{money(total)}</b>
        </div>
        {/* Sent confirmation */}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 120,
            background: colors.ink,
            color: "#fff",
            borderRadius: 20,
            padding: "22px 26px",
            fontSize: 24,
            display: "flex",
            gap: 14,
            alignItems: "center",
            ...rise(sent, 40),
          }}
        >
          <span style={{ width: 40, height: 40, borderRadius: "50%", background: colors.accent, color: colors.ink, display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>
          <span>
            Pedido enviado · <b style={{ color: colors.accent }}>listo para preparar</b>
          </span>
        </div>
      </Phone>
    </Scene>
  );
};
