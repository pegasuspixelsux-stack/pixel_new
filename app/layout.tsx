import type { Metadata, Viewport } from "next";
import { Geist, Instrument_Serif, Inter } from "next/font/google";
import "./globals.css";
import MotionProvider from "@/components/MotionProvider";
import { siteUrl } from "@/config/site-url";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

// Inter variable font with the optical-size axis: real weights for the type scale (bold h1/h2, semibold h3 and card
// titles) and the Display cut at large sizes. Used by the heading roles in globals.css (t-h1 ... t-title).
const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
  axes: ["opsz"],
  display: "swap",
});

const instrumentSerif = Instrument_Serif({
  variable: "--font-instrument-serif",
  subsets: ["latin"],
  weight: "400",
  style: ["normal", "italic"],
  // Only the logo and a few figures use it, so it is not worth preloading ahead of the hero photo.
  preload: false,
});

// viewport-fit=cover lets env(safe-area-inset-bottom) report the phone's floating browser bar / home indicator.
export const viewport: Viewport = { viewportFit: "cover" };

const siteTitle = "Pegasus Pixels | Socio Tecnológico para la Era Digital";
const siteDescription =
  "Infraestructura digital para modernizar y estandarizar tu empresa: catálogo inteligente, captura de leads, automatización de ventas y gestión centralizada.";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: siteTitle,
  description: siteDescription,
  // Default share card for every page. Pages with their own `openGraph` (e.g. /dealio) replace it.
  // WhatsApp wants a JPG or PNG, 1200x630, ideally under 300KB, served over https.
  openGraph: {
    title: siteTitle,
    description: siteDescription,
    siteName: "Pegasus Pixels",
    url: "/",
    type: "website",
    locale: "es_ES",
    images: [{ url: "/og/default.jpg", width: 1200, height: 630, type: "image/jpeg", alt: "Pegasus Pixels: infraestructura digital para empresas modernas" }],
  },
  twitter: { card: "summary_large_image", images: ["/og/default.jpg"] },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="es"
      // The public site is always light (there is no light/dark switch). Set in the HTML itself, so there is no flash and
      // it also overrides any theme a visitor saved earlier.
      data-theme="light"
      suppressHydrationWarning
      className={`${geistSans.variable} ${instrumentSerif.variable} ${inter.variable} h-full antialiased`}
    >
      <body className="min-h-screen flex flex-col overflow-x-clip bg-canvas text-fg font-sans">
        <MotionProvider>{children}</MotionProvider>
      </body>
    </html>
  );
}
