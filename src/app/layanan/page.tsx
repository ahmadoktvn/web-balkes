import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, GraduationCap } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { ServiceCard } from "@/components/ServiceCard";
import { getServices, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Layanan & Daftar Paket",
  description:
    "Jelajahi layanan fotografi dan videografi Balkes Visual: Wedding, Pre-Wedding, Event, Food & Product, Beauty, Family, hingga Balkes Yearbook.",
};

export default async function LayananPage() {
  const [settings, services] = await Promise.all([
    getSiteSettings(),
    getServices(),
  ]);

  return (
    <>
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1 pt-28 md:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
          {/* Header */}
          <header className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
              Katalog Layanan
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
              Layanan Fotografi &amp; Videografi
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Pilih kategori layanan di bawah ini untuk melihat rincian paket, harga, dan hasil yang Anda dapatkan.
            </p>
          </header>

          {/* Services Grid */}
          <section aria-label="Daftar kategori layanan">
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </section>

          {/* Balkes Yearbook Portal Banner */}
          <section className="rounded-3xl border border-gold/25 bg-surface p-8 sm:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-start gap-4 max-w-2xl">
              <span className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-gold/15 text-gold border border-gold/30">
                <GraduationCap className="h-6 w-6" aria-hidden="true" />
              </span>
              <div className="space-y-2">
                <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                  Khusus Panitia &amp; Sekolah: Portal Balkes Yearbook
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Kelola data siswa, pemilihan foto angkatan, hingga progres produksi buku tahunan sekolah secara terpusat melalui platform Balkes Yearbook.
                </p>
              </div>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={settings.yearbookPortalUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-gold px-6 py-3 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors"
              >
                <span>Buka Portal Yearbook</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </a>
              <Link
                href="/layanan/yearbook"
                className="inline-flex items-center justify-center rounded-full border border-white/20 px-6 py-3 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
              >
                Info Paket Sekolah
              </Link>
            </div>
          </section>
        </div>
      </main>

      <Footer settings={settings} />
    </>
  );
}
