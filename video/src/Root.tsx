import { Composition } from "remotion";
import { MerkadoPromo, TOTAL_FRAMES } from "./MerkadoPromo";
import { MerkadoRetailPromo, RETAIL_TOTAL_FRAMES } from "./MerkadoRetailPromo";
import { DEALIO_TOTAL_FRAMES, DealioPromo } from "./DealioPromo";
import { LEADGEN_TOTAL_FRAMES, NostosPromo, OikosPromo } from "./LeadgenPromos";
import { fps, layout } from "./theme";

// Vertical 9:16 promos: 1080x1920 at 30 fps, 24 s each.
export const RemotionRoot: React.FC = () => (
  <>
    {/* Merkado B2B (distributors), green palette */}
    <Composition id="MerkadoPromo" component={MerkadoPromo} durationInFrames={TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
    {/* Merkado (restaurants and shops), wine/bordó palette */}
    <Composition id="MerkadoRetailPromo" component={MerkadoRetailPromo} durationInFrames={RETAIL_TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
    {/* Dealio (car dealers), black + blue palette */}
    <Composition id="DealioPromo" component={DealioPromo} durationInFrames={DEALIO_TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
    {/* Oikos (real estate), charcoal + champagne palette */}
    <Composition id="OikosPromo" component={OikosPromo} durationInFrames={LEADGEN_TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
    {/* Nostos (coastal rentals), light ivory + teal palette */}
    <Composition id="NostosPromo" component={NostosPromo} durationInFrames={LEADGEN_TOTAL_FRAMES} fps={fps} width={layout.width} height={layout.height} />
  </>
);
