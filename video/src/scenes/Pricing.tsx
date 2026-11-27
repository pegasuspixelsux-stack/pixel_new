import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../components/Phone";
import { ProductRow, Scene } from "../components/Scene";
import { SceneText } from "../components/Text";
import { rise, useEnter } from "../components/anim";
import { colors, fitScale } from "../theme";

// 0:09-0:14. Prices per account + 24/7: the same catalog switches between two customers and every price follows
// that customer's list; then a late-night order lands.
const accounts = [
  { name: "Bistró Manantiales", list: "Lista B · Horeca", initials: "BM" },
  { name: "Parrilla La Barra", list: "Lista A · Premium", initials: "PL" },
];
const products = [
  { photo: "lechuga.webp", name: "Lechuga", pack: "Jaula 12 u.", prices: ["$ 38/u.", "$ 34/u."] },
  { photo: "zanahoria.webp", name: "Zanahoria", pack: "Bolsa 20 kg", prices: ["$ 640", "$ 590"] },
  { photo: "limon.webp", name: "Limón", pack: "Cajón 18 kg", prices: ["$ 1.050", "$ 960"] },
  { photo: "banana.webp", name: "Banana", pack: "Caja 20 kg", prices: ["$ 1.380", "$ 1.290"] },
];
// Text block height (caption 36 + 22 + two-line title 152 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 338;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const SWITCH = 62; // frame the account (and its prices) changes

export const Pricing: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const swap = interpolate(frame, [SWITCH, SWITCH + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const night = useEnter(SWITCH + 34, 140);
  const a = swap < 0.5 ? 0 : 1;
  // Content fades out and back in around the switch.
  const swapOpacity = swap < 0.5 ? 1 - swap * 2 : (swap - 0.5) * 2;
  return (
    <Scene duration={duration} text={<SceneText caption="Precios por cuenta" title="Cada cliente, su lista. A cualquier hora." body="Catálogo y tarifas por cliente, con pedidos que entran 24/7." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title="Del Sur Mayorista" />
        <div style={{ margin: "0 24px 20px", padding: "18px 20px", borderRadius: 20, background: colors.soft, display: "flex", alignItems: "center", gap: 16, opacity: swapOpacity }}>
          <span style={{ width: 56, height: 56, borderRadius: "50%", background: colors.ink, color: colors.accent, display: "grid", placeItems: "center", fontSize: 20, fontWeight: 700 }}>{accounts[a].initials}</span>
          <div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>{accounts[a].name}</div>
            <div style={{ fontSize: 20, color: colors.inkMuted, marginTop: 2 }}>{accounts[a].list}</div>
          </div>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {products.map((p) => (
            <ProductRow
              key={p.name}
              photo={p.photo}
              name={p.name}
              pack={p.pack}
              right={<b style={{ fontSize: 26, fontVariantNumeric: "tabular-nums", opacity: swapOpacity, color: a === 1 ? "#0b6b75" : colors.ink }}>{p.prices[a]}</b>}
            />
          ))}
        </div>
        {/* 24/7: a late-night order arrives */}
        <div
          style={{
            position: "absolute",
            left: 24,
            right: 24,
            bottom: 40,
            background: colors.ink,
            color: "#fff",
            borderRadius: 20,
            padding: "22px 26px",
            fontSize: 24,
            display: "flex",
            gap: 16,
            alignItems: "center",
            ...rise(night, 40),
          }}
        >
          <span style={{ fontSize: 34 }}>🌙</span>
          <span>
            <b style={{ color: colors.accent }}>23:48</b> · Pedido recibido de Parrilla La Barra
          </span>
        </div>
      </Phone>
    </Scene>
  );
};
