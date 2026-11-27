import { Composition } from "remotion";
import { MerkadoPromo, TOTAL_FRAMES } from "./MerkadoPromo";
import { fps, layout } from "./theme";

// Vertical 9:16 promo: 1080x1920 at 30 fps, 24 s.
export const RemotionRoot: React.FC = () => (
  <Composition id="MerkadoPromo" component={MerkadoPromo} durationInFrames={TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
);
