import { AbsoluteFill, interpolate, useCurrentFrame } from "remotion";
import { colors } from "../theme";

// Palette base with its two glows (same look as the product page), drifting slowly over the whole video.
export const Background: React.FC = () => {
  const frame = useCurrentFrame();
  const drift = interpolate(frame, [0, 720], [0, 6]);
  return (
    <AbsoluteFill
      style={{
        backgroundColor: colors.bg,
        backgroundImage: [
          `radial-gradient(ellipse 95% 60% at ${0 + drift}% ${0 + drift}%, var(--p-glow-a) 0%, var(--p-glow-a2) 40%, transparent 75%)`,
          "radial-gradient(ellipse 80% 55% at 50% 50%, var(--p-center) 0%, var(--p-center2) 55%, transparent 100%)",
          `radial-gradient(ellipse 85% 55% at ${100 - drift}% ${100 - drift}%, var(--p-glow-b) 0%, var(--p-glow-b2) 40%, transparent 75%)`,
        ].join(", "),
      }}
    />
  );
};
