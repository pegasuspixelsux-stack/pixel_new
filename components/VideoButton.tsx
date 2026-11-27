"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { ArrowLeft, RotateCcw } from "lucide-react";

// Hero "Ver video" button. Desktop: a normal link to the player page (/videos/<slug>). Phones and tablets
// (coarse pointer or narrow screen): opens a full-screen overlay on the landing page itself, with the video and a
// "Volver a la página" button always visible inside it. The overlay (not the bare video) goes full screen where the
// browser allows it (Android), so the button stays on screen; on iPhone it fills the viewport. Started inside the
// tap, since browsers only allow full screen and sound from a user gesture.
export default function VideoButton({ href, src, label, className }: { href: string; src: string; label: string; className?: string }) {
  const overlay = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [open, setOpen] = useState(false);
  const [ended, setEnded] = useState(false);

  const close = () => {
    video.current?.pause();
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setOpen(false);
    setEnded(false);
  };

  // Leaving full screen with the system back gesture / Esc also closes the overlay.
  useEffect(() => {
    const onFs = () => {
      if (!document.fullscreenElement && open) close();
    };
    document.addEventListener("fullscreenchange", onFs);
    return () => document.removeEventListener("fullscreenchange", onFs);
  });

  // Lock page scroll while the overlay is open.
  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [open]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (!window.matchMedia("(pointer: coarse), (max-width: 767px)").matches) return; // desktop: player page
    e.preventDefault();
    setOpen(true);
    setEnded(false);
    const v = video.current;
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    }
    overlay.current?.requestFullscreen?.().catch(() => {});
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
    <>
      {/* Client-side navigation on desktop keeps the click's user activation, so the player can start with sound. */}
      <Link href={href} onClick={onClick} className={className}>
        {label}
      </Link>
      <div
        ref={overlay}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        className={open ? "fixed inset-0 z-[100] flex items-center justify-center bg-black" : "hidden"}
      >
        <video ref={video} src={src} preload="none" controls playsInline onEnded={() => setEnded(true)} className="h-full w-full object-contain" />
        {/* Top-right: the promo videos keep that corner free (their headings are top-left). */}
        <button
          type="button"
          onClick={close}
          className="t-small absolute top-[max(1rem,env(safe-area-inset-top))] right-4 inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2.5 font-semibold text-white backdrop-blur-sm"
        >
          <ArrowLeft size={18} aria-hidden />
          Volver a la página
        </button>
        {ended && (
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-black/70 p-8 text-center">
            <button type="button" onClick={close} className="t-small inline-flex w-full max-w-xs items-center justify-center gap-2 rounded-full bg-white px-6 py-4 font-semibold text-black">
              <ArrowLeft size={18} aria-hidden />
              Volver a la página
            </button>
            <button type="button" onClick={replay} className="t-small inline-flex items-center gap-2 font-medium text-white/80">
              <RotateCcw size={16} aria-hidden />
              Ver de nuevo
            </button>
          </div>
        )}
      </div>
    </>
  );
}
