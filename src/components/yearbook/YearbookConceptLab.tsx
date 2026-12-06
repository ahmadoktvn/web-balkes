"use client";

import { useState } from "react";
import {
  BookmarkPlus,
  MapPin,
  MessageCircle,
  Palette,
  RotateCcw,
  Shirt,
  Sparkles,
  Trash2,
} from "lucide-react";
import {
  COHORT_NAME_SUGGESTIONS,
  YEARBOOK_CONCEPTS,
  type YearbookConcept,
} from "@/lib/yearbook-data";
import { YearbookStage, type BoxStyle } from "./YearbookStage";

interface SavedOption {
  label: string;
  cohortName: string;
  conceptName: string;
  boxStyle: BoxStyle;
  paletteName: string;
}

interface ColorPalettePreset {
  name: string;
  coverBg: string;
  boxBg: string;
  accentHex: string;
  textHex: string;
}

const COLOR_PRESETS: ColorPalettePreset[] = [
  {
    name: "Obsidian Gold",
    coverBg: "#141418",
    boxBg: "#0B0B0D",
    accentHex: "#EAB308",
    textHex: "#F9FAFB",
  },
  {
    name: "Midnight Navy",
    coverBg: "#0F172A",
    boxBg: "#080D1A",
    accentHex: "#F59E0B",
    textHex: "#F8FAFC",
  },
  {
    name: "Emerald Forest",
    coverBg: "#0D241C",
    boxBg: "#07140F",
    accentHex: "#34D399",
    textHex: "#ECFDF5",
  },
  {
    name: "Crimson Noir",
    coverBg: "#1E0B0E",
    boxBg: "#100507",
    accentHex: "#EF4444",
    textHex: "#FEF2F2",
  },
  {
    name: "Royal Violet",
    coverBg: "#170C26",
    boxBg: "#0B0514",
    accentHex: "#A855F7",
    textHex: "#F5F3FF",
  },
];

export function YearbookConceptLab({
  whatsappNumber,
}: {
  whatsappNumber: string;
}) {
  const [cohortName, setCohortName] = useState("ANGKATAN 26");
  const [schoolName, setSchoolName] = useState("SMA / SMK Contoh");
  const [selectedConcept, setSelectedConcept] = useState<YearbookConcept>(
    YEARBOOK_CONCEPTS[0]
  );
  const [boxStyle, setBoxStyle] = useState<BoxStyle>("slipcase");
  const [customColors, setCustomColors] = useState<{
    coverBg: string;
    boxBg: string;
    accentHex: string;
    textHex: string;
    label: string;
  } | null>(null);
  const [savedOptions, setSavedOptions] = useState<SavedOption[]>([]);

  const effectiveConcept: YearbookConcept = customColors
    ? {
        ...selectedConcept,
        coverBg: customColors.coverBg,
        boxBg: customColors.boxBg,
        accentHex: customColors.accentHex,
        textHex: customColors.textHex,
      }
    : selectedConcept;

  const handleSelectConcept = (concept: YearbookConcept) => {
    setSelectedConcept(concept);
    setCustomColors(null);
  };

  const handleSaveOption = () => {
    if (savedOptions.length >= 3) return;
    const labels = ["Opsi A", "Opsi B", "Opsi C"];
    setSavedOptions((prev) => [
      ...prev,
      {
        label: labels[prev.length],
        cohortName: cohortName.trim() || "ANGKATAN 26",
        conceptName: selectedConcept.name,
        boxStyle,
        paletteName: customColors?.label || "Warna Bawaan Konsep",
      },
    ]);
  };

  const handleSendVotingToGroup = () => {
    const lines = [
      `*Voting Konsep Yearbook — ${schoolName.trim() || "Angkatan"}*`,
      "",
      ...savedOptions.map(
        (opt) =>
          `• *${opt.label}:* ${opt.cohortName} — Tema ${opt.conceptName} (${opt.boxStyle}, ${opt.paletteName})`
      ),
      "",
      "Balas chat ini dengan pilih Opsi A / B / C ya!",
    ];
    window.open(
      `https://wa.me/?text=${encodeURIComponent(lines.join("\n"))}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  const handleConsultConcept = () => {
    const paletteInfo = customColors ? `, palet ${customColors.label}` : "";
    const msg = `Halo Balkes Visual, saya tertarik merancang Yearbook untuk *${
      schoolName.trim() || "Sekolah Kami"
    }* dengan nama angkatan *${cohortName.trim() || "ANGKATAN 26"}*, konsep *${
      selectedConcept.name
    }*, format *${boxStyle}*${paletteInfo}.`;
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(msg)}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-10 items-start">
      {/* Left Controls */}
      <div className="lg:col-span-5 space-y-6 rounded-3xl border border-white/10 bg-surface p-6 sm:p-7">
        <div className="space-y-4">
          <div className="space-y-2">
            <label
              htmlFor="cohort-input"
              className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
            >
              1. Nama Angkatan
            </label>
            <input
              id="cohort-input"
              type="text"
              value={cohortName}
              onChange={(e) => setCohortName(e.target.value)}
              maxLength={22}
              placeholder="Contoh: ANGKATAN 26"
              className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
            <div className="flex flex-wrap gap-1.5 pt-1">
              {COHORT_NAME_SUGGESTIONS.map((name) => (
                <button
                  key={name}
                  type="button"
                  onClick={() => setCohortName(name)}
                  className={`rounded-full px-2.5 py-1 text-[11px] font-medium transition-colors ${
                    cohortName.toUpperCase() === name
                      ? "bg-gold text-canvas font-semibold"
                      : "border border-white/10 bg-canvas text-ink-secondary hover:border-gold/40 hover:text-ink"
                  }`}
                >
                  {name}
                </button>
              ))}
            </div>
          </div>

          <div className="space-y-2">
            <label
              htmlFor="school-input"
              className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary"
            >
              2. Nama Sekolah
            </label>
            <input
              id="school-input"
              type="text"
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              maxLength={40}
              placeholder="Contoh: SMA / SMK Contoh"
              className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-2.5 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>

        {/* Box Style */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            3. Format Packaging
          </span>
          <div className="grid grid-cols-3 gap-2">
            {(
              [
                { id: "slipcase", label: "Slipcase Box" },
                { id: "gatefold", label: "Gatefold Box" },
                { id: "book-only", label: "Book Only" },
              ] as const
            ).map((opt) => (
              <button
                key={opt.id}
                type="button"
                onClick={() => setBoxStyle(opt.id)}
                className={`rounded-xl border px-3 py-2 text-xs font-medium transition-colors ${
                  boxStyle === opt.id
                    ? "border-gold bg-gold/15 text-gold font-semibold"
                    : "border-white/10 bg-canvas text-ink-secondary hover:border-white/25 hover:text-ink"
                }`}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>

        {/* 4 Concepts */}
        <div className="space-y-2.5">
          <span className="block text-xs font-semibold uppercase tracking-wider text-ink-secondary">
            4. Konsep &amp; Desain Sampul
          </span>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
            {YEARBOOK_CONCEPTS.map((concept) => {
              const isSelected = selectedConcept.id === concept.id;
              return (
                <button
                  key={concept.id}
                  type="button"
                  onClick={() => handleSelectConcept(concept)}
                  className={`flex items-start gap-2.5 rounded-xl border p-3 text-left transition-all ${
                    isSelected
                      ? "border-gold bg-gold/10"
                      : "border-white/10 bg-canvas hover:border-white/25"
                  }`}
                >
                  <span
                    className="mt-0.5 h-4 w-4 shrink-0 rounded-full border border-white/20"
                    style={{ backgroundColor: concept.accentHex }}
                  />
                  <div>
                    <p className="text-xs font-semibold text-ink">
                      {concept.name}
                    </p>
                    <p className="text-[11px] text-ink-muted line-clamp-1">
                      {concept.tagline}
                    </p>
                  </div>
                </button>
              );
            })}
          </div>
        </div>

        {/* 5. Color Palette & Custom Color Pickers */}
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-ink-secondary">
              <Palette className="h-3.5 w-3.5 text-gold" aria-hidden="true" />
              <span>5. Palet Warna</span>
            </span>
            {customColors && (
              <button
                type="button"
                onClick={() => setCustomColors(null)}
                className="inline-flex items-center gap-1 text-[11px] text-ink-muted hover:text-gold transition-colors"
              >
                <RotateCcw className="h-3 w-3" aria-hidden="true" />
                <span>Reset</span>
              </button>
            )}
          </div>

          {/* Preset Swatches */}
          <div className="flex flex-wrap gap-2">
            {COLOR_PRESETS.map((preset) => {
              const isActive = customColors?.label === preset.name;
              return (
                <button
                  key={preset.name}
                  type="button"
                  onClick={() =>
                    setCustomColors({
                      coverBg: preset.coverBg,
                      boxBg: preset.boxBg,
                      accentHex: preset.accentHex,
                      textHex: preset.textHex,
                      label: preset.name,
                    })
                  }
                  className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] transition-colors ${
                    isActive
                      ? "border-gold bg-gold/15 text-gold font-semibold"
                      : "border-white/10 bg-canvas text-ink-secondary hover:border-white/30"
                  }`}
                >
                  <span
                    className="h-2.5 w-2.5 rounded-full border border-white/25"
                    style={{ backgroundColor: preset.coverBg }}
                  />
                  <span
                    className="h-2.5 w-2.5 rounded-full"
                    style={{ backgroundColor: preset.accentHex }}
                  />
                  <span>{preset.name}</span>
                </button>
              );
            })}
          </div>

          {/* Custom Color Pickers */}
          <div className="grid grid-cols-3 gap-2 pt-1">
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-canvas px-2.5 py-1.5 text-[11px] text-ink-secondary cursor-pointer hover:border-white/25">
              <span>Buku</span>
              <input
                type="color"
                value={effectiveConcept.coverBg}
                onChange={(e) =>
                  setCustomColors({
                    coverBg: e.target.value,
                    boxBg: effectiveConcept.boxBg,
                    accentHex: effectiveConcept.accentHex,
                    textHex: effectiveConcept.textHex,
                    label: "Custom",
                  })
                }
                aria-label="Pilih warna sampul buku"
                className="h-5 w-6 bg-transparent border-0 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-canvas px-2.5 py-1.5 text-[11px] text-ink-secondary cursor-pointer hover:border-white/25">
              <span>Box</span>
              <input
                type="color"
                value={effectiveConcept.boxBg}
                onChange={(e) =>
                  setCustomColors({
                    coverBg: effectiveConcept.coverBg,
                    boxBg: e.target.value,
                    accentHex: effectiveConcept.accentHex,
                    textHex: effectiveConcept.textHex,
                    label: "Custom",
                  })
                }
                aria-label="Pilih warna box"
                className="h-5 w-6 bg-transparent border-0 cursor-pointer"
              />
            </label>
            <label className="flex items-center justify-between rounded-xl border border-white/10 bg-canvas px-2.5 py-1.5 text-[11px] text-ink-secondary cursor-pointer hover:border-white/25">
              <span>Aksen</span>
              <input
                type="color"
                value={effectiveConcept.accentHex}
                onChange={(e) =>
                  setCustomColors({
                    coverBg: effectiveConcept.coverBg,
                    boxBg: effectiveConcept.boxBg,
                    accentHex: e.target.value,
                    textHex: effectiveConcept.textHex,
                    label: "Custom",
                  })
                }
                aria-label="Pilih warna aksen"
                className="h-5 w-6 bg-transparent border-0 cursor-pointer"
              />
            </label>
          </div>
        </div>

        {/* Live Concept Recommendations */}
        <div className="rounded-2xl border border-white/10 bg-canvas p-4 space-y-2.5 text-xs">
          <p className="flex items-center gap-1.5 font-semibold text-gold">
            <Sparkles className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Rekomendasi Sesi Pemotretan</span>
          </p>
          <p className="flex items-start gap-2 text-ink-secondary">
            <Shirt className="h-3.5 w-3.5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-ink">Outfit:</strong>{" "}
              {selectedConcept.outfitRecommendation}
            </span>
          </p>
          <p className="flex items-start gap-2 text-ink-secondary">
            <MapPin className="h-3.5 w-3.5 text-ink-muted shrink-0 mt-0.5" aria-hidden="true" />
            <span>
              <strong className="text-ink">Lokasi:</strong>{" "}
              {selectedConcept.locationRecommendation}
            </span>
          </p>
        </div>

        {/* Voting & Consultation Actions */}
        <div className="space-y-3 pt-1">
          <div className="flex flex-wrap gap-2">
            <button
              type="button"
              onClick={handleSaveOption}
              disabled={savedOptions.length >= 3}
              className="inline-flex items-center gap-1.5 rounded-full border border-white/20 px-4 py-2 text-xs font-medium text-ink hover:border-gold hover:text-gold disabled:opacity-40 transition-colors"
            >
              <BookmarkPlus className="h-3.5 w-3.5" aria-hidden="true" />
              <span>
                {savedOptions.length >= 3
                  ? "Maksimal 3 Opsi"
                  : `Simpan Opsi (${savedOptions.length}/3)`}
              </span>
            </button>

            <button
              type="button"
              onClick={handleConsultConcept}
              className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full bg-gold px-5 py-2 text-xs font-semibold text-canvas hover:bg-gold-hover transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Konsultasi Konsep Ini</span>
            </button>
          </div>

          {savedOptions.length > 0 && (
            <div className="rounded-xl border border-gold/25 bg-gold/5 p-3.5 space-y-2.5">
              <div className="flex items-center justify-between text-xs">
                <span className="font-semibold text-gold">
                  Daftar Opsi Voting Panitia
                </span>
                <button
                  type="button"
                  onClick={() => setSavedOptions([])}
                  aria-label="Hapus daftar opsi"
                  className="text-ink-muted hover:text-ink"
                >
                  <Trash2 className="h-3.5 w-3.5" aria-hidden="true" />
                </button>
              </div>
              <ul className="space-y-1 text-xs text-ink-secondary">
                {savedOptions.map((opt) => (
                  <li key={opt.label}>
                    <strong className="text-ink">{opt.label}:</strong>{" "}
                    {opt.cohortName} — {opt.conceptName} ({opt.paletteName})
                  </li>
                ))}
              </ul>
              <button
                type="button"
                onClick={handleSendVotingToGroup}
                className="w-full rounded-full border border-gold/40 bg-canvas py-2 text-xs font-semibold text-gold hover:bg-gold hover:text-canvas transition-colors"
              >
                Kirim Voting ke Grup WA Panitia
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Right Sticky Live Preview */}
      <div className="lg:col-span-7 lg:sticky lg:top-24">
        <YearbookStage
          cohortName={cohortName}
          schoolName={schoolName}
          concept={effectiveConcept}
          boxStyle={boxStyle}
        />
      </div>
    </div>
  );
}
