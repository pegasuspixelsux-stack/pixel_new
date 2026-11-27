import { colors, fontFamily } from "../theme";

// Phone frame for the animated app screens. Screen content is laid out at 1:1 inside a 520x1060 frame.
export const PHONE = { width: 520, height: 1060, bezel: 16 } as const;

export const Phone: React.FC<{ children: React.ReactNode; style?: React.CSSProperties }> = ({ children, style }) => (
  <div
    style={{
      width: PHONE.width,
      height: PHONE.height,
      borderRadius: 76,
      padding: PHONE.bezel,
      background: "#0b0a10",
      boxShadow: "0 50px 100px rgba(0,0,0,0.5), 0 0 0 2px rgba(255,255,255,0.14)",
      position: "relative",
      fontFamily,
      ...style,
    }}
  >
    <div
      style={{
        width: "100%",
        height: "100%",
        borderRadius: 60,
        background: "#ffffff",
        overflow: "hidden",
        position: "relative",
        color: colors.ink,
        display: "flex",
        flexDirection: "column",
      }}
    >
      {/* Dynamic island */}
      <div style={{ position: "absolute", top: 16, left: "50%", transform: "translateX(-50%)", width: 140, height: 36, borderRadius: 20, background: "#0b0a10", zIndex: 5 }} />
      {/* Status bar */}
      <div style={{ height: 72, flex: "none", display: "flex", justifyContent: "space-between", alignItems: "center", padding: "6px 40px 0", fontSize: 22, fontWeight: 600 }}>
        <span>6:42</span>
        <span>●●● 5G</span>
      </div>
      {children}
    </div>
  </div>
);

/** App top bar inside the phone: distributor logo + name, and a right-side slot. */
export const AppBar: React.FC<{ title: string; right?: React.ReactNode; logo?: React.ReactNode; titleColor?: string }> = ({ title, right, logo, titleColor }) => (
  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", padding: "4px 28px 18px" }}>
    <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
      {logo ?? <div style={{ width: 44, height: 44, borderRadius: 12, background: `linear-gradient(135deg, ${colors.accent}, #c46bd8)`, display: "grid", placeItems: "center", fontWeight: 800, fontSize: 22 }}>M</div>}
      <span style={{ fontSize: 26, fontWeight: 700, letterSpacing: "-0.01em", whiteSpace: "nowrap", color: titleColor }}>{title}</span>
    </div>
    {right}
  </div>
);
