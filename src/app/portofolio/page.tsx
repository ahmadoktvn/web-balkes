import type { Metadata } from "next";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { getPortfolioItems, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Portofolio Karya",
  description:
    "Galeri foto dan video karya Balkes Visual untuk Wedding, Pre-Wedding, Event, Food & Product, Beauty, Family, dan Yearbook.",
};

export default async function PortofolioPage() {
  const [settings, portfolio] = await Promise.all([
    getSiteSettings(),
    getPortfolioItems(),
  ]);

  return (
    <>
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1 pt-28 md:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <header className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
              Galeri Karya
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
              Portofolio Balkes Visual
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Telusuri kurasi dokumentasi foto dan video terbaik kami berdasarkan kategori acara dan kebutuhan brand.
            </p>
          </header>

          <PortfolioGrid items={portfolio} showFilter />
        </div>
      </main>

      <Footer settings={settings} />
    </>
  );
}
