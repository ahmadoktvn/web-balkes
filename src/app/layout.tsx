import type { Metadata } from "next";
import { Cormorant_Garamond, Plus_Jakarta_Sans } from "next/font/google";
import { getSiteSettings } from "@/lib/data";
import "./globals.css";

const cormorant = Cormorant_Garamond({
  variable: "--font-cormorant",
  subsets: ["latin"],
  weight: ["600", "700"],
  display: "swap",
});

const plusJakarta = Plus_Jakarta_Sans({
  variable: "--font-plus-jakarta",
  subsets: ["latin"],
  weight: ["400", "500", "600", "700"],
  display: "swap",
});

export async function generateMetadata(): Promise<Metadata> {
  const settings = await getSiteSettings();
  const siteTitle = `${settings.brandName} | Jasa Fotografi & Videografi Profesional`;
  const iconUrl = settings.faviconUrl || settings.logoUrl;

  return {
    metadataBase: new URL(
      process.env.NEXT_PUBLIC_SITE_URL || "https://balkesvisual.netlify.app"
    ),
    title: {
      default: siteTitle,
      template: `%s | ${settings.brandName}`,
    },
    description:
      settings.description ||
      "Jasa fotografi dan videografi profesional untuk Wedding, Pre-Wedding, Event, Food, Product, Beauty, Family, dan Yearbook dengan sentuhan sinematik.",
    ...(iconUrl
      ? {
          icons: {
            icon: iconUrl,
            shortcut: iconUrl,
            apple: iconUrl,
          },
        }
      : {}),
    openGraph: {
      type: "website",
      locale: "id_ID",
      siteName: settings.brandName,
      title: siteTitle,
      description:
        "Abadikan setiap momen berharga bersama Balkes Visual. Layanan fotografi & videografi profesional untuk kebutuhan personal, acara, dan bisnis.",
    },
    twitter: {
      card: "summary_large_image",
      title: siteTitle,
      description:
        "Layanan fotografi dan videografi profesional dengan sentuhan sinematik.",
    },
    robots: {
      index: true,
      follow: true,
    },
  };
}

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="id"
      data-scroll-behavior="smooth"
      className={`${cormorant.variable} ${plusJakarta.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col bg-canvas text-ink">
        {children}
      </body>
    </html>
  );
}
