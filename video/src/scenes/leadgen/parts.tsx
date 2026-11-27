import { colors } from "../../theme";
import type { LeadgenConfig } from "./config";

type Store = LeadgenConfig["store"];

export const StoreLogo: React.FC<{ store: Store }> = ({ store }) => (
  <div style={{ width: 44, height: 44, borderRadius: 12, background: store.color, display: "grid", placeItems: "center", fontSize: 24 }}>{store.logo}</div>
);

/** Favorites button with a count badge (these products collect interest, not orders). */
export const Favorites: React.FC<{ store: Store; count: number }> = ({ store, count }) => (
  <span style={{ position: "relative", width: 48, height: 48, borderRadius: 12, background: store.soft, display: "grid", placeItems: "center", fontSize: 24, color: store.color }}>
    ♡
    <b style={{ position: "absolute", top: -8, right: -8, minWidth: 24, height: 24, borderRadius: 12, background: store.color, color: "#fff", fontSize: 14, display: "grid", placeItems: "center" }}>{count}</b>
  </span>
);

export const Price: React.FC<{ children: React.ReactNode }> = ({ children }) => (
  <b style={{ fontSize: 22, color: colors.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{children}</b>
);

/** Ease-out from a start frame, computed without hooks (usable inside maps). */
export function easeAt(frame: number, start: number, len = 12): number {
  const t = Math.min(1, Math.max(0, (frame - start) / len));
  return 1 - Math.pow(1 - t, 3);
}
