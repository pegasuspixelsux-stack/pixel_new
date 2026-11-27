import { colors } from "../../theme";

// Fictional dealer from the /dealio page examples (same name, color and photos as the website mockups).
export const dealer = { name: "Andes Autos", color: "#ff7a1a", soft: "#ffe9d6", logo: "🚙" } as const;

export const DealerLogo: React.FC = () => (
  <div style={{ width: 44, height: 44, borderRadius: 12, background: dealer.color, display: "grid", placeItems: "center", fontSize: 24 }}>{dealer.logo}</div>
);

/** Favorites button with a count badge (dealers collect interest, not orders). */
export const Favorites: React.FC<{ count: number }> = ({ count }) => (
  <span style={{ position: "relative", width: 48, height: 48, borderRadius: 12, background: dealer.soft, display: "grid", placeItems: "center", fontSize: 24, color: dealer.color }}>
    ♡
    <b style={{ position: "absolute", top: -8, right: -8, minWidth: 24, height: 24, borderRadius: 12, background: dealer.color, color: "#fff", fontSize: 14, display: "grid", placeItems: "center" }}>{count}</b>
  </span>
);

/** Year · km line under a unit name. */
export const unitMeta = (year: number, km: string) => `${year} · ${km} mil km`;

/** Price label used on unit rows. */
export const Price: React.FC<{ children: React.ReactNode }> = ({ children }) => <b style={{ fontSize: 22, color: colors.ink, fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}>{children}</b>;
