import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Camera, HeartHandshake, MapPin, Star } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getSiteSettings, getTestimonials } from "@/lib/data";

export const metadata: Metadata = {
  title: "Tentang Kami",
  description:
    "Mengenal studio Balkes Visual, tim fotografer dan videografer, perjalanan kami sejak 2022, serta testimoni klien.",
};

const workflowSteps = [
  {
    step: "01",
    title: "Konsultasi Konsep",
    description:
      "Kami mendengarkan kebutuhan acara, referensi visual, dan anggaran Anda sebelum menentukan paket terbaik.",
  },
  {
    step: "02",
    title: "Persiapan & Moodboard",
    description:
      "Tim menyusun rundown pemotretan, arahan lokasi, serta koordinasi jadwal agar hari-H berjalan lancar.",
  },
  {
    step: "03",
    title: "Eksekusi Hari-H",
    description:
      "Pengambilan gambar dan video dengan peralatan profesional dan arahan gaya yang santai serta natural.",
  },
  {
    step: "04",
    title: "Kurasi & Editing",
    description:
      "Setiap foto dan video melewati tahap seleksi ketat, retouching, dan color grading sebelum dikirim.",
  },
];

export default async function TentangKamiPage() {
  const [settings, testimonials] = await Promise.all([
    getSiteSettings(),
    getTestimonials(),
  ]);

  return (
    <>
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1 pt-28 md:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-20">
          {/* Intro Section */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
                Profil Studio
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
                Tentang Balkes Visual
              </h1>
              <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
                Balkes Visual adalah studio kreatif di bidang fotografi dan videografi yang berdiri sejak 2022. Kami hadir untuk membantu individu, keluarga, sekolah, dan pelaku bisnis mengabadikan momen serta membangun citra visual yang kuat.
              </p>
              <p className="text-sm sm:text-base text-ink-secondary leading-relaxed">
                Berawal dari dokumentasi acara lokal dan proyek kreatif independen, kini kami melayani beragam kebutuhan mulai dari Wedding, Pre-Wedding, Corporate Event, Food &amp; Product, hingga produksi Buku Tahunan Sekolah (Balkes Yearbook).
              </p>
              <div className="flex items-center gap-2 text-sm text-gold pt-1">
                <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
                <span>Area Layanan: {settings.serviceArea}</span>
              </div>
            </div>

            <div className="lg:col-span-6 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-surface">
              <Image
                src="/images/hero-studio.svg"
                alt="Studio dan tim kreatif Balkes Visual"
                fill
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-canvas/80 via-transparent to-transparent" />
              <div className="absolute bottom-5 left-5 right-5 flex items-center gap-3 rounded-xl border border-white/15 bg-canvas/85 backdrop-blur-md p-4">
                <Camera className="h-6 w-6 text-gold shrink-0" aria-hidden="true" />
                <div>
                  <p className="text-sm font-semibold text-ink">
                    Standar Visual Editorial &amp; Sinematik
                  </p>
                  <p className="text-xs text-ink-secondary">
                    Mengutamakan storytelling, ketepatan waktu, dan kenyamanan klien.
                  </p>
                </div>
              </div>
            </div>
          </section>

          {/* Cara Kerja Kami */}
          <section className="space-y-8">
            <div className="max-w-2xl space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Alur Kerja
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Cara Kerja Tim Kami
              </h2>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
              {workflowSteps.map((item) => (
                <div
                  key={item.step}
                  className="h-full flex flex-col rounded-2xl border border-white/10 bg-surface p-6 space-y-3"
                >
                  <span className="font-display text-3xl font-bold text-gold">
                    {item.step}
                  </span>
                  <h3 className="text-lg font-semibold text-ink">
                    {item.title}
                  </h3>
                  <p className="text-sm leading-relaxed text-ink-secondary">
                    {item.description}
                  </p>
                </div>
              ))}
            </div>
          </section>

          {/* Testimoni Lengkap */}
          <section className="space-y-8">
            <div className="flex items-center gap-3">
              <HeartHandshake className="h-6 w-6 text-gold" aria-hidden="true" />
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Kepercayaan Klien Kami
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {testimonials.map((item) => (
                <article
                  key={item.id}
                  className="h-full flex flex-col justify-between rounded-2xl border border-white/10 bg-surface p-6 space-y-5"
                >
                  <div className="space-y-4">
                    <div className="flex items-center gap-1 text-gold">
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
          </section>

          {/* CTA */}
          <section className="rounded-3xl border border-gold/25 bg-surface p-8 sm:p-10 flex flex-col sm:flex-row sm:items-center justify-between gap-6">
            <div className="space-y-2">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-ink">
                Ingin Berdiskusi Tentang Proyek Anda?
              </h2>
              <p className="text-sm sm:text-base text-ink-secondary">
                Hubungi tim kami untuk konsultasi konsep dan ketersediaan jadwal.
              </p>
            </div>
            <Link
              href="/booking"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-gold px-7 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors shrink-0"
            >
              <span>Booking Sekarang</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </section>
        </div>
      </main>

      <Footer settings={settings} />
    </>
  );
}
