import type { Metadata } from "next";
import { ArrowDown, ArrowUpRight, GraduationCap } from "lucide-react";
import { FaqAccordion } from "@/components/FaqAccordion";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { PortfolioGrid } from "@/components/PortfolioGrid";
import { Reveal } from "@/components/Reveal";
import { ProductionRoadmap } from "@/components/yearbook/ProductionRoadmap";
import { SmartEstimator } from "@/components/yearbook/SmartEstimator";
import { YearbookConceptLab } from "@/components/yearbook/YearbookConceptLab";
import { YearbookStage } from "@/components/yearbook/YearbookStage";
import { getPortfolioItems, getSiteSettings } from "@/lib/data";
import type { FaqItem } from "@/lib/types";
import { YEARBOOK_CONCEPTS } from "@/lib/yearbook-data";

export const metadata: Metadata = {
  title: "Balkes Yearbook — Jasa Buku Tahunan Sekolah & Catatan Akhir",
  description:
    "Unit spesialis buku tahunan sekolah, film Catatan Akhir Sekolah, dan Portal Digital Balkes Yearbook. Coba simulasi 3D, Flipbook, dan rancang konsep angkatan Anda.",
};

const yearbookFaqs: FaqItem[] = [
  {
    id: "yb-faq-1",
    question: "Apa bedanya Balkes Yearbook dengan vendor buku tahunan biasa?",
    answer:
      "Selain pemotretan editorial, desain custom per angkatan, cetak hardcover/box, dan film Catatan Akhir Sekolah, setiap sekolah langsung mendapatkan akses Portal Digital Balkes Yearbook sehingga siswa bisa memilih foto dan mengisi biodata secara online tanpa rekap manual.",
  },
  {
    id: "yb-faq-2",
    question: "Berapa minimal waktu persiapan sebelum tanggal kelulusan?",
    answer:
      "Idealnya 2,5 hingga 3 bulan sebelum hari pelepasan agar sesi foto tiap kelas, kurasi siswa di portal, revisi layout, dan proses cetak berjalan nyaman tanpa terburu-buru.",
  },
  {
    id: "yb-faq-3",
    question: "Apakah data dan foto siswa di portal aman privasinya?",
    answer:
      "Ya. Setiap ruang sekolah di Portal Balkes Yearbook memiliki akses terpisah yang hanya dapat dibuka oleh siswa, panitia, dan pihak sekolah terdaftar.",
  },
  {
    id: "yb-faq-4",
    question: "Apakah bisa mengambil paket foto & video saja tanpa cetak buku?",
    answer:
      "Bisa. Anda dapat memilih format Portal Digital & Film Angkatan jika sekolah hanya membutuhkan dokumentasi foto, video Catatan Akhir Sekolah, dan arsip digital.",
  },
];

export default async function YearbookPage() {
  const [settings, portfolio] = await Promise.all([
    getSiteSettings(),
    getPortfolioItems(),
  ]);

  const yearbookPortfolio = portfolio.filter(
    (item) => item.category === "Yearbook"
  );

  return (
    <>
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1">
        {/* 1. Hero Split 2-Column + 3-in-1 Immersive Stage */}
        <section className="relative pt-28 md:pt-36 pb-16 md:pb-24 border-b border-white/5 overflow-hidden">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_rgba(234,179,8,0.12),_transparent_55%)]"
          />

          <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <span className="inline-flex items-center gap-2 rounded-full border border-gold/35 bg-gold/10 px-4 py-1.5 text-xs font-semibold uppercase tracking-widest text-gold">
                <GraduationCap className="h-4 w-4" aria-hidden="true" />
                <span>Unit Spesialis Buku Tahunan Sekolah</span>
              </span>

              <h1 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold leading-[1.08] text-ink">
                Buku Tahunan, Film Angkatan &amp;{" "}
                <span className="text-gold">Portal Digital</span> dalam Satu Ekosistem.
              </h1>

              <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
                Tidak ada template massal dan tidak perlu panitia merekap ratusan foto secara manual. Rancang konsep angkatan Anda, nikmati preview 3D &amp; Flipbook, dan kelola data siswa lewat Portal Balkes Yearbook.
              </p>

              <div className="flex flex-wrap items-center gap-4 pt-1">
                <a
                  href="#concept-lab"
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover active:scale-[0.98] transition-all"
                >
                  <span>Rancang Konsep Angkatan</span>
                  <ArrowDown className="h-4 w-4" aria-hidden="true" />
                </a>

                <a
                  href={settings.yearbookPortalUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 bg-white/5 px-6 py-3.5 text-sm font-semibold text-ink hover:bg-white/10 hover:border-gold/50 active:scale-[0.98] transition-all"
                >
                  <span>Masuk Portal Yearbook</span>
                  <ArrowUpRight className="h-4 w-4 text-gold" aria-hidden="true" />
                </a>
              </div>

              <div className="grid grid-cols-3 gap-4 pt-6 border-t border-white/10">
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gold">
                    3-in-1
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Foto, Film &amp; Cetak
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gold">
                    100%
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Desain Custom Angkatan
                  </p>
                </div>
                <div>
                  <p className="font-display text-2xl sm:text-3xl font-bold text-gold">
                    Portal
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Kurasi Online Siswa
                  </p>
                </div>
              </div>
            </div>

            <div className="lg:col-span-6">
              <YearbookStage
                cohortName="ANGKATAN 26"
                schoolName="SMA / SMK Contoh"
                concept={YEARBOOK_CONCEPTS[0]}
                boxStyle="slipcase"
              />
            </div>
          </div>
        </section>

        {/* 2. Yearbook Concept Lab */}
        <section id="concept-lab" className="py-16 md:py-24 scroll-mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Yearbook Concept Lab
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Simulasikan Nama, Konsep &amp; Moodboard Angkatanmu
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Ketik nama angkatan, pilih format packaging dan konsep pemotretan, lalu simpan hingga 3 opsi untuk langsung divoting di grup WhatsApp panitia.
                </p>
              </div>
            </Reveal>

            <YearbookConceptLab whatsappNumber={settings.whatsappNumber} />
          </div>
        </section>

        {/* 3. Interactive Production Roadmap */}
        <section className="py-16 md:py-24 bg-surface/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Alur Produksi Terintegrasi
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Dari Konsep Hingga Malam Unboxing
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Klik setiap fase di bawah ini untuk melihat pembagian kerja yang jelas antara tim Balkes Visual dan panitia sekolah.
                </p>
              </div>
            </Reveal>

            <ProductionRoadmap />
          </div>
        </section>

        {/* 4. Portfolio Yearbook */}
        {yearbookPortfolio.length > 0 && (
          <section className="py-16 md:py-24">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Dokumentasi Angkatan
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Cuplikan Karya Yearbook &amp; Catatan Akhir
                </h2>
              </div>

              <PortfolioGrid items={yearbookPortfolio} />
            </div>
          </section>
        )}

        {/* 5. Smart Estimator & Slot Reservation */}
        <section className="py-16 md:py-24 bg-surface/40 border-y border-white/5">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            <Reveal>
              <div className="max-w-2xl space-y-3">
                <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                  Estimasi &amp; Reservasi Slot
                </span>
                <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                  Hitung Kebutuhan Tim &amp; Amankan Jadwal Sekolahmu
                </h2>
                <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                  Geser perkiraan jumlah siswa untuk melihat rekomendasi kru dan estimasi waktu produksi sebelum berkonsultasi dengan tim kami.
                </p>
              </div>
            </Reveal>

            <SmartEstimator whatsappNumber={settings.whatsappNumber} />
          </div>
        </section>

        {/* 6. FAQ Panitia Sekolah */}
        <section className="py-16 md:py-24">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            <div className="lg:col-span-5 space-y-3">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                FAQ Panitia
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Pertanyaan Umum Panitia Angkatan
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Informasi seputar timeline produksi, privasi data siswa di portal, hingga pilihan paket tanpa cetak.
              </p>
            </div>
            <div className="lg:col-span-7">
              <FaqAccordion items={yearbookFaqs} />
            </div>
          </div>
        </section>
      </main>

      <Footer settings={settings} />
    </>
  );
}
