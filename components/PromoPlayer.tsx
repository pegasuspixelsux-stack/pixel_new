"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw, Volume2 } from "lucide-react";
import { ctaButton, secondaryButton } from "@/components/landing-styles";

// Vertical promo player. When the video ends, an overlay offers the way back to the landing page, a demo request
// and a replay; the "Volver" link above the video is there from the start.
export default function PromoPlayer({ src, title, landing }: { src: string; title: string; landing: { href: string; label: string } }) {
  const video = useRef<HTMLVideoElement>(null);
  const [ended, setEnded] = useState(false);

  const [muted, setMuted] = useState(false);

  // Start playing as soon as the page opens (visitors arrive by clicking "Ver video"). If the browser blocks
  // autoplay with sound, start muted (always allowed) and offer a button to turn the sound on.
  useEffect(() => {
    const v = video.current;
    if (!v) return;
    v.play().catch(() => {
      v.muted = true;
      setMuted(true);
      v.play().catch(() => {});
    });
  }, []);

  const unmute = () => {
    const v = video.current;
    if (v) {
      v.muted = false;
      void v.play();
    }
    setMuted(false);
  };

  const replay = () => {
    setEnded(false);
    const v = video.current;
    if (v) {
      v.currentTime = 0;
      void v.play();
    }
  };

  return (
    <div className="mx-auto flex w-full max-w-[26rem] flex-col gap-4">
      <Link href={landing.href} className="t-small inline-flex w-fit items-center gap-2 font-medium text-fg/75 transition-colors hover:text-fg">
        <ArrowLeft size={18} aria-hidden />
        Volver a {landing.label}
      </Link>

      <div className="relative aspect-[9/16] w-full overflow-hidden rounded-3xl border border-fg/15 bg-black shadow-[0_30px_80px_rgba(0,0,0,0.5)]">
        <video
          ref={video}
          src={src}
          controls
          playsInline
          preload="auto"
          onEnded={() => setEnded(true)}
          onPlay={() => setEnded(false)}
          onVolumeChange={(e) => setMuted(e.currentTarget.muted)}
          className="absolute inset-0 h-full w-full object-cover"
          aria-label={`Video promocional de ${title}`}
        />
        {muted && !ended && (
          <button
            type="button"
            onClick={unmute}
            className="t-small absolute top-4 left-1/2 inline-flex -translate-x-1/2 items-center gap-2 rounded-full bg-black/70 px-4 py-2.5 font-semibold text-white backdrop-blur-sm"
          >
            <Volume2 size={18} aria-hidden />
            Activar sonido
          </button>
        )}
        {ended && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/75 p-8 text-center backdrop-blur-sm">
            <p className="t-h3 text-white">¿Le interesa {title}?</p>
            <Link href={landing.href} className={`${ctaButton} w-full justify-center`}>
              <ArrowLeft size={16} aria-hidden />
              Volver a {landing.label}
            </Link>
            <Link href={`${landing.href}#contacto`} className={`${secondaryButton} w-full justify-center border-white/50 text-white`}>
              Solicitar demostración
            </Link>
            <button type="button" onClick={replay} className="t-small mt-2 inline-flex items-center gap-2 font-medium text-white/75 transition-colors hover:text-white">
              <RotateCcw size={16} aria-hidden />
              Ver de nuevo
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
