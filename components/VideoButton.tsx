"use client";

import { useEffect, useRef, useState } from "react";
import { ArrowLeft, RotateCcw } from "lucide-react";

// Hero "Ver video" button. Plays the promo over the current page, never in a new page or tab:
// - Desktop (fine pointer, md and up): a centered modal with a dark blurred backdrop, just the 9:16 video frame and a
//   "Volver a la página" button. Clicking outside the video or pressing Escape also closes it.
// - Phones and tablets (coarse pointer or narrow screen): a full-screen overlay with the same button inside; the
//   overlay itself goes full screen where the browser allows it (Android); on iPhone it fills the viewport.
// Either way the video starts inside the click (browsers only allow sound and full screen from a user gesture),
// page scroll is locked while open, and closing pauses the video and rewinds it to the start.
// `href` (the /videos/<slug> player page) stays as the link target, so it still works without JavaScript.
type Mode = "desktop" | "mobile" | null;

export default function VideoButton({ href, src, label, className }: { href: string; src: string; label: string; className?: string }) {
  const overlay = useRef<HTMLDivElement>(null);
  const video = useRef<HTMLVideoElement>(null);
  const [mode, setMode] = useState<Mode>(null);
  const [ended, setEnded] = useState(false);

  const close = () => {
    const v = video.current;
    if (v) {
      v.pause();
      v.currentTime = 0;
    }
    if (document.fullscreenElement) void document.exitFullscreen().catch(() => {});
    setMode(null);
    setEnded(false);
  };

  // Escape closes; leaving full screen with the system back gesture (mobile) closes too.
  useEffect(() => {
    if (!mode) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") close();
    };
    const onFs = () => {
      if (mode === "mobile" && !document.fullscreenElement) close();
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("fullscreenchange", onFs);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("fullscreenchange", onFs);
    };
  });

  // Lock page scroll while open.
  useEffect(() => {
    if (!mode) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = prev;
    };
  }, [mode]);

  const onClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    const mobile = window.matchMedia("(pointer: coarse), (max-width: 767px)").matches;
    setMode(mobile ? "mobile" : "desktop");
    setEnded(false);
    const v = video.current;
    if (v) {
      v.currentTime = 0;
      void v.play().catch(() => {});
    }
    if (mobile) overlay.current?.requestFullscreen?.().catch(() => {});
  };

  const replay = () => {
    setEnded(false);
    const v = video.current;
    if (v) {
      v.currentTime = 0;
      void v.play();
    }
  };

  const desktop = mode === "desktop";
  const backButton = (
    <button
      type="button"
      onClick={close}
      className="t-small inline-flex items-center gap-2 rounded-full bg-black/60 px-4 py-2.5 font-semibold text-white backdrop-blur-sm transition-colors hover:bg-black/80"
    >
      <ArrowLeft size={18} aria-hidden />
      Volver a la página
    </button>
  );

  return (
    <>
      <a href={href} onClick={onClick} className={className}>
        {label}
      </a>
      <div
        ref={overlay}
        role="dialog"
        aria-modal="true"
        aria-label={label}
        // Desktop: clicking the backdrop (outside the video frame) closes the modal.
        onClick={desktop ? (e) => e.target === e.currentTarget && close() : undefined}
        className={
          !mode
            ? "hidden"
            : desktop
              ? "fixed inset-0 z-[100] flex flex-col items-center justify-center gap-4 bg-black/70 p-6 backdrop-blur-md"
              : "fixed inset-0 z-[100] flex items-center justify-center bg-black"
        }
      >
        {/* Desktop: the button sits above the frame, aligned to its right edge. */}
        {desktop && <div className="flex w-[min(calc(86vh*9/16),90vw)] justify-end">{backButton}</div>}
        <div className={desktop ? "relative aspect-[9/16] h-[min(86vh,calc(90vw*16/9))] overflow-hidden rounded-2xl bg-black shadow-[0_30px_80px_rgba(0,0,0,0.6)]" : "relative h-full w-full"}>
          <video ref={video} src={src} preload="none" controls playsInline onEnded={() => setEnded(true)} className="h-full w-full object-contain" />
          {/* Mobile: the button sits inside the video, top-right (the promo videos keep that corner free). */}
          {!desktop && mode && <div className="absolute top-[max(1rem,env(safe-area-inset-top))] right-4">{backButton}</div>}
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
      </div>
    </>
  );
}
