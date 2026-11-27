import { colors } from "../../theme";

// Fictional places from the /merkado page examples (same names, colors and photos as the website mockups).
export const stores = {
  burger: { name: "La Brasa Burgers", color: "#e8871e", soft: "#fdebd6", logo: "🍔" },
  pizza: { name: "Lo de Nino", color: "#d32f2f", soft: "#fde3e3", logo: "🍕" },
  pastas: { name: "Pastas La Nonna", color: "#b07d1c", soft: "#f6ead0", logo: "🍝" },
} as const;
export type StoreKey = keyof typeof stores;

/** Store logo tile for the app bar. */
export const StoreLogo: React.FC<{ store: StoreKey }> = ({ store }) => (
  <div style={{ width: 44, height: 44, borderRadius: 12, background: stores[store].color, display: "grid", placeItems: "center", fontSize: 24 }}>{stores[store].logo}</div>
);

/** Cart button with a count badge in the store color. */
export const Cart: React.FC<{ store: StoreKey; count: number }> = ({ store, count }) => (
  <span style={{ position: "relative", width: 48, height: 48, borderRadius: 12, background: stores[store].soft, display: "grid", placeItems: "center", fontSize: 24 }}>
    🛒
    <b style={{ position: "absolute", top: -8, right: -8, minWidth: 24, height: 24, borderRadius: 12, background: stores[store].color, color: "#fff", fontSize: 14, display: "grid", placeItems: "center" }}>{count}</b>
  </span>
);

/** Price label used on product rows. */
export const Price: React.FC<{ children: React.ReactNode }> = ({ children }) => <b style={{ fontSize: 24, color: colors.ink, fontVariantNumeric: "tabular-nums" }}>{children}</b>;
