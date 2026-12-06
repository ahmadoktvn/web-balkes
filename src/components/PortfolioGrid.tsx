"use client";

import { useState, useEffect, useCallback, useRef } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  MapPin,
  Maximize2,
  Minimize2,
  Play,
  RotateCcw,
  X,
  ZoomIn,
  ZoomOut,
} from "lucide-react";
import type { PortfolioCategory, PortfolioItem } from "@/lib/types";

function resolveVideoEmbed(rawUrl: string): {
  kind: "video" | "iframe";
  src: string;
} {
  const clean = rawUrl.trim();
  if (/\.(mp4|webm|ogg)(\?.*)?$/i.test(clean)) {
    return { kind: "video", src: clean };
  }

  try {
    const parsed = new URL(clean);
    const host = parsed.hostname.replace(/^www\./, "").toLowerCase();

    if (host === "youtu.be") {
      const id = parsed.pathname.split("/").filter(Boolean)[0];
      if (id) return { kind: "iframe", src: `https://www.youtube.com/embed/${id}` };
    }

    if (host === "youtube.com" || host === "m.youtube.com") {
      if (parsed.pathname.startsWith("/embed/")) {
        return { kind: "iframe", src: clean };
      }
      if (parsed.pathname.startsWith("/shorts/")) {
        const id = parsed.pathname.split("/")[2];
        if (id) return { kind: "iframe", src: `https://www.youtube.com/embed/${id}` };
      }
      const v = parsed.searchParams.get("v");
      if (v) return { kind: "iframe", src: `https://www.youtube.com/embed/${v}` };
    }

    if (host === "instagram.com") {
      const parts = parsed.pathname.split("/").filter(Boolean);
      if (parts.length >= 2 && ["reel", "reels", "p", "tv"].includes(parts[0])) {
        const kindPath = parts[0] === "reels" ? "reel" : parts[0];
        return {
          kind: "iframe",
          src: `https://www.instagram.com/${kindPath}/${parts[1]}/embed/`,
        };
      }
    }

    if (host === "tiktok.com" || host.endsWith(".tiktok.com")) {
      const match = parsed.pathname.match(/\/video\/(\d+)/);
      if (match?.[1]) {
        return { kind: "iframe", src: `https://www.tiktok.com/embed/v2/${match[1]}` };
      }
    }
  } catch {
    return { kind: "iframe", src: clean };
  }

  return { kind: "iframe", src: clean };
}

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

const MIN_ZOOM = 1;
const MAX_ZOOM = 3;

export function PortfolioGrid({
  items,
  showFilter = false,
  bento = false,
}: PortfolioGridProps) {
  const [activeCategory, setActiveCategory] = useState<"Semua" | PortfolioCategory>("Semua");
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [zoom, setZoom] = useState(1);
  const [pan, setPan] = useState({ x: 0, y: 0 });
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [isDragging, setIsDragging] = useState(false);

  const dragStartRef = useRef({ x: 0, y: 0, panX: 0, panY: 0 });
  const didDragRef = useRef(false);

  const filteredItems =
    activeCategory === "Semua"
      ? items
      : items.filter((item) => item.category === activeCategory);

  const selectedItem =
    selectedIndex !== null ? filteredItems[selectedIndex] ?? null : null;

  const resetView = useCallback(() => {
    setZoom(1);
    setPan({ x: 0, y: 0 });
    setIsDragging(false);
  }, []);

  const closeModal = useCallback(() => {
    setSelectedIndex(null);
    setIsFullscreen(false);
    resetView();
  }, [resetView]);

  const openModal = useCallback(
    (idx: number) => {
      setSelectedIndex(idx);
      resetView();
    },
    [resetView]
  );

  const handleNext = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex((selectedIndex + 1) % filteredItems.length);
    resetView();
  }, [selectedIndex, filteredItems.length, resetView]);

  const handlePrev = useCallback(() => {
    if (selectedIndex === null || filteredItems.length === 0) return;
    setSelectedIndex(
      (selectedIndex - 1 + filteredItems.length) % filteredItems.length
    );
    resetView();
  }, [selectedIndex, filteredItems.length, resetView]);

  const adjustZoom = useCallback((delta: number) => {
    setZoom((prev) => {
      const next = Math.min(MAX_ZOOM, Math.max(MIN_ZOOM, Number((prev + delta).toFixed(2))));
      if (next <= 1) setPan({ x: 0, y: 0 });
      return next;
    });
  }, []);

  useEffect(() => {
    if (selectedIndex === null) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeModal();
      if (e.key === "ArrowRight") handleNext();
      if (e.key === "ArrowLeft") handlePrev();
      if (e.key === "+" || e.key === "=") adjustZoom(0.5);
      if (e.key === "-") adjustZoom(-0.5);
      if (e.key === "0") resetView();
    };
    window.addEventListener("keydown", onKeyDown);

    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener("keydown", onKeyDown);
    };
  }, [selectedIndex, closeModal, handleNext, handlePrev, adjustZoom, resetView]);

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    if (zoom <= 1) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    setIsDragging(true);
    didDragRef.current = false;
    dragStartRef.current = {
      x: e.clientX,
      y: e.clientY,
      panX: pan.x,
      panY: pan.y,
    };
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!isDragging || zoom <= 1) return;
    const dx = e.clientX - dragStartRef.current.x;
    const dy = e.clientY - dragStartRef.current.y;
    if (Math.hypot(dx, dy) > 4) didDragRef.current = true;
    const limit = (zoom - 1) * 260;
    setPan({
      x: Math.max(-limit, Math.min(limit, dragStartRef.current.panX + dx)),
      y: Math.max(-limit, Math.min(limit, dragStartRef.current.panY + dy)),
    });
  };

  const handlePointerUp = () => {
    setIsDragging(false);
  };

  const handlePhotoClick = () => {
    if (didDragRef.current) {
      didDragRef.current = false;
      return;
    }
    if (zoom > 1) {
      resetView();
    } else {
      setZoom(2);
    }
  };

  const handleWheel = (e: React.WheelEvent<HTMLDivElement>) => {
    if (!selectedItem || selectedItem.mediaType === "video") return;
    e.preventDefault();
    adjustZoom(e.deltaY < 0 ? 0.25 : -0.25);
  };

  const isPhoto = selectedItem?.mediaType !== "video" || !selectedItem?.videoUrl;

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
                  closeModal();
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
                onClick={() => openModal(idx)}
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

      {/* Lightbox Modal (Portaled to document.body to escape Reveal transform stacking context) */}
      {selectedItem &&
        typeof document !== "undefined" &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={selectedItem.title}
            className={`fixed inset-0 z-[100] flex items-center justify-center bg-black/92 backdrop-blur-sm ${
              isFullscreen ? "p-0" : "p-2 sm:p-5"
            }`}
            onClick={closeModal}
          >
            <div
              className={`animate-modal-in relative flex flex-col bg-surface overflow-hidden shadow-2xl ${
                isFullscreen
                  ? "w-screen h-dvh max-w-none rounded-none border-0"
                  : "max-w-6xl w-full max-h-[94dvh] rounded-2xl border border-white/15"
              }`}
              onClick={(e) => e.stopPropagation()}
            >
              {/* Modal Top Header Bar */}
              <div className="flex items-center justify-between gap-3 px-4 sm:px-5 py-3 border-b border-white/10 bg-canvas/85 shrink-0">
                <span className="text-xs font-semibold uppercase tracking-wider text-gold truncate">
                  {selectedItem.category}
                  {selectedItem.location ? ` • ${selectedItem.location}` : ""}
                </span>

                <div className="flex items-center gap-1.5 sm:gap-2 shrink-0">
                  {isPhoto && (
                    <>
                      <button
                        type="button"
                        onClick={() => adjustZoom(-0.5)}
                        disabled={zoom <= MIN_ZOOM}
                        aria-label="Perkecil foto"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-ink hover:border-gold hover:text-gold disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <ZoomOut className="h-4 w-4" aria-hidden="true" />
                      </button>
                      <span className="min-w-[44px] text-center font-mono text-xs text-ink-secondary">
                        {Math.round(zoom * 100)}%
                      </span>
                      <button
                        type="button"
                        onClick={() => adjustZoom(0.5)}
                        disabled={zoom >= MAX_ZOOM}
                        aria-label="Perbesar foto"
                        className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-ink hover:border-gold hover:text-gold disabled:opacity-35 disabled:pointer-events-none transition-colors"
                      >
                        <ZoomIn className="h-4 w-4" aria-hidden="true" />
                      </button>
                      {zoom > 1 && (
                        <button
                          type="button"
                          onClick={resetView}
                          aria-label="Reset zoom"
                          className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-ink hover:border-gold hover:text-gold transition-colors"
                        >
                          <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                        </button>
                      )}
                    </>
                  )}

                  <button
                    type="button"
                    onClick={() => setIsFullscreen((prev) => !prev)}
                    aria-label={
                      isFullscreen ? "Keluar dari layar penuh" : "Tampilan layar penuh"
                    }
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-ink hover:border-gold hover:text-gold transition-colors"
                  >
                    {isFullscreen ? (
                      <Minimize2 className="h-4 w-4" aria-hidden="true" />
                    ) : (
                      <Maximize2 className="h-4 w-4" aria-hidden="true" />
                    )}
                  </button>

                  <button
                    type="button"
                    onClick={closeModal}
                    aria-label="Tutup preview"
                    className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-surface text-ink hover:border-gold hover:text-gold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
                  >
                    <X className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </div>

              {/* Media Viewport */}
              <div
                onWheel={handleWheel}
                onPointerDown={isPhoto ? handlePointerDown : undefined}
                onPointerMove={isPhoto ? handlePointerMove : undefined}
                onPointerUp={isPhoto ? handlePointerUp : undefined}
                onPointerCancel={isPhoto ? handlePointerUp : undefined}
                onClick={isPhoto ? handlePhotoClick : undefined}
                className={`relative w-full bg-canvas overflow-hidden select-none ${
                  isFullscreen ? "flex-1 min-h-0" : "h-[60vh] sm:h-[72vh]"
                } ${
                  isPhoto
                    ? zoom > 1
                      ? isDragging
                        ? "cursor-grabbing touch-none"
                        : "cursor-grab touch-none"
                      : "cursor-zoom-in"
                    : ""
                }`}
              >
                {selectedItem.mediaType === "video" && selectedItem.videoUrl ? (
                  (() => {
                    const media = resolveVideoEmbed(selectedItem.videoUrl);
                    return media.kind === "video" ? (
                      <video
                        src={media.src}
                        poster={selectedItem.imageUrl}
                        controls
                        playsInline
                        preload="metadata"
                        className="h-full w-full object-contain"
                      />
                    ) : (
                      <iframe
                        src={media.src}
                        title={selectedItem.title}
                        className="h-full w-full border-0"
                        allow="autoplay; encrypted-media; picture-in-picture"
                        allowFullScreen
                      />
                    );
                  })()
                ) : (
                  <div
                    className={`relative h-full w-full ${
                      isDragging ? "" : "transition-transform duration-200 ease-out"
                    }`}
                    style={{
                      transform: `translate3d(${pan.x}px, ${pan.y}px, 0) scale(${zoom})`,
                    }}
                  >
                    <Image
                      src={selectedItem.imageUrl}
                      alt={selectedItem.imageAlt}
                      fill
                      draggable={false}
                      sizes="100vw"
                      className="object-contain"
                    />
                  </div>
                )}
              </div>

              {/* Footer Info & Prev/Next */}
              <div className="px-5 py-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 border-t border-white/10 shrink-0">
                <div className="space-y-1 min-w-0">
                  <div className="flex items-center gap-3">
                    <h3 className="font-display text-xl sm:text-2xl font-bold text-ink truncate">
                      {selectedItem.title}
                    </h3>
                    {isPhoto && (
                      <span className="hidden md:inline-block text-[11px] text-ink-muted">
                        Klik foto / scroll mouse untuk zoom
                      </span>
                    )}
                  </div>
                  <p className="text-sm text-ink-secondary line-clamp-2">
                    {selectedItem.description}
                  </p>
                  {selectedItem.mediaType === "video" && selectedItem.videoUrl && (
                    <a
                      href={selectedItem.videoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 pt-1 text-xs font-medium text-gold hover:underline"
                    >
                      <span>Buka di platform asli</span>
                      <ExternalLink className="h-3 w-3" aria-hidden="true" />
                    </a>
                  )}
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
          </div>,
          document.body
        )}
    </div>
  );
}
