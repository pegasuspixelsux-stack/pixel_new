import type { Metadata } from "next";
import { notFound } from "next/navigation";
import PromoPlayer from "@/components/PromoPlayer";
import { getPromoVideo, promoVideos } from "@/config/videos";

// Player page for each promo video, in its landing page's theme, with the way back to that page.
export function generateStaticParams() {
  return promoVideos.map((v) => ({ slug: v.slug }));
}

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const { slug } = await params;
  const video = getPromoVideo(slug);
  if (!video) return {};
  return {
    title: `${video.title} | Video | Pegasus Pixels`,
    description: `Video promocional de ${video.title}, de Pegasus Pixels.`,
  };
}

export default async function PromoVideoPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const video = getPromoVideo(slug);
  if (!video) notFound();
  return (
    <main className={`${video.themeClass} flex min-h-svh flex-1 items-center px-6 py-10`}>
      <PromoPlayer src={video.src} title={video.title} landing={video.landing} />
    </main>
  );
}
