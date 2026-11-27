import { AbsoluteFill, Audio, Series } from "remotion";
import oikosMusic from "./audio/house-oikos.wav";
import nostosMusic from "./audio/house-nostos.wav";
import { Background } from "./components/Background";
import { Cta } from "./scenes/Cta";
import type { LeadgenConfig } from "./scenes/leadgen/config";
import { nostosConfig, oikosConfig } from "./scenes/leadgen/content";
import { LeadCatalog, LeadHook, LeadInquiry, LeadList } from "./scenes/leadgen/scenes";
import { type Palette, palettes, paletteVars } from "./theme";

// Oikos and Nostos promos: same structure, timing and layout as the other promos (5 scenes, 24 s), built from one
// config each, in their page palette and with their own house track (scripts/make-music.mjs oikos | nostos).
const FRAMES = [120, 150, 150, 150, 150] as const;
export const LEADGEN_TOTAL_FRAMES = FRAMES.reduce((a, b) => a + b, 0);

const LeadgenPromo: React.FC<{ cfg: LeadgenConfig; palette: Palette; music: string }> = ({ cfg, palette, music }) => (
  <AbsoluteFill style={paletteVars(palette)}>
    <Audio src={music} volume={0.8} />
    <Background />
    <Series>
      <Series.Sequence durationInFrames={FRAMES[0]} name="hook">
        <LeadHook duration={FRAMES[0]} cfg={cfg} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={FRAMES[1]} name="catalog">
        <LeadCatalog duration={FRAMES[1]} cfg={cfg} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={FRAMES[2]} name="inquiry">
        <LeadInquiry duration={FRAMES[2]} cfg={cfg} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={FRAMES[3]} name="leads">
        <LeadList duration={FRAMES[3]} cfg={cfg} />
      </Series.Sequence>
      <Series.Sequence durationInFrames={FRAMES[4]} name="cta">
        <Cta duration={FRAMES[4]} brand={cfg.brand} />
      </Series.Sequence>
    </Series>
  </AbsoluteFill>
);

export const OikosPromo: React.FC = () => <LeadgenPromo cfg={oikosConfig} palette={palettes.oikos} music={oikosMusic} />;
export const NostosPromo: React.FC = () => <LeadgenPromo cfg={nostosConfig} palette={palettes.nostos} music={nostosMusic} />;
