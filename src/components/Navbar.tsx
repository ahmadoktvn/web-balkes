"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Camera, Menu, X } from "lucide-react";

interface NavbarProps {
  brandName: string;
  logoUrl?: string;
  yearbookPortalUrl?: string;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/layanan", label: "Layanan" },
  { href: "/portofolio", label: "Portofolio" },
  { href: "/yearbook", label: "Yearbook" },
  { href: "/tentang-kami", label: "Tentang Kami" },
];

export function Navbar({ brandName, logoUrl }: NavbarProps) {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 inset-x-0 z-50 transition-colors duration-200 ${
        scrolled || isOpen
          ? "bg-canvas/95 backdrop-blur-md shadow-[0_8px_30px_rgba(0,0,0,0.65)]"
          : "bg-gradient-to-b from-black/80 to-transparent"
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex h-18 items-center justify-between gap-4">
          {/* Brand Logo */}
          <Link
            href="/"
            className="flex items-center gap-2.5 text-ink hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded-lg px-1"
          >
            <span className="flex h-9 w-9 items-center justify-center rounded-xl bg-gold/15 text-gold border border-gold/30 overflow-hidden">
              {logoUrl ? (
                <Image
                  src={logoUrl}
                  alt={`Logo ${brandName}`}
                  width={36}
                  height={36}
                  className="h-full w-full object-contain"
                />
              ) : (
                <Camera className="h-5 w-5" aria-hidden="true" />
              )}
            </span>
            <span className="font-display text-2xl font-bold tracking-wide">
              {brandName}
              <span className="text-gold">.</span>
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav
            aria-label="Navigasi utama"
            className="hidden md:flex items-center gap-7"
          >
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`relative text-sm font-medium transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold rounded px-1 py-1 group ${
                    isActive
                      ? "text-gold"
                      : "text-ink-secondary hover:text-ink"
                  }`}
                >
                  {link.label}
                  <span
                    aria-hidden="true"
                    className={`absolute left-1 right-1 -bottom-0.5 h-[1.5px] bg-gold transition-transform duration-300 origin-left ${
                      isActive
                        ? "scale-x-100"
                        : "scale-x-0 group-hover:scale-x-100"
                    }`}
                  />
                </Link>
              );
            })}
          </nav>

          {/* Desktop CTA */}
          <div className="hidden md:flex items-center">
            <Link
              href="/booking"
              className="inline-flex items-center justify-center rounded-full bg-gold px-5 py-2.5 text-sm font-semibold text-canvas hover:bg-gold-hover active:scale-[0.98] transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold focus-visible:ring-offset-2 focus-visible:ring-offset-canvas"
            >
              Booking Sekarang
            </Link>
          </div>

          {/* Mobile Menu Toggle */}
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            aria-label={isOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            className="md:hidden inline-flex items-center justify-center rounded-xl border border-white/15 bg-surface p-2.5 text-ink hover:border-gold/50 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
          >
            {isOpen ? (
              <X className="h-5 w-5" aria-hidden="true" />
            ) : (
              <Menu className="h-5 w-5" aria-hidden="true" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile Drawer (Solid Background) */}
      {isOpen && (
        <div className="md:hidden bg-canvas border-t border-white/10 px-4 pt-4 pb-6 space-y-2">
          <nav aria-label="Navigasi mobile" className="flex flex-col space-y-1">
            {navLinks.map((link) => {
              const isActive =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  onClick={() => setIsOpen(false)}
                  className={`rounded-xl px-4 py-3 text-base font-medium transition-colors ${
                    isActive
                      ? "bg-gold/15 text-gold"
                      : "text-ink-secondary hover:bg-surface hover:text-ink"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <div className="pt-3 border-t border-white/10">
            <Link
              href="/booking"
              onClick={() => setIsOpen(false)}
              className="flex w-full items-center justify-center rounded-full bg-gold px-5 py-3 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors"
            >
              Booking & Konsultasi Gratis
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
