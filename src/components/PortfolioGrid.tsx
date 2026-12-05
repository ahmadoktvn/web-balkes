"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import { ChevronLeft, ChevronRight, MapPin, Play, X } from "lucide-react";
import type { PortfolioCategory, PortfolioItem } from "@/lib/types";

interface PortfolioGridProps {
  items: PortfolioItem[];
  showFilter?: boolean;
  bento?: boolean;
}

const CATEGORIES: Array<"Semua" | PortfolioCategory> = [
  "Semua",
  "Wedding",
  "Pre-Wedding",
  "Event",
  "Food & Product",
  "Beauty",
  "Family",
  "Yearbook",
];

export function PortfolioGrid({
  items,
  showFilter = false,
  bento = false,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<"Semua" | PortfolioCategory>("Semua");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);

  const filteredItems =
    activeCategory === "Semua"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const handleNext = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
  }, [selectedIndex, filteredItems.length]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
    );
  }, [selectedIndex, filteredItems.length]);

  useEffect(() => {
    if (selectedIndex === null) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedIndex(null);
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [selectedIndex, handleNext, handlePrev]);

  return (
    <div className="space-y-8">
      {showFilter && (
        <div
          role="tablist"
          aria-label="Filter kategori portofolio"
          className="flex flex-wrap gap-2.5"
        >
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => {
                  setActiveCategory(category);
                  setSelectedIndex(null);
                }}
                className={`rounded-full px-4 py-2 text-xs sm:text-sm font-medium transition-all focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isActive
                    ? "bg-gold text-canvas font-semibold"
                    : "border border-white/15 bg-surface text-ink-secondary hover:border-gold/40 hover:text-ink"
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>
      )}

      {filteredItems.length === 0 ? (
        <div className="rounded-2xl border border-white/10 bg-surface p-12 text-center text-ink-secondary">
          Belum ada karya untuk kategori ini.
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {filteredItems.map((item, idx) => {
            const isHeroBento = bento && idx === 0;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setSelectedIndex(idx)}
                className={`group relative flex flex-col text-left overflow-hidden rounded-2xl border border-white/10 bg-surface transition-all duration-300 hover:border-gold/40 active:scale-[0.99] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold ${
                  isHeroBento
                    ? "sm:col-span-2 lg:row-span-2 aspect-[16/10] lg:aspect-auto lg:min-h-[420px]"
                    : "aspect-[4/3]"
                }`}
              >
                <Image
                  src={item.imageUrl}
                  alt={item.imageAlt}
                  fill
                  sizes={
                    isHeroBento
                      ? "(max-width: 1024px) 100vw, 66vw"
                      : "(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                  }
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-canvas via-canvas/45 to-transparent opacity-90"
                />

                {/* Viewfinder Focus Corners */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-4 opacity-0 transition-all duration-300 group-hover:opacity-100"
                >
                  <span className="absolute top-0 left-0 h-4 w-4 border-t-2 border-l-2 border-gold/80 transition-transform duration-300 -translate-x-1 -translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                  <span className="absolute bottom-0 right-0 h-4 w-4 border-b-2 border-r-2 border-gold/80 transition-transform duration-300 translate-x-1 translate-y-1 group-hover:translate-x-0 group-hover:translate-y-0" />
                </div>

                {item.mediaType === "video" && (
                  <span className="absolute top-4 right-4 flex h-10 w-10 items-center justify-center rounded-full bg-gold text-canvas shadow-lg transition-transform duration-300 group-hover:scale-110">
                    <Play className="h-4 w-4 fill-current ml-0.5" aria-hidden="true" />
                  </span>
                )}

                <div className="relative z-10 mt-auto p-5 sm:p-6 space-y-1.5 transition-transform duration-300 group-hover:-translate-y-0.5">
                  <span className="inline-block rounded-full bg-gold/15 border border-gold/30 px-2.5 py-0.5 text-[11px] font-medium uppercase tracking-wider text-gold">
                    {item.category}
                  </span>
                  <h3
                    className={`font-display font-bold text-ink group-hover:text-gold transition-colors ${
                      isHeroBento ? "text-2xl sm:text-3xl" : "text-xl"
                    }`}
                  >
                    {item.title}
                  </h3>
                  {item.location && (
                    <p className="flex items-center gap-1 text-xs text-ink-secondary">
                      <MapPin className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
                      <span>{item.location}</span>
                    </p>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      )}

      {/* Lightbox Modal */}
      {selectedItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={selectedItem.title}
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={() => setSelectedIndex(null)}
        >
          <div
            className="animate-modal-in relative max-w-4xl w-full rounded-2xl border border-white/15 bg-surface overflow-hidden shadow-2xl"
            onClick={(e) => e.stopPropagation()}
          >
            <button
              type="button"
              onClick={() => setSelectedIndex(null)}
              aria-label="Tutup preview"
              className="absolute top-4 right-4 z-20 flex h-10 w-10 items-center justify-center rounded-full bg-canvas/85 text-ink hover:text-gold border border-white/15 transition-colors"
            >
              <X className="h-5 w-5" aria-hidden="true" />
            </button>

            <div className="relative aspect-[16/10] w-full bg-canvas">
              {selectedItem.mediaType === "video" && selectedItem.videoUrl ? (
                <iframe
                  src={selectedItem.videoUrl}
                  title={selectedItem.title}
                  className="h-full w-full"
                  allowFullScreen
                />
              ) : (
                <Image
                  src={selectedItem.imageUrl}
                  alt={selectedItem.imageAlt}
                  fill
                  sizes="(max-width: 1024px) 100vw, 896px"
                  className="object-contain"
                />
              )}
            </div>

            <div className="p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10">
              <div className="space-y-1">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold">
                  {selectedItem.category}
                  {selectedItem.location ? ` • ${selectedItem.location}` : ""}
                </span>
                <h3 className="font-display text-2xl font-bold text-ink">
                  {selectedItem.title}
                </h3>
                <p className="text-sm text-ink-secondary">
                  {selectedItem.description}
                </p>
              </div>

              {filteredItems.length > 1 && (
                <div className="flex items-center gap-2 shrink-0">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Karya sebelumnya"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-canvas text-ink hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronLeft className="h-5 w-5" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Karya berikutnya"
                    className="flex h-10 w-10 items-center justify-center rounded-full border border-white/15 bg-canvas text-ink hover:border-gold hover:text-gold transition-colors"
                  >
                    <ChevronRight className="h-5 w-5" aria-hidden="true" />
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
