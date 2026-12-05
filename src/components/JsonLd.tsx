import type { SiteSettings } from "@/lib/types";

export function JsonLd({ settings }: { settings: SiteSettings }) {
  const baseUrl =
    process.env.NEXT_PUBLIC_SITE_URL || "https://balkesvisual.netlify.app";

  const structuredData = {
    "@context": "https://schema.org",
    "@type": "PhotographyBusiness",
    name: settings.brandName,
    description: settings.description,
    url: baseUrl,
    telephone: `+${settings.whatsappNumber}`,
    email: settings.email,
    areaServed: settings.serviceArea,
    sameAs: [settings.instagramUrl, settings.tiktokUrl].filter(Boolean),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }}
    />
  );
}
