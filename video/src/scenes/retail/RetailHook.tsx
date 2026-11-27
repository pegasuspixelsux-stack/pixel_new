import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene } from "../../components/Scene";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale, fontFamily, type } from "../../theme";
import { Cart, Price, StoreLogo, stores } from "./stores";

// 0:00-0:04. Hook: "Merkado" on frame 0 (thumbnail), the three things that go away get struck through, and a
// burger place's storefront homepage slides up (top bar, search, square offer with logo, one-column list).
const pains = ["Llamadas", "Audios", "Pedidos mal anotados"];
// Text block height (brand 132 + 20 + headline 91 + 20 + two rows of chips 168), used to size the phone.
const TEXT_H = 431;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const store = stores.burger;

export const RetailHook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const brand = useEnter(0, 90);
  const title = useEnter(6);
  const phone = useEnter(40, 90);
  return (
    <Scene
      duration={duration}
      fadeIn={false}
      text={
        <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: colors.accent, transform: `scale(${interpolate(brand, [0, 1], [0.94, 1])})`, transformOrigin: "left center" }}>
            Merkado
          </div>
          <h1 style={{ ...type.hero, margin: 0, color: colors.text, textWrap: "balance", ...rise(title) }}>Pedidos rápidos, sin:</h1>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {pains.map((p, i) => {
              const inP = interpolate(frame, [10 + i * 6, 22 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const strike = interpolate(frame, [26 + i * 7, 38 + i * 7], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <span key={p} style={{ position: "relative", fontSize: 40, fontWeight: 600, padding: "14px 28px", borderRadius: 999, border: "2px solid rgba(255,255,255,0.3)", color: colors.textMuted, ...rise(inP, 24) }}>
                  {p}
                  <span style={{ position: "absolute", left: 22, top: "50%", height: 4, width: `calc((100% - 44px) * ${strike / 100})`, background: colors.accent, borderRadius: 2 }} />
                </span>
              );
            })}
          </div>
        </div>
      }
    >
      <Phone style={{ ...rise(phone, 220), transform: `translateY(${interpolate(phone, [0, 1], [220, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title={store.name} titleColor={store.color} logo={<StoreLogo store="burger" />} right={<Cart store="burger" count={2} />} />
        <div style={{ margin: "0 24px 16px", display: "flex", alignItems: "center", gap: 12, border: `2px solid ${colors.line}`, borderRadius: 14, padding: "14px 18px", fontSize: 22, color: "#9a97a6" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Buscar hamburguesas, combos…
        </div>
        <div
          style={{
            margin: "0 24px",
            aspectRatio: "1",
            borderRadius: 18,
            position: "relative",
            overflow: "hidden",
            flex: "none",
            color: "#fff",
            backgroundImage: `linear-gradient(165deg, rgba(232,135,30,0.95) 0%, rgba(232,135,30,0.85) 32%, rgba(232,135,30,0.3) 60%, transparent 82%), url(${staticFile("hero-burger.webp")})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: 26,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", display: "grid", placeItems: "center", fontSize: 22 }}>{store.logo}</span>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.95 }}>Combo del día</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, marginTop: 18 }}>Doble cheddar + papas</div>
          <span style={{ alignSelf: "flex-start", marginTop: 14, background: "#fff", color: store.color, fontSize: 30, fontWeight: 800, padding: "6px 16px", borderRadius: 8 }}>$ 490</span>
          <span style={{ fontSize: 20, marginTop: 10, opacity: 0.95 }}>hasta las 23:00</span>
          <span style={{ position: "absolute", left: 26, bottom: 26, background: "#fff", color: store.color, fontSize: 20, fontWeight: 700, padding: "10px 20px", borderRadius: 8 }}>Agregar al pedido</span>
        </div>
        <div style={{ padding: "20px 28px 12px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 26 }}>Más pedidos</b>
          <span style={{ fontSize: 20, fontWeight: 600, color: store.color }}>Ver todo</span>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <ProductRow photo="burger-doble.webp" name="Doble cheddar" pack="Con pickles" right={<Price>$ 390</Price>} />
          <ProductRow photo="burger-pollo.webp" name="Crispy chicken" pack="Con lechuga" right={<Price>$ 360</Price>} />
          <ProductRow photo="papas.webp" name="Papas fritas" pack="Porción grande" right={<Price>$ 180</Price>} />
        </div>
      </Phone>
    </Scene>
  );
};
