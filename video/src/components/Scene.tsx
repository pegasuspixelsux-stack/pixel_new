import { AbsoluteFill, Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { colors, layout } from "../theme";

/** Scene layout: text block at the top of the safe area, visual below; fades in and out at the edges of the scene. */
export const Scene: React.FC<{
  duration: number;
  text: React.ReactNode;
  children: React.ReactNode;
  fadeIn?: boolean;
  fadeOut?: boolean;
  /** Bottom padding: mockups can go down to layout.visualBottom; scenes whose visual area holds text use layout.safeBottom. */
  bottom?: number;
}> = ({ duration, text, children, fadeIn = true, fadeOut = true, bottom = layout.visualBottom }) => {
  const frame = useCurrentFrame();
  const opacity = Math.min(
    fadeIn ? interpolate(frame, [0, 10], [0, 1], { extrapolateRight: "clamp" }) : 1,
    fadeOut ? interpolate(frame, [duration - 10, duration], [1, 0], { extrapolateLeft: "clamp" }) : 1,
  );
  return (
    <AbsoluteFill style={{ opacity, padding: `${layout.safeTop}px ${layout.sidePadding}px ${bottom}px`, display: "flex", flexDirection: "column", gap: layout.gap }}>
      <div style={{ flex: "none" }}>{text}</div>
      <div style={{ flex: 1, position: "relative", display: "flex", justifyContent: "center", alignItems: "flex-start" }}>{children}</div>
    </AbsoluteFill>
  );
};

/** Product row inside a phone screen: photo, name and pack, and a right-side slot (price or quantity). */
export const ProductRow: React.FC<{ photo: string; name: string; pack: string; right: React.ReactNode; style?: React.CSSProperties }> = ({ photo, name, pack, right, style }) => (
  <div style={{ display: "flex", alignItems: "center", gap: 18, padding: 14, borderRadius: 18, border: `2px solid ${colors.line}`, background: "#fff", ...style }}>
    <Img src={staticFile(photo)} style={{ width: 84, height: 84, borderRadius: 12, objectFit: "cover", flex: "none" }} />
    <div style={{ flex: 1, minWidth: 0 }}>
      <div style={{ fontSize: 25, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>{name}</div>
      <div style={{ fontSize: 20, color: colors.inkMuted, marginTop: 4, whiteSpace: "nowrap" }}>{pack}</div>
    </div>
    <div style={{ flex: "none" }}>{right}</div>
  </div>
);

/** Thousands separator with dots, as in "$ 11.580". */
export const money = (n: number) => "$ " + Math.round(n).toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
