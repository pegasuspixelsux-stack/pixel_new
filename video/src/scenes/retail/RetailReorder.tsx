import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene, money } from "../../components/Scene";
import { SceneText } from "../../components/Text";
import { rise, useEnter } from "../../components/anim";
import { accentA, colors, fitScale } from "../../theme";
import { Cart, StoreLogo, stores } from "./stores";

// 0:04-0:09. The usual order: a regular customer's favorites at a pizzería are repeated with one tap, one
// quantity goes up, the order goes out.
const items = [
  { photo: "muzzarella.webp", name: "Muzzarella", pack: "Grande", qty: 2, price: 520 },
  { photo: "pepperoni.webp", name: "Pepperoni", pack: "Grande", qty: 1, price: 610 },
  { photo: "fugazzeta.webp", name: "Fugazzeta", pack: "Grande", qty: 1, price: 590 },
  { photo: "calzone.webp", name: "Calzone", pack: "Jamón y queso", qty: 1, price: 450 },
];
// Text block height (caption 36 + 22 + one-line title 76 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 262;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const TAP = 48; // frame the "Repetir" button is tapped
const NUDGE = 78; // frame the first quantity goes up by 1
const store = stores.pizza;

export const RetailReorder: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const press = interpolate(frame, [TAP, TAP + 4, TAP + 10], [1, 0.94, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const filled = useEnter(TAP + 4, 160);
  const bump = interpolate(frame, [NUDGE, NUDGE + 8], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sent = useEnter(NUDGE + 30, 140);
  const qty = (i: number) => items[i].qty + (i === 0 ? Math.round(bump) : 0);
  const total = items.reduce((sum, it, i) => sum + qty(i) * it.price, 0);
  return (
    <Scene duration={duration} text={<SceneText caption="El pedido de siempre" title="Su pedido favorito, en 1 toque." body="Los clientes habituales repiten lo de siempre y cambian solo lo que quieren." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title="Mis favoritos" logo={<StoreLogo store="pizza" />} right={<Cart store="pizza" count={5} />} />
        <div style={{ padding: "0 24px 18px" }}>
          <div
            style={{
              transform: `scale(${press})`,
              background: store.color,
              color: "#fff",
              borderRadius: 999,
              padding: "22px 0",
              textAlign: "center",
              fontSize: 28,
              fontWeight: 700,
              boxShadow: frame >= TAP ? `0 0 0 ${interpolate(frame, [TAP, TAP + 14], [0, 14], { extrapolateRight: "clamp" })}px ${accentA(interpolate(frame, [TAP, TAP + 14], [0.6, 0], { extrapolateRight: "clamp" }))}` : "none",
            }}
          >
            ↻ Repetir mi pedido
          </div>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {items.map((it, i) => (
            <ProductRow
              key={it.name}
              photo={it.photo}
              name={it.name}
              pack={it.pack}
              style={{ borderColor: filled > 0.5 ? "#f5c2c2" : colors.line, background: filled > 0.5 ? "#fff6f6" : "#fff" }}
              right={
                <span
                  style={{
                    fontSize: 26,
                    fontWeight: 800,
                    padding: "8px 16px",
                    borderRadius: 12,
                    background: i === 0 && bump > 0 ? store.soft : colors.soft,
                    color: i === 0 && bump > 0 ? store.color : colors.ink,
                    transform: i === 0 ? `scale(${interpolate(frame, [NUDGE, NUDGE + 5, NUDGE + 12], [1, 1.12, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" })})` : undefined,
                  }}
                >
                  ×{qty(i)}
                </span>
              }
            />
          ))}
        </div>
        <div style={{ marginTop: "auto", padding: "22px 28px 30px", borderTop: `2px solid ${colors.line}`, display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <span style={{ fontSize: 22, color: colors.inkMuted }}>Delivery · 30-40 min</span>
          <b style={{ fontSize: 34, fontVariantNumeric: "tabular-nums" }}>{money(total)}</b>
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 120, background: colors.ink, color: "#fff", borderRadius: 20, padding: "22px 26px", fontSize: 24, display: "flex", gap: 14, alignItems: "center", ...rise(sent, 40) }}>
          <span style={{ width: 40, height: 40, borderRadius: "50%", background: colors.accent, color: colors.ink, display: "grid", placeItems: "center", fontWeight: 800 }}>✓</span>
          <span>
            Pedido enviado · <b style={{ color: colors.accent }}>en preparación</b>
          </span>
        </div>
      </Phone>
    </Scene>
  );
};
