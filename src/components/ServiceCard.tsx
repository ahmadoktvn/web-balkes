import Image from "next/image";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { Service } from "@/lib/types";

interface ServiceCardProps {
  service: Service;
}

const categoryLabels: Record<Service["category"], string> = {
  foto: "Fotografi",
  video: "Videografi",
  yearbook: "Yearbook",
};

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <Link
      href={`/layanan/${service.slug}`}
      className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-surface aspect-[4/5] transition-all duration-300 hover:border-gold/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
    >
      <Image
        src={service.coverImage}
        alt={service.coverAlt}
        fill
        sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
        className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
      />

      {/* High-contrast gradient scrim */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/75 to-black/20"
      />

      {/* Camera Viewfinder Corner Brackets */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-4 opacity-0 transition-all duration-300 group-hover:opacity-100"
      >
        <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-gold/80 transition-transform duration-300 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
        <span className="absolute top-0 right-0 h-4 w-4 border-t-2 border-r-2 border-gold/80 transition-transform duration-300 translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
      </div>

      <div className="relative z-10 mt-auto p-6 space-y-3">
        <div className="flex items-center justify-between gap-2">
          <span className="inline-block rounded-full bg-gold/15 border border-gold/30 px-3 py-1 text-xs font-medium uppercase tracking-wider text-gold">
            {categoryLabels[service.category]}
          </span>
          <span className="text-xs font-medium text-ink-secondary">
            Mulai {service.startingPrice}
          </span>
        </div>

        <h3 className="font-display text-2xl font-bold text-ink group-hover:text-gold transition-colors">
          {service.title}
        </h3>

        <p className="text-sm leading-relaxed text-ink-secondary line-clamp-2">
          {service.shortDescription}
        </p>

        <div className="pt-1 inline-flex items-center gap-1.5 text-sm font-semibold text-gold">
          <span>Lihat Paket</span>
          <ArrowRight
            className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
            aria-hidden="true"
          />
        </div>
      </div>
    </Link>
  );
}
