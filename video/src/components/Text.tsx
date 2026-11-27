import { colors, fontFamily, type } from "../theme";
import { rise, useEnter } from "./anim";

// Scene header: small cyan caption, a bold title and an optional one-line benefit, each rising in with a short stagger.
export const SceneText: React.FC<{ caption: string; title: string; body?: string; delay?: number; align?: "left" | "center" }> = ({
  caption,
  title,
  body,
  delay = 0,
  align = "left",
}) => {
  const c = useEnter(delay);
  const t = useEnter(delay + 5);
  const b = useEnter(delay + 10);
  return (
    <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 22, textAlign: align, alignItems: align === "center" ? "center" : "flex-start" }}>
      <span style={{ ...type.caption, color: colors.accent, ...rise(c, 20) }}>{caption}</span>
      <h1 style={{ ...type.title, margin: 0, color: colors.text, textWrap: "balance", ...rise(t) }}>{title}</h1>
      {body && <p style={{ ...type.body, margin: 0, color: colors.textMuted, maxWidth: 820, ...rise(b) }}>{body}</p>}
    </div>
  );
};
