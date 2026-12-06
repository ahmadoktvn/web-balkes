import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, MessageCircle } from "lucide-react";
import type { SiteSettings } from "@/lib/types";

interface FooterProps {
  settings: SiteSettings;
}

export function Footer({ settings }: FooterProps) {
  const currentYear = 2026;
  const waHref = `https://wa.me/${settings.whatsappNumber}?text=${encodeURIComponent(
    "Halo Balkes Visual, saya ingin konsultasi terkait layanan fotografi/videografi."
  )}`;

  return (
    <footer className="border-t border-white/10 bg-surface text-ink">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 md:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
          {/* Column 1: Brand */}
          <div className="space-y-4">
            <Link href="/" className="inline-block font-display text-3xl font-bold">
              {settings.brandName}
              <span className="text-gold">.</span>
            </Link>
            <p className="text-sm leading-relaxed text-ink-secondary line-clamp-3">
              {settings.description}
            </p>
            <div className="flex items-start gap-2 text-xs text-ink-muted">
              <MapPin className="h-4 w-4 shrink-0 text-gold mt-0.5" aria-hidden="true" />
              <span>{settings.serviceArea}</span>
            </div>
          </div>

          {/* Column 2: Quick Links */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink mb-4">
              Navigasi
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/" className="hover:text-gold transition-colors">
                  Beranda
                </Link>
              </li>
              <li>
                <Link href="/layanan" className="hover:text-gold transition-colors">
                  Layanan & Harga
                </Link>
              </li>
              <li>
                <Link href="/portofolio" className="hover:text-gold transition-colors">
                  Portofolio Karya
                </Link>
              </li>
              <li>
                <Link href="/yearbook" className="hover:text-gold transition-colors">
                  Balkes Yearbook
                </Link>
              </li>
              <li>
                <Link href="/tentang-kami" className="hover:text-gold transition-colors">
                  Tentang Kami
                </Link>
              </li>
              <li>
                <Link href="/booking" className="hover:text-gold transition-colors">
                  Booking Online
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 3: Popular Services */}
          <div>
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink mb-4">
              Layanan Populer
            </h2>
            <ul className="space-y-2.5 text-sm text-ink-secondary">
              <li>
                <Link href="/layanan/wedding" className="hover:text-gold transition-colors">
                  Wedding Photography & Cinema
                </Link>
              </li>
              <li>
                <Link href="/layanan/pre-wedding" className="hover:text-gold transition-colors">
                  Pre-Wedding Session
                </Link>
              </li>
              <li>
                <Link href="/layanan/event" className="hover:text-gold transition-colors">
                  Event & Corporate
                </Link>
              </li>
              <li>
                <Link href="/layanan/food-product" className="hover:text-gold transition-colors">
                  Food & Product Photography
                </Link>
              </li>
              <li>
                <a
                  href={settings.yearbookPortalUrl || "/yearbook"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 hover:text-gold transition-colors"
                >
                  Portal Balkes Yearbook
                  <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                </a>
              </li>
            </ul>
          </div>

          {/* Column 4: Contact & Socials */}
          <div className="space-y-4">
            <h2 className="text-sm font-semibold uppercase tracking-wider text-ink mb-4">
              Hubungi Kami
            </h2>
            <p className="text-sm text-ink-secondary">{settings.operatingHours}</p>
            {settings.email && (
              <a
                href={`mailto:${settings.email}`}
                aria-label={`Kirim email ke ${settings.email}`}
                className="inline-flex items-center gap-2 text-sm text-ink-secondary hover:text-gold transition-colors"
              >
                <Mail className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>{settings.email}</span>
              </a>
            )}

            <div className="flex items-center gap-3 pt-2">
              <a
                href={waHref}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hubungi Balkes Visual via WhatsApp"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-canvas text-ink-secondary hover:border-gold hover:text-gold transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
              </a>
              <a
                href={settings.instagramUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi Instagram resmi Balkes Visual"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-canvas text-ink-secondary hover:border-gold hover:text-gold transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="2"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href={settings.tiktokUrl}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Kunjungi TikTok resmi Balkes Visual"
                className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-canvas text-ink-secondary hover:border-gold hover:text-gold transition-colors"
              >
                <svg
                  viewBox="0 0 24 24"
                  fill="currentColor"
                  className="h-4 w-4"
                  aria-hidden="true"
                >
                  <path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-2.88 2.5 2.89 2.89 0 0 1-2.89-2.89 2.89 2.89 0 0 1 2.89-2.89c.28 0 .54.04.79.1V9.01a6.33 6.33 0 0 0-.79-.05 6.34 6.34 0 0 0-6.34 6.34 6.34 6.34 0 0 0 6.34 6.34 6.34 6.34 0 0 0 6.33-6.34V8.69a8.18 8.18 0 0 0 4.78 1.52V6.76a4.85 4.85 0 0 1-1.01-.07Z" />
                </svg>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ink-muted">
          <p>
            &copy; {currentYear} {settings.brandName}. All rights reserved.
          </p>
          <p>Fotografi, Videografi &amp; Dokumentasi Sinematik</p>
        </div>
      </div>
    </footer>
  );
}
