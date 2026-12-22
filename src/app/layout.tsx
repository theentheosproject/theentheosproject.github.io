import type { CSSProperties, ReactNode } from "react";
import type { Metadata, Viewport } from "next";
import localFont from "next/font/local";
import Companion from "@/components/Companion";
import Crisis from "@/components/Crisis";
import SiteHeader from "@/components/SiteHeader";
import SiteFooter from "@/components/SiteFooter";
import { site } from "@/data/site";
import "./globals.css";

/* Both typefaces are files in this repository (src/fonts, with their licences), served from this site itself.
   Archivo is the home's voice. Cormorant Garamond is used for his quoted words and nothing else. */
const text = localFont({
  src: "../fonts/archivo-latin-wght-normal.woff2",
  weight: "100 900",
  variable: "--font-text-face",
  display: "swap",
});
const his = localFont({
  src: "../fonts/cormorant-garamond-latin-600-normal.woff2",
  weight: "600",
  variable: "--font-his-face",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(site.address),
  title: { default: `${site.name}: a door to his own site`, template: `%s | ${site.organisation}` },
  description: "A friend's doorway to theentheosproject.com. Nothing here speaks for The Entheos Project.",
  /* Search engines: the switch is `indexable` in src/data/site.ts. */
  robots: site.indexable ? { index: true, follow: true } : { index: false, follow: false },
  icons: { icon: [{ url: "/icon.svg", type: "image/svg+xml" }] },
  referrer: "no-referrer",
};

export const viewport: Viewport = { width: "device-width", initialScale: 1, colorScheme: "light dark", interactiveWidget: "resizes-content" };

const tone = {
  "--tone-primary": site.tone.primary,
  "--tone-deep": site.tone.deep,
  "--tone-mid": site.tone.mid,
  "--tone-tint": site.tone.tint,
  "--tone-on-dark": site.tone.onDark,
  "--tone-on-dark-soft": site.tone.onDarkSoft,
} as CSSProperties;

export default function RootLayout({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <html lang={site.language} className={`${text.variable} ${his.variable}`} style={tone}>
      <body>
        <a href="#main" className="skip">
          {site.ui.skip}
        </a>
        <Crisis />
        <SiteHeader />
        <main id="main">{children}</main>
        <SiteFooter />
        <Companion />
      </body>
    </html>
  );
}
