import { Img, interpolate, staticFile, useCurrentFrame } from "remotion";
import { AppBar, PHONE, Phone } from "../../components/Phone";
import { ProductRow, Scene } from "../../components/Scene";
import { SceneText } from "../../components/Text";
import { rise, useEnter } from "../../components/anim";
import { colors, fitScale, fontFamily, type } from "../../theme";
import type { LeadgenConfig } from "./config";
import { Favorites, Price, StoreLogo, easeAt } from "./parts";

// The four promo scenes for lead-generation products (same timing and layout as the Dealio promo).
type P = { duration: number; cfg: LeadgenConfig };

const HOOK_TEXT_H = 431; // brand 132 + 20 + headline 91 + 20 + two rows of chips 168
const ONE_LINE_TEXT_H = 262; // caption + one-line title + two-line body
const TWO_LINE_TEXT_H = 338; // caption + two-line title + two-line body

const phoneStyle = (p: number, from: number, scale: number): React.CSSProperties => ({
  ...rise(p, from),
  transform: `translateY(${interpolate(p, [0, 1], [from, 0])}px) scale(${scale})`,
  transformOrigin: "top center",
});

// 0:00-0:04. Brand on frame 0, the pains get struck through, the storefront homepage slides up.
export const LeadHook: React.FC<P> = ({ duration, cfg }) => {
  const frame = useCurrentFrame();
  const brand = useEnter(0, 90);
  const title = useEnter(6);
  const phone = useEnter(40, 90);
  const { store, hook } = cfg;
  return (
    <Scene
      duration={duration}
      fadeIn={false}
      text={
        <div style={{ fontFamily, display: "flex", flexDirection: "column", gap: 20 }}>
          <div style={{ fontSize: 132, fontWeight: 800, letterSpacing: "-0.035em", lineHeight: 1, color: colors.accent, transform: `scale(${interpolate(brand, [0, 1], [0.94, 1])})`, transformOrigin: "left center" }}>{cfg.brand}</div>
          <h1 style={{ ...type.hero, margin: 0, color: colors.text, textWrap: "balance", ...rise(title) }}>{hook.title}</h1>
          <div style={{ display: "flex", flexWrap: "wrap", gap: 16 }}>
            {hook.pains.map((p, i) => {
              const inP = interpolate(frame, [10 + i * 6, 22 + i * 6], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              const strike = interpolate(frame, [26 + i * 7, 38 + i * 7], [0, 100], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
              return (
                <span key={p} style={{ position: "relative", fontSize: 40, fontWeight: 600, padding: "14px 28px", borderRadius: 999, border: "2px solid var(--p-line)", color: colors.textMuted, ...rise(inP, 24) }}>
                  {p}
                  <span style={{ position: "absolute", left: 22, top: "50%", height: 4, width: `calc((100% - 44px) * ${strike / 100})`, background: colors.accent, borderRadius: 2 }} />
                </span>
              );
            })}
          </div>
        </div>
      }
    >
      <Phone style={phoneStyle(phone, 220, fitScale(HOOK_TEXT_H, PHONE.width, PHONE.height))}>
        <AppBar title={store.name} titleColor={store.color} logo={<StoreLogo store={store} />} right={<Favorites store={store} count={3} />} />
        <div style={{ margin: "0 24px 16px", display: "flex", alignItems: "center", gap: 12, border: `2px solid ${colors.line}`, borderRadius: 14, padding: "14px 18px", fontSize: 22, color: "#9a97a6" }}>
          <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5"><circle cx="11" cy="11" r="7" /><path d="m20 20-3.5-3.5" /></svg>
          {hook.search}
        </div>
        <div
          style={{
            margin: "0 24px",
            aspectRatio: "1",
            borderRadius: 18,
            position: "relative",
            overflow: "hidden",
            flex: "none",
            color: "#fff",
            backgroundImage: `linear-gradient(165deg, rgba(${store.tint},0.95) 0%, rgba(${store.tint},0.82) 30%, rgba(${store.tint},0.25) 58%, transparent 80%), url(${staticFile(hook.hero.photo)})`,
            backgroundSize: "cover",
            backgroundPosition: "center",
            padding: 26,
            display: "flex",
            flexDirection: "column",
          }}
        >
          <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
            <span style={{ width: 40, height: 40, borderRadius: 10, background: "#fff", display: "grid", placeItems: "center", fontSize: 22 }}>{store.logo}</span>
            <span style={{ fontSize: 18, fontWeight: 700, letterSpacing: "0.08em", textTransform: "uppercase", opacity: 0.95 }}>{hook.hero.kicker}</span>
          </div>
          <div style={{ fontSize: 44, fontWeight: 800, letterSpacing: "-0.02em", lineHeight: 1.05, marginTop: 18 }}>{hook.hero.title}</div>
          <span style={{ alignSelf: "flex-start", marginTop: 14, background: "#fff", color: store.color, fontSize: 30, fontWeight: 800, padding: "6px 16px", borderRadius: 8 }}>{hook.hero.price}</span>
          <span style={{ fontSize: 20, marginTop: 10, opacity: 0.95 }}>{hook.hero.sub}</span>
          <span style={{ position: "absolute", left: 26, bottom: 26, background: "#fff", color: store.color, fontSize: 20, fontWeight: 700, padding: "10px 20px", borderRadius: 8 }}>{hook.hero.cta}</span>
        </div>
        <div style={{ padding: "20px 28px 12px", display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
          <b style={{ fontSize: 26 }}>{hook.listTitle}</b>
          <span style={{ fontSize: 20, fontWeight: 600, color: store.color }}>Ver todo</span>
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {hook.rows.map((r) => (
            <ProductRow key={r.name} photo={r.photo} name={r.name} pack={r.meta} right={<Price>{r.price}</Price>} />
          ))}
        </div>
      </Phone>
    </Scene>
  );
};

// 0:04-0:09. Catalog always up to date: a filter is selected and an unavailable item is marked.
export const LeadCatalog: React.FC<P> = ({ duration, cfg }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const FILTER = 40;
  const RESERVE = 86;
  const { store, catalog } = cfg;
  const filtered = frame >= FILTER;
  const press = interpolate(frame, [FILTER - 4, FILTER, FILTER + 6], [1, 0.9, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const reserved = interpolate(frame, [RESERVE, RESERVE + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const shown = filtered ? catalog.items.filter((u) => u.type === catalog.selected) : catalog.items.slice(0, 4);
  return (
    <Scene duration={duration} text={<SceneText caption={catalog.caption} title={catalog.title} body={catalog.body} />}>
      <Phone style={phoneStyle(phone, 160, fitScale(ONE_LINE_TEXT_H, PHONE.width, PHONE.height))}>
        <AppBar title={store.name} titleColor={store.color} logo={<StoreLogo store={store} />} right={<Favorites store={store} count={3} />} />
        <div style={{ display: "flex", gap: 8, padding: "0 24px 18px" }}>
          {catalog.filters.map((f) => {
            const on = filtered ? f === catalog.selected : f === catalog.filters[0];
            return (
              <span key={f} style={{ fontSize: 22, fontWeight: 700, padding: "10px 18px", borderRadius: 999, whiteSpace: "nowrap", background: on ? store.color : colors.soft, color: on ? "#fff" : colors.inkMuted, transform: f === catalog.selected ? `scale(${press})` : undefined }}>
                {f}
              </span>
            );
          })}
        </div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 14 }}>
          {shown.map((u, i) => {
            const appear = filtered ? easeAt(frame, FILTER + i * 4, 10) : 1;
            const r = u.reserved ? reserved : 0;
            return (
              <ProductRow
                key={u.name}
                photo={u.photo}
                name={u.name}
                pack={u.meta}
                style={{ opacity: appear * (1 - r * 0.45), transform: `translateY(${interpolate(appear, [0, 1], [20, 0])}px)` }}
                right={r > 0.5 ? <span style={{ fontSize: 20, fontWeight: 700, color: "#92400e", background: "#fef3c7", borderRadius: 999, padding: "8px 14px" }}>{catalog.reservedLabel}</span> : <Price>{u.price}</Price>}
              />
            );
          })}
        </div>
      </Phone>
    </Scene>
  );
};

// 0:09-0:14. A guided inquiry is answered and sent; it lands ordered and complete.
export const LeadInquiry: React.FC<P> = ({ duration, cfg }) => {
  const frame = useCurrentFrame();
  const phone = useEnter(8, 100);
  const { store, inquiry } = cfg;
  const FIRST = 30;
  const STEP = 14;
  const SEND = FIRST + inquiry.answers.length * STEP + 8;
  const press = interpolate(frame, [SEND, SEND + 4, SEND + 10], [1, 0.95, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
  const sent = useEnter(SEND + 12, 140);
  return (
    <Scene duration={duration} text={<SceneText caption={inquiry.caption} title={inquiry.title} body={inquiry.body} />}>
      <Phone style={phoneStyle(phone, 160, fitScale(TWO_LINE_TEXT_H, PHONE.width, PHONE.height))}>
        <AppBar title={store.name} titleColor={store.color} logo={<StoreLogo store={store} />} />
        <div style={{ margin: "0 24px 16px", display: "flex", gap: 16, alignItems: "center", padding: 14, borderRadius: 18, border: `2px solid ${colors.line}` }}>
          <Img src={staticFile(inquiry.item.photo)} style={{ width: 120, height: 90, borderRadius: 12, objectFit: "cover" }} />
          <div>
            <div style={{ fontSize: 26, fontWeight: 700 }}>{inquiry.item.title}</div>
            <div style={{ fontSize: 20, color: colors.inkMuted, marginTop: 4 }}>{inquiry.item.meta}</div>
          </div>
        </div>
        <div style={{ padding: "0 28px 10px", fontSize: 24, fontWeight: 700 }}>{inquiry.formTitle}</div>
        <div style={{ padding: "0 24px", display: "flex", flexDirection: "column", gap: 10 }}>
          {inquiry.answers.map((x, i) => {
            const t = interpolate(frame, [FIRST + i * STEP, FIRST + i * STEP + 10], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" });
            return (
              <div key={x.q} style={{ padding: "12px 18px", borderRadius: 14, border: `2px solid ${t > 0.5 ? store.color : colors.line}`, background: t > 0.5 ? store.soft : "#fff" }}>
                <div style={{ fontSize: 18, color: colors.inkMuted }}>{x.q}</div>
                <div style={{ fontSize: 24, fontWeight: 700, marginTop: 2, opacity: t, minHeight: 30 }}>{x.a}</div>
              </div>
            );
          })}
        </div>
        <div style={{ padding: "16px 24px 0" }}>
          <div style={{ transform: `scale(${press})`, background: store.color, color: "#fff", borderRadius: 999, padding: "20px 0", textAlign: "center", fontSize: 26, fontWeight: 700 }}>{inquiry.send}</div>
        </div>
        <div style={{ position: "absolute", left: 24, right: 24, bottom: 40, background: colors.ink, color: "#fff", borderRadius: 20, padding: "22px 26px", fontSize: 24, display: "flex", gap: 16, alignItems: "center", ...rise(sent, 40) }}>
          <span style={{ width: 40, height: 40, borderRadius: "50%", background: store.color, color: "#fff", display: "grid", placeItems: "center", fontWeight: 800, flex: "none" }}>✓</span>
          <span>{inquiry.toast}</span>
        </div>
      </Phone>
    </Scene>
  );
};

// 0:14-0:19. Inquiries ready to follow up: the list fills in, each with item, details and priority.
export const LeadList: React.FC<P> = ({ duration, cfg }) => {
  const frame = useCurrentFrame();
  const panel = useEnter(6, 100);
  const { store, leads } = cfg;
  const PANEL = { width: 888, height: 760 };
  const count = Math.round(interpolate(frame, [20, 20 + leads.rows.length * 14], [0, leads.rows.length], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }));
  const badge = useEnter(20 + leads.rows.length * 14 + 8, 140);
  return (
    <Scene duration={duration} text={<SceneText caption={leads.caption} title={leads.title} body={leads.body} />}>
      <div
        style={{
          width: PANEL.width,
          fontFamily,
          background: "#fafafc",
          color: colors.ink,
          borderRadius: 36,
          padding: 36,
          boxShadow: "0 50px 100px rgba(0,0,0,0.35), 0 0 0 2px rgba(0,0,0,0.06)",
          display: "flex",
          flexDirection: "column",
          gap: 20,
          opacity: panel,
          transform: `translateY(${interpolate(panel, [0, 1], [120, 0])}px) scale(${fitScale(TWO_LINE_TEXT_H, PANEL.width, PANEL.height)})`,
          transformOrigin: "top center",
        }}
      >
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
          <div>
            <div style={{ fontSize: 34, fontWeight: 700, letterSpacing: "-0.015em" }}>{leads.panelTitle}</div>
            <div style={{ fontSize: 22, color: colors.inkMuted, marginTop: 4 }}>{leads.panelSub}</div>
          </div>
          <span style={{ fontSize: 40, fontWeight: 800, fontVariantNumeric: "tabular-nums", color: store.color, background: store.soft, borderRadius: 18, padding: "8px 22px" }}>{count}</span>
        </div>
        {leads.rows.map((l, i) => {
          const p = easeAt(frame, 20 + i * 14);
          return (
            <div key={l.name} style={{ display: "flex", alignItems: "center", gap: 20, padding: "22px 24px", borderRadius: 20, background: "#fff", border: `2px solid ${colors.line}`, opacity: p, transform: `translateX(${interpolate(p, [0, 1], [120, 0])}px)` }}>
              <div style={{ flex: 1, minWidth: 0 }}>
                <div style={{ fontSize: 27, fontWeight: 700 }}>
                  {l.name} <span style={{ fontSize: 21, fontWeight: 500, color: colors.inkMuted }}>· {l.time}</span>
                </div>
                <div style={{ fontSize: 21, color: colors.inkMuted, marginTop: 4, whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                  {l.item} · {l.detail}
                </div>
              </div>
              <span style={{ fontSize: 18, fontWeight: 700, color: l.hot ? "#fff" : "#92400e", background: l.hot ? store.color : "#fef3c7", borderRadius: 999, padding: "6px 14px", whiteSpace: "nowrap" }}>{l.tag}</span>
            </div>
          );
        })}
      </div>
      <div style={{ position: "absolute", bottom: 0, left: "50%", transform: `translate(-50%, ${interpolate(badge, [0, 1], [30, 0])}px)`, opacity: badge, fontFamily, fontSize: 30, fontWeight: 700, color: "var(--p-on-accent)", background: colors.accent, borderRadius: 999, padding: "18px 34px", whiteSpace: "nowrap" }}>
        {leads.badge}
      </div>
    </Scene>
  );
};
