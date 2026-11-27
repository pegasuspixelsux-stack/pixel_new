import { interpolate, useCurrentFrame } from "remotion";
import { Scene } from "../components/Scene";
import { rise, useEnter } from "../components/anim";
import { colors, fontFamily, layout, type } from "../theme";

// 0:19-0:24. Local touch + call to action: who is behind it, where, and how to ask for a demo.
export const Cta: React.FC<{ duration: number; brand?: string }> = ({ duration, brand: brandName = "Merkado B2B" }) => {
  const frame = useCurrentFrame();
  const local = useEnter(0);
  const brand = useEnter(10);
  const by = useEnter(16);
  const button = useEnter(28, 140);
  const contact = useEnter(38);
  const pulse = interpolate(frame % 40, [0, 20, 40], [0, 1, 0]);
  return (
    <Scene
      duration={duration}
      fadeOut={false}
      bottom={layout.safeBottom}
      text={
        <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 22 }}>
          <span style={{ ...type.caption, color: colors.accent, ...rise(local, 20) }}>Acompañamiento local</span>
          <p style={{ ...type.body, margin: 0, color: colors.textMuted, ...rise(local, 20) }}>Puesta en marcha y soporte directo en Punta del Este, Maldonado, Uruguay.</p>
        </div>
      }
    >
      {/* Brand, button and contact centered in the space below the location line. */}
      <div style={{ fontFamily, display: "flex", flexDirection: "column", alignItems: "center", justifyContent: "center", gap: 34, textAlign: "center", alignSelf: "stretch", width: "100%", paddingBottom: 80 }}>
        <div style={{ ...rise(brand) }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: colors.accent }}>{brandName}</div>
        </div>
        <div style={{ fontSize: 36, fontWeight: 500, color: colors.text, ...rise(by, 20) }}>por Pegasus Pixels · pegasuspixels.com</div>
        <div
          style={{
            marginTop: 40,
            fontSize: 48,
            fontWeight: 800,
            color: "var(--p-on-accent)",
            background: colors.accent,
            borderRadius: 999,
            padding: "30px 72px",
            boxShadow: `0 0 ${20 + pulse * 40}px rgba(var(--p-accent-rgb), ${0.25 + pulse * 0.3})`,
            ...rise(button, 30),
          }}
        >
          Pedí tu demo
        </div>
        <div style={{ display: "flex", flexDirection: "column", gap: 14, marginTop: 20, ...rise(contact, 20) }}>
          <span style={{ fontSize: 40, fontWeight: 700, color: colors.text }}>WhatsApp +598 91 028 324</span>
          <span style={{ fontSize: 32, color: colors.textMuted }}>pegasus.pixels.ux@gmail.com</span>
        </div>
      </div>
    </Scene>
  );
};
