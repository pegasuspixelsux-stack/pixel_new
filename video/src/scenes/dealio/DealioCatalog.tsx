import { interpolate, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene } from "../../components/Scene";
import { SceneText } from "../../components/Text";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale } from "../../theme";
import { DealerLogo, Favorites, Price, dealer, unitMeta } from "./dealer";

// 0:04-0:09. Catalog always up to date: the buyer filters to SUVs, and a reserved unit is marked so it is not
// offered again.
const units = [
  { photo: "car-suv.webp", name: "SUV 4x4", year: 2021, km: "48", price: "US$ 31.500", type: "SUV" },
  { photo: "car-sedan.webp", name: "Sedán full", year: 2022, km: "31", price: "US$ 24.500", type: "Sedán" },
  { photo: "car-suv-white.webp", name: "SUV 7 plazas", year: 2021, km: "55", price: "US$ 36.500", type: "SUV", reserved: true },
  { photo: "car-crossover.webp", name: "Crossover", year: 2020, km: "62", price: "US$ 21.900", type: "SUV" },
  { photo: "car-pickup.webp", name: "Pick-up 4x4", year: 2019, km: "85", price: "US$ 29.800", type: "Pick-up" },
];
const filters = ["Todos", "SUV", "Sedán", "Pick-up"];
// Text block height (caption 36 + 22 + one-line title 76 + 22 + two-line body 106), used to size the phone.
const TEXT_H = 262;
const SCALE = fitScale(TEXT_H, PHONE.width, PHONE.height);
const FILTER = 40; // frame "SUV" is selected
const RESERVE = 86; // frame the reserved unit is marked

export const DealioCatalog: React.FC<{ duration: number }> = ({ duration }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const filtered = frame >= FILTER;
  const press = interpolate(frame, [FILTER - 4, FILTER, FILTER + 6], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const reserved = interpolate(frame, [RESERVE, RESERVE + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shown = filtered ? units.filter((u) => u.type === "SUV") : units.slice(0, 4);
  return (
    <Scene duration={duration} text={<SceneText caption="Catálogo al día" title="Sus unidades, siempre al día." body="Filtros rápidos para el comprador y cada auto con su estado: sin ofrecer los ya señados." />}>
      <Phone style={{ ...rise(phone, 160), transform: `translateY(${interpolate(phone, [0, 1], [160, 0])}px) scale(${SCALE})`, transformOrigin: "top center" }}>
        <AppBar title={dealer.name} titleColor={dealer.color} logo={<DealerLogo />} right={<Favorites count={3} />} />
        <div style={{ display: "flex", gap: 8, padding: "0 24px 18px" }}>
          {filters.map((f) => {
            const on = filtered ? f === "SUV" : f === "Todos";
            return (
              <span
                key={f}
                style={{
                  fontSize: 22,
                  fontWeight: 700,
                  padding: "10px 18px",
                  borderRadius: 999,
                  whiteSpace: "nowrap",
                  background: on ? dealer.color : colors.soft,
                  color: on ? "#fff" : colors.inkMuted,
                  transform: f === "SUV" ? `scale(${press})` : undefined,
                }}
              >
                {f}
              </span>
            );
          })}
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {shown.map((u, i) => {
            const appear = filtered ? interpolate(frame, [FILTER + i * 4, FILTER + 10 + i * 4], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }) : 1;
            const r = u.reserved ? reserved : 0;
            return (
              <ProductRow
                key={u.name}
                photo={u.photo}
                name={u.name}
                pack={unitMeta(u.year, u.km)}
                style={{ opacity: appear * (1 - r * 0.45), transform: `translateY(${interpolate(appear, [0, 1], [20, 0])}px)` }}
                right={
                  r > 0.5 ? (
                    <span style={{ fontSize: 20, fontWeight: 700, color: "#92400e", background: "#fef3c7", borderRadius: 999, padding: "8px 14px" }}>Señado</span>
                  ) : (
                    <Price>{u.price}</Price>
                  )
                }
              />
            );
          })}
        </div>
      </Phone>
    </Scene>
  );
};
