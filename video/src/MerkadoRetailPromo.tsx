import { AbsoluteFill, Audio, Series } from "remotion";
import music from "./audio/house-retail.wav";
import { Background } from "./components/Background";
import { Cta } from "./scenes/Cta";
import { RetailCatalog } from "./scenes/retail/RetailCatalog";
import { RetailHook } from "./scenes/retail/RetailHook";
import { RetailOrders } from "./scenes/retail/RetailOrders";
import { RetailReorder } from "./scenes/retail/RetailReorder";
import { palettes, paletteVars } from "./theme";

// Merkado (restaurants and shops) promo: same structure, timing and layout as MerkadoPromo (B2B), in the /merkado
// page palette (wine/bordó + cream) with its own house track (scripts/make-music.mjs retail).
export const RETAIL_SCENES = [
  { id: "hook", frames: 120, Component: RetailHook }, // 0:00-0:04 Merkado + no calls, voice notes or wrong orders
  { id: "reorder", frames: 150, Component: RetailReorder }, // 0:04-0:09 the usual order in one tap
  { id: "catalog", frames: 150, Component: RetailCatalog }, // 0:09-0:14 photos, prices and promos always up to date
  { id: "orders", frames: 150, Component: RetailOrders }, // 0:14-0:19 orders arrive complete and clear
  { id: "cta", frames: 150, Component: (p: { duration: number }) => <Cta duration={p.duration} brand="Merkado" /> }, // 0:19-0:24
] as const;

export const RETAIL_TOTAL_FRAMES = RETAIL_SCENES.reduce((sum, s) => sum + s.frames, 0);

export const MerkadoRetailPromo: React.FC = () => (
  <AbsoluteFill style={paletteVars(palettes.retail)}>
    <Audio src={music} volume={0.8} />
    <Background />
    <Series>
      {RETAIL_SCENES.map(({ id, frames, Component }) => (
        <Series.Sequence key={id} durationInFrames={frames} name={id}>
          <Component duration={frames} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
