import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

// Dark green base with lighter green glows (same look as the Merkado B2B page), drifting slowly over the whole video.
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 720], [0, 6]);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        backgroundImage: [
          `radial-gradient(ellipse 95% 60% at ${0 + drift}% ${0 + drift}%, ${colors.glowTopLeft} 0%, rgba(30,112,72,0.2) 40%, transparent 75%)`,
          "radial-gradient(ellipse 80% 55% at 50% 50%, rgba(3,16,10,0.75) 0%, rgba(3,16,10,0.4) 55%, transparent 100%)",
          `radial-gradient(ellipse 85% 55% at ${100 - drift}% ${100 - drift}%, ${colors.glowBottomRight} 0%, rgba(62,150,96,0.14) 40%, transparent 75%)`,
        ].join(", "),
      }}
    />
  );
};
