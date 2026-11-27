import { interpolate, spring, useCurrentFrame, useVideoConfig } from "remotion";

/** 0 -> 1 spring that starts `delay` frames into the current Sequence. Soft, no overshoot. */
export function useEnter(delay = 0, stiffness = 120): number {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  return spring({ frame: frame - delay, fps, config: { damping: 200, stiffness } });
}

/** Rise-in style for text and cards: fades in while moving up `distance` px. */
export function rise(progress: number, distance = 40): React.CSSProperties {
  return {
    opacity: progress,
    transform: `translateY(${interpolate(progress, [0, 1], [distance, 0])}px)`,
  };
}

/** Linear 0 -> 1 between two frames of the current Sequence, clamped. */
export function useProgress(from: number, to: number): number {
  const frame = useCurrentFrame();
  return interpolate(frame, [from, to], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
}
