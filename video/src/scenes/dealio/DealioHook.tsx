import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene } from "../../components/Scene";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale, fontFamily, type } from "../../theme";
import { DealerLogo, Favorites, Price, dealer, unitMeta } from "./dealer";

// 0:00-0:04. Hook: "Dealio" on frame 0 (thumbnail), the three things that go away get struck through, and a
// dealer's catalog homepage slides up (top bar, search, square featured unit with logo, one-column unit list).
const pains = ["Mensajes perdidos", "Consultas sin datos", "Autos ya vendidos"];
// Text block height (brand 132 + 20 + headline 91 + 20 + two rows of chips 168), used to size the phone.
const TEXT_H = 431;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);

export const DealioHook: React.FC<{ duration: number }> = ({ duration }) => {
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
            Dealio
          </div>
          <h1 style={{ ...type.hero, margin: 0, color: colors.text, textWrap: "balance", ...rise(title) }}>Más interesados, sin:</h1>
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
        <AppBar title={dealer.name} titleColor={dealer.color} logo={<DealerLogo />} right={<Favorites count={3} />} />
        <div style={{ margin: "0 24px 16px", display: "flex", alignItems: "center", gap: 12, border: `2px solid ${colors.line}`, borderRadius: 14, padding: "14px 18px", fontSize: 22, color: "#9a97a6" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Buscar marca, modelo, año…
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
            backgroundImage: `linear-gradient(165deg, rgba(255,122,26,0.95) 0%, rgba(255,122,26,0.82) 30%, rgba(255,122,26,0.25) 58%, transparent 80%), url(${staticFile("car-hero-suv.webp")})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: 26,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", display: "grid", placeItems: "center", fontSize: 22 }}>{dealer.logo}</span>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.95 }}>Unidad destacada</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, marginTop: 18 }}>SUV 4x4 2022</div>
          <span style={{ alignSelf: "flex-start", marginTop: 14, background: "#fff", color: dealer.color, fontSize: 30, fontWeight: 800, padding: "6px 16px", borderRadius: 8 }}>US$ 34.900</span>
          <span style={{ fontSize: 20, marginTop: 10, opacity: 0.95 }}>Financiación en 36 cuotas</span>
          <span style={{ position: "absolute", left: 26, bottom: 26, background: "#fff", color: dealer.color, fontSize: 20, fontWeight: 700, padding: "10px 20px", borderRadius: 8 }}>Consultar</span>
        </div>
        <div style={{ padding: "20px 28px 12px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 26 }}>Unidades destacadas</b>
          <span style={{ fontSize: 20, fontWeight: 600, color: dealer.color }}>Ver todo</span>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <ProductRow photo="car-suv.webp" name="SUV 4x4" pack={unitMeta(2021, "48")} right={<Price>US$ 31.500</Price>} />
          <ProductRow photo="car-crossover.webp" name="Crossover" pack={unitMeta(2020, "62")} right={<Price>US$ 21.900</Price>} />
          <ProductRow photo="car-pickup.webp" name="Pick-up 4x4" pack={unitMeta(2019, "85")} right={<Price>US$ 29.800</Price>} />
        </div>
      </Phone>
    </Scene>
  );
};
