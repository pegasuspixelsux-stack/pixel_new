import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, Phone } from "../components/Phone";
import { ProductRow, Scene } from "../components/Scene";
import { rise, useEnter } from "../components/anim";
import { colors, fontFamily, type } from "../theme";

// 0:00-0:04. Hook: the three things that go away (calls, voice notes, retyping) get struck through, then the app slides up.
const pains = ["Llamadas cruzadas", "Audios", "Transcripción manual"];

export const Hook: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const caption = useEnter(0);
  const title = useEnter(4);
  const phone = useEnter(46, 90);
  return (
    <Scene
      duration={duration}
      fadeIn={false}
      text={
        <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 28 }}>
          <span style={{ ...type.caption, color: colors.accent, ...rise(caption, 20) }}>Merkado B2B</span>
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
      <Phone style={{ ...rise(phone, 220), transform: `translateY(${interpolate(phone, [0, 1], [220, 0])}px) scale(0.92)`, transformOrigin: "top center" }}>
        <AppBar title="Del Sur Mayorista" right={<span style={{ fontSize: 20, fontWeight: 700, color: "#0b6b75", background: "#e0fbfc", padding: "6px 14px", borderRadius: 999, whiteSpace: "nowrap" }}>Hoy</span>} />
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          <ProductRow photo="bife.webp" name="Bife de chorizo" pack="Caja 10 kg" right={<b style={{ fontSize: 24 }}>$ 520/kg</b>} />
          <ProductRow photo="lechuga.webp" name="Lechuga" pack="Jaula 12 u." right={<b style={{ fontSize: 24 }}>$ 38/u.</b>} />
          <ProductRow photo="bidon-20l.webp" name="Bidón 20 L" pack="Retornable" right={<b style={{ fontSize: 24 }}>$ 190</b>} />
          <ProductRow photo="zanahoria.webp" name="Zanahoria" pack="Bolsa 20 kg" right={<b style={{ fontSize: 24 }}>$ 640</b>} />
        </div>
        {/* Order bar, as on a real catalog screen */}
        <div style={{ marginTop: "auto", padding: "22px 28px 30px", borderTop: `2px solid ${colors.line}`, display: "flex", flexDirection: "column", gap: 16 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
            <span style={{ fontSize: 22, color: colors.inkMuted }}>Pedido de hoy · 4 ítems</span>
            <b style={{ fontSize: 34 }}>$ 10.500</b>
          </div>
          <div style={{ background: colors.accent, color: colors.ink, borderRadius: 999, padding: "20px 0", textAlign: "center", fontSize: 26, fontWeight: 700 }}>Ver pedido →</div>
        </div>
      </Phone>
    </Scene>
  );
};
