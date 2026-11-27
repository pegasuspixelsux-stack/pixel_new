// Content for the "publish -> qualified inquiry -> leads" promos (Oikos, Nostos). Same four scenes as the Dealio
// promo, driven by this config so each product only supplies its words, colors and photos.
export interface LeadgenConfig {
  brand: string;
  store: { name: string; color: string; soft: string; logo: string; tint: string /* rgb triplet of color, for the hero overlay */ };
  hook: {
    title: string;
    pains: string[];
    search: string;
    hero: { photo: string; kicker: string; title: string; price: string; sub: string; cta: string };
    listTitle: string;
    rows: { photo: string; name: string; meta: string; price: string }[];
  };
  catalog: {
    caption: string;
    title: string;
    body: string;
    filters: string[];
    /** Filter selected mid-scene; items with that `type` stay. */
    selected: string;
    items: { photo: string; name: string; meta: string; price: string; type: string; reserved?: boolean }[];
    reservedLabel: string;
  };
  inquiry: {
    caption: string;
    title: string;
    body: string;
    item: { photo: string; title: string; meta: string };
    formTitle: string;
    answers: { q: string; a: string }[];
    send: string;
    toast: string;
  };
  leads: {
    caption: string;
    title: string;
    body: string;
    panelTitle: string;
    panelSub: string;
    rows: { name: string; item: string; detail: string; time: string; hot: boolean; tag: string }[];
    badge: string;
  };
}
