import type { Metadata, Viewport } from "next";
import Analytics from "@/components/shell/Analytics";
import Backdrop from "@/components/shell/Backdrop";
import UxProbe from "@/components/shell/UxProbe";
import {
  IS_PREVIEW_HOST,
  SITE_DESCRIPTION,
  SITE_KEYWORDS,
  SITE_LANG,
  SITE_NAME,
  SITE_NAME_EN,
  SITE_SAME_AS,
  SITE_URL,
} from "@/lib/site";
import { THEME_SURFACE } from "@/lib/theme";
import "./globals.css";

const orgJsonLd = {
  "@context": "https://schema.org",
  "@type": "Organization",
  "@id": `${SITE_URL}/#organization`,
  name: SITE_NAME_EN,
  url: `${SITE_URL}/`,
  logo: { "@type": "ImageObject", url: `${SITE_URL}/apple-icon`, width: 180, height: 180 },
  description: SITE_DESCRIPTION,
  ...(SITE_SAME_AS.length > 0 ? { sameAs: SITE_SAME_AS } : {}),
};

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: { default: `${SITE_NAME} — Free U.S. License & Certification Practice Exams`, template: `%s · ${SITE_NAME}` },
  description: SITE_DESCRIPTION,
  keywords: SITE_KEYWORDS,
  openGraph: {
    title: `${SITE_NAME} — Free U.S. License & Certification Practice Exams`,
    description: SITE_DESCRIPTION,
    url: SITE_URL,
    siteName: SITE_NAME_EN,
    type: "website",
    locale: SITE_LANG.replace("-", "_"),
    images: [{ url: "/opengraph-image", width: 1200, height: 630, alt: SITE_NAME }],
  },
  twitter: {
    card: "summary_large_image",
    title: `${SITE_NAME} — Free U.S. License & Certification Practice Exams`,
    description: SITE_DESCRIPTION,
    images: ["/opengraph-image"],
  },
  robots: IS_PREVIEW_HOST ? { index: false, follow: true } : undefined,
};

export const viewport: Viewport = {
  themeColor: THEME_SURFACE,
  width: "device-width",
  initialScale: 1,
  colorScheme: "light",
};

export default function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang={SITE_LANG}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Inter:wght@400;500;600;700;800&family=JetBrains+Mono:wght@500;700&family=Newsreader:opsz,wght@6..72,600;6..72,700;6..72,800&display=swap"
        />
      </head>
      <body>
        <Backdrop />
        {children}
        <Analytics />
        <UxProbe />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(orgJsonLd) }}
        />
      </body>
    </html>
  );
}
