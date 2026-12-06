import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, Check, MessageCircle } from "lucide-react";
import { Footer } from "@/components/Footer";
import { Navbar } from "@/components/Navbar";
import { getServiceBySlug, getServices, getSiteSettings } from "@/lib/data";

export async function generateStaticParams() {
  const services = await getServices();
  return services.map((service) => ({ slug: service.slug }));
}

export async function generateMetadata(props: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await props.params;
  const service = await getServiceBySlug(slug);
  if (!service) {
    return { title: "Layanan Tidak Ditemukan" };
  }
  return {
    title: service.title,
    description: service.shortDescription,
    openGraph: {
      title: `${service.title} | Balkes Visual`,
      description: service.shortDescription,
    },
  };
}

export default async function ServiceDetailPage(props: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await props.params;
  const [settings, service] = await Promise.all([
    getSiteSettings(),
    getServiceBySlug(slug),
  ]);

  if (!service) {
    notFound();
  }

  return (
    <>
      <Navbar
        brandName={settings.brandName}
        logoUrl={settings.logoUrl}
        yearbookPortalUrl={settings.yearbookPortalUrl}
      />

      <main className="flex-1 pt-28 md:pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
          {/* Breadcrumb */}
          <nav aria-label="Breadcrumb" className="text-sm text-ink-secondary">
            <Link
              href="/layanan"
              className="inline-flex items-center gap-2 hover:text-gold transition-colors"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Kembali ke Semua Layanan</span>
            </Link>
          </nav>

          {/* Intro Split */}
          <section className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-7 space-y-5">
              <span className="inline-block rounded-full border border-gold/30 bg-gold/10 px-4 py-1 text-xs font-semibold uppercase tracking-widest text-gold">
                Mulai {service.startingPrice}
              </span>
              <h1 className="font-display text-4xl sm:text-5xl font-bold text-ink leading-tight">
                {service.title}
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-ink-secondary">
                {service.fullDescription}
              </p>
              <div className="pt-2 flex flex-wrap gap-4">
                <Link
                  href={`/booking?layanan=${encodeURIComponent(service.title)}`}
                  className="inline-flex items-center justify-center rounded-full bg-gold px-7 py-3 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors"
                >
                  Booking Layanan Ini
                </Link>
                <Link
                  href="/portofolio"
                  className="inline-flex items-center justify-center rounded-full border border-white/20 px-7 py-3 text-sm font-semibold text-ink hover:bg-white/10 transition-colors"
                >
                  Lihat Hasil Karya
                </Link>
              </div>
            </div>

            <div className="lg:col-span-5 relative aspect-[4/3] rounded-2xl overflow-hidden border border-white/10 bg-surface">
              <Image
                src={service.coverImage}
                alt={service.coverAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </section>

          {/* Packages Grid */}
          <section className="space-y-8">
            <div className="space-y-2">
              <span className="text-xs font-semibold uppercase tracking-widest text-gold">
                Pilihan Paket
              </span>
              <h2 className="font-display text-3xl sm:text-4xl font-bold text-ink">
                Rincian Paket &amp; Harga
              </h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {(service.packages || []).map((pkg) => {
                const waText = encodeURIComponent(
                  `Halo Balkes Visual, saya tertarik dengan layanan ${service.title} (${pkg.name} - ${pkg.priceLabel}). Boleh konsultasi ketersediaan jadwal?`
                );
                const waUrl = `https://wa.me/${settings.whatsappNumber}?text=${waText}`;

                return (
                  <div
                    key={pkg.name}
                    className={`h-full flex flex-col justify-between rounded-2xl border p-6 sm:p-7 space-y-6 ${
                      pkg.isPopular
                        ? "border-gold/60 bg-gradient-to-b from-surface to-gold/5"
                        : "border-white/10 bg-surface"
                    }`}
                  >
                    <div className="space-y-4">
                      <div className="flex items-center justify-between gap-2">
                        <h3 className="text-xl font-bold text-ink">
                          {pkg.name}
                        </h3>
                        {pkg.isPopular && (
                          <span className="rounded-full bg-gold px-3 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-canvas">
                            Populer
                          </span>
                        )}
                      </div>

                      <div>
                        <p className="font-display text-3xl font-bold text-gold">
                          {pkg.priceLabel}
                        </p>
                        {pkg.duration && (
                          <p className="text-xs text-ink-muted mt-1">
                            Durasi: {pkg.duration}
                          </p>
                        )}
                      </div>

                      <ul className="space-y-2.5 pt-3 border-t border-white/10">
                        {(pkg.deliverables || []).map((item) => (
                          <li
                            key={item}
                            className="flex items-start gap-2.5 text-sm text-ink-secondary"
                          >
                            <Check
                              className="h-4 w-4 shrink-0 text-gold mt-0.5"
                              aria-hidden="true"
                            />
                            <span>{item}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <a
                      href={waUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className={`inline-flex w-full items-center justify-center gap-2 rounded-full px-5 py-3 text-sm font-semibold transition-colors ${
                        pkg.isPopular
                          ? "bg-gold text-canvas hover:bg-gold-hover"
                          : "border border-white/20 text-ink hover:border-gold hover:text-gold"
                      }`}
                    >
                      <MessageCircle className="h-4 w-4" aria-hidden="true" />
                      <span>Pilih Paket Ini</span>
                    </a>
                  </div>
                );
              })}
            </div>
          </section>
        </div>
      </main>

      <Footer settings={settings} />
    </>
  );
}
