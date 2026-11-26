import Image from "next/image";

// Hidden on phones (shown from md up). Five phone screenshots filling the full content width, graduated by size: the center one is the biggest, the two
// next to it are smaller, and the two at the ends are the smallest. All keep the cut-out phones' 298x614 proportions (transparent WebP, background removed) and
// are centered vertically. The widths add up to exactly 100% with no gaps, so the boxes touch. On phones only three show and the list bleeds to the screen edges: the center box is 56% of the screen and each side box is 44%, centered so that half of each side box is cut off by the screen edge.
// From md up the widths are 1.5x the old ones (24.75 / 31.5 / 37.5 / 31.5 / 24.75 = 150%), so each phone overlaps its inner neighbor by
// 12.5% of the row (4 joins x 12.5% = 50%) to keep the row at the full content width. Stacking goes from big to small: center on top, ends underneath.
const mockups = [
  // Phones: only the center and the two beside it show (the sides are cut off by the screen edge); the outer two appear from md up.
  { src: "/ticker_images/phone-1.webp", cls: "hidden md:block md:w-[24.75%] md:-mr-[12.5%] z-10", delay: "0.55s" },
  { src: "/ticker_images/phone-2.webp", cls: "w-[44%] md:w-[31.5%] md:-mr-[12.5%] z-20", delay: "0.4s" },
  { src: "/ticker_images/phone-3.webp", cls: "w-[56%] md:w-[37.5%] z-30", delay: "0.25s" },
  { src: "/ticker_images/phone-4.webp", cls: "w-[44%] md:w-[31.5%] md:-ml-[12.5%] z-20", delay: "0.4s" },
  { src: "/ticker_images/phone-5.webp", cls: "hidden md:block md:w-[24.75%] md:-ml-[12.5%] z-10", delay: "0.55s" },
];

export default function HeroMockups() {
  return (
    <ul aria-label="Proyectos" className="hidden items-center justify-center md:mx-0 md:-my-5 md:flex md:w-full md:overflow-visible lg:col-start-2 lg:row-span-6 lg:row-start-1 lg:self-center">
      {mockups.map(({ src, cls, delay }, i) => (
        <li key={src} style={{ "--rise-delay": delay } as React.CSSProperties} className={`hero-rise relative aspect-[298/614] shrink-0 ${cls}`}>
          <Image
            src={src}
            alt=""
            fill
            // Only the center phone is likely to matter for LCP on small screens; the rest can load lazily.
            priority={i === 2}
            sizes="(min-width: 1024px) 450px, 38vw"
            quality={75}
            className="object-contain drop-shadow-[0_10px_30px_rgba(0,0,0,0.55)]"
          />
        </li>
      ))}
    </ul>
  );
}
