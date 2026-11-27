import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { Scene } from "../../components/Scene";
import { SceneText } from "../../components/Text";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale } from "../../theme";
import { DealerLogo, dealer } from "./dealer";

// 0:09-0:14. A qualified inquiry: on a unit, the buyer answers a few guided questions (budget, trade-in, when)
// and sends it; it lands as a qualified lead. Teaser level: no internal rules.
const answers = [
  { q: "Presupuesto", a: "US$ 30.000 – 35.000" },
  { q: "¿Entrega un usado?", a: "Sí · Sedán 2017" },
  { q: "¿Cuándo piensa comprar?", a: "Este mes" },
];
// Text block height (caption 36 + 22 + two-line title 152 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 338;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const FIRST = 30; // first answer appears
const STEP = 16; // frames between answers
const SEND = FIRST + answers.length * STEP + 8;

export const DealioInquiry: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const press = interpolate(frame, [SEND, SEND + 4, SEND + 10], [1, 0.95, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sent = useEnter(SEND + 12, 140);
  return (
    <Scene duration={duration} text={<SceneText caption="Interesados calificados" title="Cada consulta llega con los datos clave." body="Presupuesto, permuta y unidad de interés, también fuera de hora." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title={dealer.name} titleColor={dealer.color} logo={<DealerLogo />} />
        {/* Unit being asked about */}
        <div style={{ margin: "0 24px 18px", display: "flex", gap: 16, alignItems: "center", padding: 14, borderRadius: 18, border: `2px solid ${colors.line}` }}>
          <Img src={staticFile("car-hero-suv.webp")} style={{ width: 120, height: 90, borderRadius: 12, objectFit: "cover" }} />
          <div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>SUV 4x4 2022</div>
            <div style={{ fontSize: 20, color: colors.inkMuted, marginTop: 4 }}>36.000 km · US$ 34.900</div>
          </div>
        </div>
        <div style={{ padding: "0 28px 10px", fontSize: 24, fontWeight: 700 }}>Consultar por esta unidad</div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 12 }}>
          {answers.map((x, i) => {
            const t = interpolate(frame, [FIRST + i * STEP, FIRST + i * STEP + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={x.q} style={{ padding: "14px 18px", borderRadius: 14, border: `2px solid ${t > 0.5 ? dealer.color : colors.line}`, background: t > 0.5 ? "#fff7f0" : "#fff" }}>
                <div style={{ fontSize: 18, color: colors.inkMuted }}>{x.q}</div>
                <div style={{ fontSize: 24, fontWeight: 700, marginTop: 4, opacity: t, minHeight: 30 }}>{x.a}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "18px 24px 0" }}>
          <div style={{ transform: `scale(${press})`, background: dealer.color, color: "#fff", borderRadius: 999, padding: "20px 0", textAlign: "center", fontSize: 26, fontWeight: 700 }}>Enviar consulta</div>
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 40, background: colors.ink, color: "#fff", borderRadius: 20, padding: "22px 26px", fontSize: 24, display: "flex", gap: 16, alignItems: "center", ...rise(sent, 40) }}>
          <span style={{ width: 40, height: 40, borderRadius: "50%", background: colors.accent, color: colors.ink, display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>✓</span>
          <span>
            <b style={{ color: colors.accent }}>22:14</b> · Nuevo interesado calificado
          </span>
        </div>
      </Phone>
    </Scene>
  );
};
