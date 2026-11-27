import { AbsoluteFill, Audio, Series } from "remotion";
import music from "./audio/house-dealio.wav";
import { Background } from "./components/Background";
import { Cta } from "./scenes/Cta";
import { DealioCatalog } from "./scenes/dealio/DealioCatalog";
import { DealioHook } from "./scenes/dealio/DealioHook";
import { DealioInquiry } from "./scenes/dealio/DealioInquiry";
import { DealioLeads } from "./scenes/dealio/DealioLeads";
import { palettes, paletteVars } from "./theme";

// Dealio (car dealers) promo: same structure, timing and layout as the Merkado promos, in the /dealio page palette
// (black + deep blue glows, orange accent) with its own house track (scripts/make-music.mjs dealio).
// Dealio publishes units and captures qualified leads to follow up; no orders.
export const DEALIO_SCENES = [
  { id: "hook", frames: 120, Component: DealioHook }, // 0:00-0:04 Dealio + no lost messages, empty inquiries or sold cars
  { id: "catalog", frames: 150, Component: DealioCatalog }, // 0:04-0:09 units always up to date
  { id: "inquiry", frames: 150, Component: DealioInquiry }, // 0:09-0:14 a qualified inquiry
  { id: "leads", frames: 150, Component: DealioLeads }, // 0:14-0:19 leads ready to follow up
  { id: "cta", frames: 150, Component: (p: { duration: number }) => <Cta duration={p.duration} brand="Dealio" /> }, // 0:19-0:24
] as const;

export const DEALIO_TOTAL_FRAMES = DEALIO_SCENES.reduce((sum, s) => sum + s.frames, 0);

export const DealioPromo: React.FC = () => (
  <AbsoluteFill style={paletteVars(palettes.dealio)}>
    <Audio src={music} volume={0.8} />
    <Background />
    <Series>
      {DEALIO_SCENES.map(({ id, frames, Component }) => (
        <Series.Sequence key={id} durationInFrames={frames} name={id}>
          <Component duration={frames} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
