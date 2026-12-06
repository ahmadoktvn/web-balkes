import Link from "next/link";
import {
  ArrowRight,
  Award,
  CalendarCheck,
  Camera,
  Clock,
  CreditCard,
  FolderCheck,
  MessageSquare,
  Sparkles,
  Star,
  Users,
} from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { HeroCameraLens } from "@/components/HeroCameraLens";
import { JsonLd } from "@/components/JsonLd";
import { Navbar } from "@/components/Navbar";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Reveal } from "@/components/Reveal";
import { ServiceCard } from "@/components/ServiceCard";
import {
  getFaqs,
  getPortfolioItems,
  getServices,
  getSiteSettings,
  getTestimonials,
} from "@/lib/data";

import type { SiteSettings } from "@/lib/types";

function renderHeroTagline(settings: SiteSettings) {
  return settings.taglineRich.map((block, blockIdx) => (
    <span key={block._key || blockIdx}>
      {blockIdx > 0 && <br />}
      {(block.children || []).map((child, childIdx) =>
        child.marks?.includes("strong") ? (
          <span key={child._key || childIdx} className="text-gold">
            {child.text}
          </span>
        ) : (
          <span key={child._key || childIdx}>{child.text}</span>
        )
      )}
    </span>
  ));
}

const valueProps = [
  {
    icon: Sparkles,
    title: "Kualitas Sinematik",
    description:
      "Pencahayaan, komposisi, dan color grading editorial agar setiap frame tampil berkelas.",
  },
  {
    icon: Users,
    title: "Tim Berpengalaman",
    description:
      "Fotografer dan videografer sigap mengarahkan gaya secara natural tanpa terasa kaku.",
  },
  {
    icon: Clock,
    title: "Proses Terstruktur",
    description:
      "Jadwal jelas, komunikasi responsif, dan pengiriman preview cepat sesuai komitmen.",
  },
  {
    icon: Award,
    title: "Siap Cetak & Digital",
    description:
      "File resolusi tinggi siap untuk album cetak, media sosial, maupun kebutuhan komersial.",
  },
];

const bookingSteps = [
  {
    step: "01",
    icon: Camera,
    title: "Pilih Layanan",
    description:
      "Tentukan kategori foto atau video beserta paket yang sesuai kebutuhan acara Anda.",
  },
  {
    step: "02",
    icon: CalendarCheck,
    title: "Konsultasi & Jadwal",
    description:
      "Diskusikan konsep, lokasi, dan cek ketersediaan tanggal bersama tim kami.",
  },
  {
    step: "03",
    icon: CreditCard,
    title: "Pembayaran DP",
    description:
      "Kunci jadwal pemotretan secara resmi dengan pembayaran uang muka yang transparan.",
  },
  {
    step: "04",
    icon: Sparkles,
    title: "Pemotretan & Editing",
    description:
      "Eksekusi sesi di hari-H dilanjutkan proses kurasi dan color grading profesional.",
  },
  {
    step: "05",
    icon: FolderCheck,
    title: "Pengiriman Hasil",
    description:
      "Terima seluruh hasil foto/video resolusi penuh melalui cloud link dan album cetak.",
  },
];

export default async function HomePage() {
  const [settings, services, portfolio, testimonials, faqs] = await Promise.all([
    getSiteSettings(),
    getServices(),
    getPortfolioItems(),
    getTestimonials(),
    getFaqs(),
  ]);

  const featuredPortfolio = portfolio.filter((item) => item.featured).slice(0, 6);
  const waHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    "Halo Balkes Visual, saya ingin konsultasi terkait jasa fotografi & videografi."
  )}`;

  return (
    <>
      <JsonLd settings={settings} />
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1">
        {/* 1. Hero Section */}
        <section className="relative min-h-[88vh] flex items-center pt-24 pb-16 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_72%_45%,rgba(234,179,8,0.12),transparent_55%),linear-gradient(to_bottom,#0B0B0D,#0B0B0D)]"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 w-full">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
              <div className="lg:col-span-6 xl:col-span-7 space-y-6">
                <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-medium uppercase tracking-widest text-gold">
                  Studio Fotografi &amp; Videografi Profesional
                </span>

                <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.1] text-ink">
                  {renderHeroTagline(settings)}
                </h1>

                <p className="text-base sm:text-lg leading-relaxed text-ink-secondary max-w-2xl">
                  {settings.description}
                </p>

                <div className="flex flex-wrap items-center gap-4 pt-2">
                  <Link
                    href="/booking"
                    className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <span>Konsultasi &amp; Booking</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>

                  <Link
                    href="/portofolio"
                    className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/5 px-7 py-3.5 text-sm font-semibold text-ink hover:bg-white/10 hover:border-white/50 active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    Lihat Portofolio
                  </Link>
                </div>
              </div>

              <div className="lg:col-span-6 xl:col-span-5">
                <HeroCameraLens />
              </div>
            </div>
          </div>

          {/* Editorial Camera Metadata & Scroll Indicator */}
          <div className="absolute bottom-6 inset-x-0 z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex items-end justify-between text-xs text-ink-muted">
            <span className="hidden sm:inline-block tracking-widest uppercase font-mono">
              18-55mm &bull; Cinema &bull; Editorial
            </span>
            <div className="flex items-center gap-3 ml-auto">
              <span className="tracking-widest uppercase text-[11px]">Scroll</span>
              <span className="relative h-8 w-[1.5px] bg-white/15 overflow-hidden">
                <span className="animate-scroll-line absolute inset-x-0 top-0 h-4 bg-gold" />
              </span>
            </div>
          </div>
        </section>

        {/* 2. Kenapa Balkes Visual */}
        <section className="py-16 md:py-24 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="max-w-2xl space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Keunggulan Kami
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Kenapa Memilih Balkes Visual?
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Setiap proyek dikerjakan dengan standar visual yang konsisten, komunikasi yang jelas, dan perhatian penuh pada detail.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {valueProps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.title} delay={idx * 80} className="h-full">
                    <div className="h-full flex flex-col rounded-2xl border border-white/10 bg-surface p-6 space-y-4 transition-colors hover:border-gold/35">
                      <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-gold/15 text-gold border border-gold/25">
                        <Icon className="h-5 w-5" aria-hidden="true" />
                      </span>
                      <h3 className="text-lg font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>

        {/* 3. Layanan Unggulan */}
        <section className="py-16 md:py-24 bg-surface/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Layanan Kami
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Solusi Visual untuk Setiap Kebutuhan
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Dari momen sakral pernikahan, katalog produk UMKM, hingga dokumentasi buku tahunan sekolah.
                </p>
              </div>

              <Link
                href="/layanan"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-hover transition-colors shrink-0"
              >
                <span>Lihat Semua Layanan &amp; Harga</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 lg:gap-8">
              {services.slice(0, 6).map((service) => (
                <ServiceCard key={service.id} service={service} />
              ))}
            </div>
          </div>
        </section>

        {/* 4. Portofolio Pilihan */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Portofolio
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Karya Pilihan Terbaru
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Klik salah satu karya untuk melihat detail proyek dalam tampilan penuh.
                </p>
              </div>

              <Link
                href="/portofolio"
                className="inline-flex items-center gap-2 text-sm font-semibold text-gold hover:text-gold-hover transition-colors shrink-0"
              >
                <span>Jelajahi Galeri Lengkap</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <Reveal>
              <PortfolioGrid items={featuredPortfolio} bento />
            </Reveal>
          </div>
        </section>

        {/* 5. Cara Booking */}
        <section className="py-16 md:py-24 bg-surface/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            <div className="text-center max-w-2xl mx-auto space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Alur Pemesanan
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Cara Booking di Balkes Visual
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Lima langkah sederhana dari konsultasi awal hingga hasil akhir siap Anda nikmati.
              </p>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 lg:gap-5">
              {bookingSteps.map((item, idx) => {
                const Icon = item.icon;
                return (
                  <Reveal key={item.step} delay={idx * 70} className="h-full">
                    <div className="h-full flex flex-col rounded-2xl border border-white/10 bg-surface p-5 space-y-3 transition-colors hover:border-gold/35">
                      <div className="flex items-center justify-between">
                        <span className="font-display text-2xl font-bold text-gold">
                          {item.step}
                        </span>
                        <Icon className="h-5 w-5 text-ink-secondary" aria-hidden="true" />
                      </div>
                      <h3 className="text-base font-semibold text-ink">
                        {item.title}
                      </h3>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        {item.description}
                      </p>
                    </div>
                  </Reveal>
                );
              })}
            </div>

            <div className="text-center">
              <Link
                href="/booking"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors"
              >
                <span>Mulai Booking Sekarang</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>
          </div>
        </section>

        {/* 6. Testimoni & FAQ */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
            {/* Testimoni */}
            <div className="space-y-10">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Testimoni Klien
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Apa Kata Mereka Tentang Kami
                </h2>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {testimonials.slice(0, 3).map((item) => (
                  <article
                    key={item.id}
                    className="h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-6 space-y-5"
                  >
                    <div className="space-y-4">
                      <div
                        role="img"
                        className="flex items-center gap-1 text-gold"
                        aria-label={`Rating ${item.rating} dari 5`}
                      >
                        {Array.from({ length: item.rating }).map((_, idx) => (
                          <Star
                            key={idx}
                            className="h-4 w-4 fill-current"
                            aria-hidden="true"
                          />
                        ))}
                      </div>
                      <p className="text-sm leading-relaxed text-ink-secondary">
                        &ldquo;{item.quote}&rdquo;
                      </p>
                    </div>
                    <div className="pt-4 border-t border-white/10">
                      <p className="text-sm font-semibold text-ink">
                        {item.clientName}
                      </p>
                      <p className="text-xs text-ink-muted">{item.eventType}</p>
                    </div>
                  </article>
                ))}
              </div>
            </div>

            {/* FAQ */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start pt-4">
              <div className="lg:col-span-5 space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  FAQ
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Pertanyaan yang Sering Diajukan
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Masih ada hal yang ingin ditanyakan mengenai jadwal, lokasi, atau kustomisasi paket? Tim kami siap membantu.
                </p>
              </div>
              <div className="lg:col-span-7">
                <FaqAccordion items={faqs} />
              </div>
            </div>
          </div>
        </section>

        {/* 7. Final CTA Banner */}
        <section className="py-16 md:py-20 border-t border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <div className="rounded-3xl border border-gold/25 bg-gradient-to-br from-surface via-surface to-gold/10 p-8 sm:p-12 md:p-16 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
              <div className="max-w-2xl space-y-3">
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Siap Mengabadikan Momen Berharga Anda?
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Konsultasikan konsep, tanggal acara, dan kebutuhan visual Anda bersama tim Balkes Visual secara gratis.
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-4 shrink-0">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors"
                >
                  <MessageSquare className="h-4 w-4" aria-hidden="true" />
                  <span>Chat WhatsApp</span>
                </a>
                <Link
                  href="/booking"
                  className="inline-flex items-center justify-center rounded-full border border-white/25 px-7 py-3.5 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
                >
                  Isi Form Booking
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </>
  );
}
