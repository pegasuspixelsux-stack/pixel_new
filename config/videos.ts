// Promo videos with their own player page (/videos/<slug>), each tied to the landing page it promotes.
// MP4s live in public/video; bump the -vN suffix when replacing a file so caches fetch the new one.
export interface PromoVideo {
  slug: string;
  title: string;
  /** Landing page the "Volver" links return to. */
  landing: { href: string; label: string };
  src: string;
  /** Page theme class from app/globals.css, so the player matches its landing page. */
  themeClass: string;
}

export const promoVideos: PromoVideo[] = [
  {
    slug: "merkado-b2b",
    title: "Merkado B2B",
    landing: { href: "/merkado-b2b", label: "Merkado B2B" },
    src: "/video/merkado-b2b-promo-v2.mp4",
    themeClass: "theme-merkado-b2b",
  },
  {
    slug: "merkado",
    title: "Merkado",
    landing: { href: "/merkado", label: "Merkado" },
    src: "/video/merkado-promo-v1.mp4",
    themeClass: "theme-merkado",
  },
  {
    slug: "dealio",
    title: "Dealio",
    landing: { href: "/dealio", label: "Dealio" },
    src: "/video/dealio-promo-v1.mp4",
    themeClass: "theme-dealio",
  },
  {
    slug: "oikos",
    title: "Oikos",
    landing: { href: "/oikos", label: "Oikos" },
    src: "/video/oikos-promo-v1.mp4",
    themeClass: "theme-oikos",
  },
  {
    slug: "nostos",
    title: "Nostos",
    landing: { href: "/nostos", label: "Nostos" },
    src: "/video/nostos-promo-v1.mp4",
    themeClass: "theme-nostos",
  },
];

export const getPromoVideo = (slug: string) => promoVideos.find((v) => v.slug === slug);
