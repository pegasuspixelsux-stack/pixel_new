import { interpolate, staticFile, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../components/Phone";
import { ProductRow, Scene } from "../components/Scene";
import { rise, useEnter } from "../components/anim";
import { colors, fitScale, fontFamily, type } from "../theme";

// 0:00-0:04. Hook: the three things that go away (calls, voice notes, retyping) get struck through, then the app slides up.
const pains = ["Llamadas cruzadas", "Audios", "Transcripción manual"];
// Text block height (brand 132 + 20 + headline 91 + 20 + two rows of chips 168), used to size the phone.
const TEXT_H = 431;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);

export const Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const brand = useEnter(0, 90); // brand is fully visible on frame 0 and only settles in scale
  const title = useEnter(6);
  const phone = useEnter(40, 90);
  return (
    <Scene
      duration={duration}
      fadeIn={false}
      text={
        <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: colors.accent, transform: `scale(${interpolate(brand, [0, 1], [0.94, 1])})`, transformOrigin: "left center" }}>
            Merkado B2B
          </div>
          <h1 style={{ ...type.hero, margin: 0, color: colors.text, textWrap: "balance", ...rise(title) }}>Pedidos diarios, sin:</h1>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {pains.map((p, i) => {
              const inP = interpolate(frame, [10 + i * 6, 22 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const strike = interpolate(frame, [26 + i * 7, 38 + i * 7], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <span
                  key={p}
                  style={{ position: "relative", fontSize: 40, fontWeight: 600, padding: "14px 28px", borderRadius: 999, border: "2px solid rgba(242,251,245,0.3)", color: colors.textMuted, ...rise(inP, 24) }}
                >
                  {p}
                  {/* Strike-through line drawn left to right */}
                  <span style={{ position: "absolute", left: 22, top: "50%", height: 4, width: `calc((100% - 44px) * ${strike / 100})`, background: colors.accent, borderRadius: 2 }} />
                </span>
              );
            })}
          </div>
        </div>
      }
    >
      <Phone style={{ ...rise(phone, 220), transform: `translateY(${interpolate(phone, [0, 1], [220, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        {/* Storefront homepage: top bar, search, square offer hero with the store logo, one-column product list. */}
        <AppBar
          title="Del Sur Mayorista"
          right={
            <span style={{ position: "relative", width: 48, height: 48, borderRadius: 12, background: colors.soft, display: "grid", placeItems: "center", fontSize: 24 }}>
              🛒
              <b style={{ position: "absolute", top: -8, right: -8, minWidth: 24, height: 24, borderRadius: 12, background: colors.ink, color: colors.accent, fontSize: 14, display: "grid", placeItems: "center" }}>3</b>
            </span>
          }
        />
        <div style={{ margin: "0 24px 16px", display: "flex", alignItems: "center", gap: 12, border: `2px solid ${colors.line}`, borderRadius: 14, padding: "14px 18px", fontSize: 22, color: "#9a97a6" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          Buscar productos o códigos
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
            backgroundImage: `linear-gradient(165deg, rgba(214,54,58,0.95) 0%, rgba(214,54,58,0.85) 32%, rgba(214,54,58,0.3) 60%, transparent 82%), url(${staticFile("hero-carnes.webp")})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: 26,
            display: "flex",
            flexDirection: "column",
          }}
        >
          {/* Store logo on the offer */}
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", color: "#d6363a", display: "grid", placeItems: "center", fontWeight: 800, fontSize: 20 }}>DS</span>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.9 }}>Oferta de la semana</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, marginTop: 18 }}>Asado de tira</div>
          <span style={{ alignSelf: "flex-start", marginTop: 14, background: "#fff", color: "#d6363a", fontSize: 30, fontWeight: 800, padding: "6px 16px", borderRadius: 8 }}>15% OFF</span>
          <span style={{ fontSize: 20, marginTop: 10, opacity: 0.9 }}>por caja de 10 kg</span>
          <span style={{ position: "absolute", left: 26, bottom: 26, background: "#fff", color: "#d6363a", fontSize: 20, fontWeight: 700, padding: "10px 20px", borderRadius: 8 }}>Agregar al pedido</span>
        </div>
        <div style={{ padding: "20px 28px 12px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 26 }}>Más pedidos</b>
          <span style={{ fontSize: 20, fontWeight: 600, color: "#0b6b75" }}>Ver todo</span>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <ProductRow photo="bife.webp" name="Bife de chorizo" pack="Caja 10 kg" right={<b style={{ fontSize: 24 }}>$ 520/kg</b>} />
          <ProductRow photo="lechuga.webp" name="Lechuga" pack="Jaula 12 u." right={<b style={{ fontSize: 24 }}>$ 38/u.</b>} />
          <ProductRow photo="bidon-20l.webp" name="Bidón 20 L" pack="Retornable" right={<b style={{ fontSize: 24 }}>$ 190</b>} />
        </div>
      </Phone>
    </Scene>
  );
};
