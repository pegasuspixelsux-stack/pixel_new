import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene } from "../../components/Scene";
import { SceneText } from "../../components/Text";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale } from "../../theme";
import { Cart, Price, StoreLogo, stores } from "./stores";

// 0:09-0:14. Catalog always up to date: the day's promo slides in on top, a sold-out item is paused, then an
// evening delivery order lands.
const products = [
  { photo: "ravioles.webp", name: "Ravioles de ricota", pack: "Por kilo", price: "$ 690", promo: "$ 552" },
  { photo: "noquis.webp", name: "Ñoquis", pack: "Por kilo", price: "$ 480", soldOut: true },
  { photo: "tallarines.webp", name: "Tallarines", pack: "Con salsa", price: "$ 420" },
  { photo: "lasagna.webp", name: "Lasagna", pack: "Porción", price: "$ 390" },
];
// Text block height (caption 36 + 22 + two-line title 152 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 338;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const PROMO = 40; // frame the promo banner slides in
const PAUSE = 70; // frame the sold-out item is paused
const store = stores.pastas;

export const RetailCatalog: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const promo = useEnter(PROMO, 140);
  const paused = interpolate(frame, [PAUSE, PAUSE + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const order = useEnter(PAUSE + 32, 140);
  return (
    <Scene duration={duration} text={<SceneText caption="Catálogo al día" title="Fotos, precios y promos, siempre al día." body="La promo del día aparece primero y lo que no hay se pausa en un momento." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title={store.name} titleColor={store.color} logo={<StoreLogo store="pastas" />} right={<Cart store="pastas" count={1} />} />
        {/* Promo of the day */}
        <div
          style={{
            margin: "0 24px 18px",
            borderRadius: 18,
            padding: "20px 24px",
            background: store.color,
            color: "#fff",
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            opacity: promo,
            transform: `translateY(${interpolate(promo, [0, 1], [-30, 0])}px)`,
          }}
        >
          <div>
            <div style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.9 }}>Promo de hoy</div>
            <div style={{ fontSize: 30, fontWeight: 800, marginTop: 4 }}>Ravioles caseros</div>
          </div>
          <span style={{ background: "#fff", color: store.color, fontSize: 30, fontWeight: 800, padding: "6px 14px", borderRadius: 8, whiteSpace: "nowrap", flex: "none" }}>20% OFF</span>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {products.map((p) => {
            const off = p.soldOut ? paused : 0;
            return (
              <ProductRow
                key={p.name}
                photo={p.photo}
                name={p.name}
                pack={p.pack}
                style={{ opacity: 1 - off * 0.45 }}
                right={
                  off > 0.5 ? (
                    <span style={{ fontSize: 20, fontWeight: 700, color: colors.inkMuted, background: colors.soft, borderRadius: 999, padding: "8px 14px" }}>Agotado</span>
                  ) : p.promo && promo > 0.5 ? (
                    <span style={{ display: "flex", flexDirection: "column", alignItems: "flex-end" }}>
                      <s style={{ fontSize: 18, color: colors.inkMuted }}>{p.price}</s>
                      <b style={{ fontSize: 26, color: store.color }}>{p.promo}</b>
                    </span>
                  ) : (
                    <Price>{p.price}</Price>
                  )
                }
              />
            );
          })}
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 40, background: colors.ink, color: "#fff", borderRadius: 20, padding: "22px 26px", fontSize: 24, display: "flex", gap: 16, alignItems: "center", ...rise(order, 40) }}>
          <span style={{ fontSize: 34 }}>🛵</span>
          <span>
            <b style={{ color: colors.accent }}>21:47</b> · Pedido recibido · Delivery
          </span>
        </div>
      </Phone>
    </Scene>
  );
};
