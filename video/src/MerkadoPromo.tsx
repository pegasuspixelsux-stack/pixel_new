import { AbsoluteFill, Audio, Series } from "remotion";
import music from "./audio/house-120bpm.wav";
import { Background } from "./components/Background";
import { Cta } from "./scenes/Cta";
import { Hook } from "./scenes/Hook";
import { Orders } from "./scenes/Orders";
import { Pricing } from "./scenes/Pricing";
import { Reorder } from "./scenes/Reorder";
import { palettes, paletteVars } from "./theme";

// Scene lengths in frames at 30 fps (total 720 = 24 s). Each scene fades its own content in and out over the
// shared animated background, so cuts read as soft dissolves.
export const SCENES = [
  { id: "hook", frames: 120, Component: Hook }, // 0:00-0:04 hook: daily orders without calls, voice notes or retyping
  { id: "reorder", frames: 150, Component: Reorder }, // 0:04-0:09 quick reorder of the usual order
  { id: "pricing", frames: 150, Component: Pricing }, // 0:09-0:14 prices per account + 24/7
  { id: "orders", frames: 150, Component: Orders }, // 0:14-0:19 orders arrive structured, ready before invoicing
  { id: "cta", frames: 150, Component: Cta }, // 0:19-0:24 local support + demo / WhatsApp
] as const;

export const TOTAL_FRAMES = SCENES.reduce((sum, s) => sum + s.frames, 0);

export const MerkadoPromo: React.FC = () => (
  <AbsoluteFill style={paletteVars(palettes.b2b)}>
    {/* Original house track (scripts/make-music.mjs), 120 BPM: the drop lands on the 0:04 cut. 80% volume so it sits
        near the -14 LUFS that social platforms normalize to. */}
    <Audio src={music} volume={0.8} />
    <Background />
    <Series>
      {SCENES.map(({ id, frames, Component }) => (
        <Series.Sequence key={id} durationInFrames={frames} name={id}>
          <Component duration={frames} />
        </Series.Sequence>
      ))}
    </Series>
  </AbsoluteFill>
);
