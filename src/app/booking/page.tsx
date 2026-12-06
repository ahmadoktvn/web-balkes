import { Suspense } from "react";
import type { Metadata } from "next";
import { Clock, MapPin, MessageCircle, ShieldCheck } from "lucide-react";
import { BookingForm } from "@/components/BookingForm";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getServices, getSiteSettings } from "@/lib/data";

export const metadata: Metadata = {
  title: "Booking & Konsultasi",
  description:
    "Konsultasikan jadwal dan konsep pemotretan atau videografi Anda bersama tim Balkes Visual.",
};

export default async function BookingPage() {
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
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
          <header className="max-w-3xl space-y-4">
            <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
              Reservasi Jadwal
            </span>
            <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
              Booking &amp; Konsultasi Gratis
            </h1>
            <p className="text-base sm:text-lg text-ink-secondary leading-relaxed">
              Isi formulir singkat di bawah ini untuk mengecek ketersediaan tanggal dan berdiskusi langsung dengan tim kami melalui WhatsApp.
            </p>
          </header>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
            {/* Info Column */}
            <aside className="lg:col-span-5 space-y-6 rounded-2xl border border-white/10 bg-surface p-6 sm:p-8">
              <h2 className="font-display text-2xl font-bold text-ink">
                Informasi Pemesanan
              </h2>

              <ul className="space-y-5 text-sm text-ink-secondary">
                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">Jam Operasional</p>
                    <p>{settings.operatingHours}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">Area Layanan</p>
                    <p>{settings.serviceArea}</p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <ShieldCheck className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">Sistem Kunci Tanggal</p>
                    <p>
                      Konsultasi konsep 100% gratis. Pembayaran DP 30%–50% hanya dilakukan setelah jadwal dan paket disepakati.
                    </p>
                  </div>
                </li>
                <li className="flex items-start gap-3">
                  <MessageCircle className="h-5 w-5 text-gold shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-ink">WhatsApp Resmi</p>
                    <p>+{settings.whatsappNumber}</p>
                  </div>
                </li>
              </ul>
            </aside>

            {/* Form Column */}
            <div className="lg:col-span-7">
              <Suspense
                fallback={
                  <div className="rounded-2xl border border-white/10 bg-surface p-8 text-sm text-ink-secondary">
                    Memuat formulir booking...
                  </div>
                }
              >
                <BookingForm
                  services={services}
                  whatsappNumber={settings.whatsappNumber}
                />
              </Suspense>
            </div>
          </div>
        </div>
      </main>

      <Footer settings={settings} />
    </>
  );
}
