"use client";

import { useState } from "react";
import {
  BookOpen,
  Box,
  CheckCircle2,
  ChevronLeft,
  ChevronRight,
  MonitorSmartphone,
  RotateCw,
  Users,
} from "lucide-react";
import type { YearbookConcept } from "@/lib/yearbook-data";

export type StageMode = "3d" | "flipbook" | "portal";
export type BoxStyle = "gatefold" | "slipcase" | "book-only";

interface YearbookStageProps {
  cohortName: string;
  schoolName: string;
  yearLabel?: string;
  concept: YearbookConcept;
  boxStyle?: BoxStyle;
}

interface FlipSheet {
  frontBadge: string;
  frontTitle: string;
  frontSubtitle: string;
  frontBody: string;
  photoLabel: string;
  backBadge: string;
  backTitle: string;
  backQuote: string;
  backMeta: string;
}

function getThemeFlipConfig(
  concept: YearbookConcept,
  cohort: string,
  school: string,
  yearLabel: string
): {
  paperBg: string;
  paperAltBg: string;
  inkColor: string;
  mutedInk: string;
  borderColor: string;
  photoBg: string;
  sheets: FlipSheet[];
} {
  if (concept.id === "retro-gaming") {
    return {
      paperBg: "#130B20",
      paperAltBg: "#1A102B",
      inkColor: "#F5F3FF",
      mutedInk: "#C4B5FD",
      borderColor: "rgba(168,85,247,0.45)",
      photoBg: "#23153A",
      sheets: [
        {
          frontBadge: "STAGE 00 • COVER",
          frontTitle: cohort,
          frontSubtitle: `${school} • ${yearLabel}`,
          frontBody: "Klik 'Buka Buku' untuk masuk ke level kenangan angkatan.",
          photoLabel: "INSERT COIN",
          backBadge: "STAGE 01 • PROLOG",
          backTitle: "Player Select: Angkatan",
          backQuote:
            "\"Tiga tahun menyelesaikan misi bersama, dari level awal hingga menuju panggung kelulusan.\"",
          backMeta: "1UP • Retro Arcade",
        },
        {
          frontBadge: "STAGE 02 • ROSTER KELAS",
          frontTitle: "Party XII — Squad Utama",
          frontSubtitle: "28 Players • Guild Sekolah",
          frontBody:
            "Potret squad tiap kelas bergaya arcade neon ungu lengkap dengan statistik dan kutipan pemain.",
          photoLabel: "[ PIXEL SQUAD PHOTO ]",
          backBadge: "STAGE 03 • BONUS LEVEL",
          backTitle: "Momen di Ruang Game",
          backQuote:
            "\"Dari begadang ngerjain proyek bareng sampai merayakan kemenangan turnamen sekolah.\"",
          backMeta: "HI-SCORE MEMORIES",
        },
        {
          frontBadge: "FINAL STAGE • CREDITS",
          frontTitle: "Guru & Ekstrakurikuler",
          frontSubtitle: "Special Thanks & Mentor",
          frontBody:
            "Daftar pahlawan di balik layar yang membimbing angkatan hingga garis akhir.",
          photoLabel: "[ ARCADE CREDITS ]",
          backBadge: "GAME CLEAR",
          backTitle: "Continue Next Chapter",
          backQuote:
            "\"Seluruh arsip foto & video tetap tersimpan aman di Portal Balkes Yearbook.\"",
          backMeta: "Balkes Arcade Press",
        },
      ],
    };
  }

  if (concept.id === "jumanji") {
    return {
      paperBg: "#F2E9D5",
      paperAltBg: "#E8DCC2",
      inkColor: "#261810",
      mutedInk: "#6D4C3D",
      borderColor: "#B08D57",
      photoBg: "#DFD1B4",
      sheets: [
        {
          frontBadge: "PETA 00 • SAMPUL",
          frontTitle: cohort,
          frontSubtitle: `${school} • ${yearLabel}`,
          frontBody: "Klik 'Buka Buku' untuk membuka papan jurnal petualangan.",
          photoLabel: "RELIC MAP",
          backBadge: "BAB I • AWAL EKSPEDISI",
          backTitle: "Catatan Penjelajah",
          backQuote:
            "\"Setiap langkah di koridor sekolah adalah jejak petualangan yang tak akan terulang.\"",
          backMeta: "Jumanji Expedition",
        },
        {
          frontBadge: "BAB II • PASUKAN RIMBA",
          frontTitle: "XII — Regu Penjelajah",
          frontSubtitle: "28 Penjelajah • Pemandu Kelas",
          frontBody:
            "Potret editorial bernuansa alam dan safari, lengkap dengan catatan perjalanan tiap siswa.",
          photoLabel: "[ FOTO EKSPEDISI KELAS ]",
          backBadge: "BAB III • JEJAK ALAM",
          backTitle: "Menembus Tantangan",
          backQuote:
            "\"Ujian, pentas seni, dan persahabatan yang ditempa bersama selama tiga tahun.\"",
          backMeta: "Emerald Archive",
        },
        {
          frontBadge: "BAB IV • AKHIR PERJALANAN",
          frontTitle: "Pemandu & Ekstrakurikuler",
          frontSubtitle: "Guru & Komunitas Sekolah",
          frontBody:
            "Dokumentasi hangat bersama para pembimbing sebelum membuka gerbang masa depan.",
          photoLabel: "[ DOKUMENTASI REGU ]",
          backBadge: "MISI SELESAI",
          backTitle: "Petualangan Baru Menanti",
          backQuote:
            "\"Semua catatan ekspedisi ini juga tersimpan di Portal Balkes Yearbook.\"",
          backMeta: "Balkes Expedition Press",
        },
      ],
    };
  }

  if (concept.id === "retro-90s") {
    return {
      paperBg: "#F7F1E3",
      paperAltBg: "#EDE3CE",
      inkColor: "#241914",
      mutedInk: "#785A46",
      borderColor: "#B45309",
      photoBg: "#E3D6BE",
      sheets: [
        {
          frontBadge: "CH-90 • SAMPUL",
          frontTitle: cohort,
          frontSubtitle: `${school} • ${yearLabel}`,
          frontBody: "Klik 'Buka Buku' untuk memutar rekaman siaran angkatan.",
          photoLabel: "VHS PLAY",
          backBadge: "EPISODE 01 • OPENING",
          backTitle: "Siaran Perdana Angkatan",
          backQuote:
            "\"Rekaman terbaik tiga tahun masa sekolah yang selalu layak diputar ulang.\"",
          backMeta: "VHS Stereo • CH-90",
        },
        {
          frontBadge: "EPISODE 02 • PROFIL KELAS",
          frontTitle: "XII — Cast Utama",
          frontSubtitle: "28 Siswa • Sutradara: Wali Kelas",
          frontBody:
            "Potret kelas bernuansa film analog & TV tabung klasik lengkap dengan kutipan karakter.",
          photoLabel: "[ SCREENSHOT EPISODE KELAS ]",
          backBadge: "EPISODE 03 • BLOOPERS",
          backTitle: "Di Balik Layar Kaca",
          backQuote:
            "\"Tawa spontan di kantin, jam kosong, hingga sorak kemenangan di lapangan.\"",
          backMeta: "35mm Analog Roll",
        },
        {
          frontBadge: "EPISODE 04 • CREDIT ROLL",
          frontTitle: "Guru & Ekstrakurikuler",
          frontSubtitle: "Behind The Scenes",
          frontBody:
            "Potret penuh kehangatan bersama guru tercinta dan seluruh kegiatan ekstrakurikuler.",
          photoLabel: "[ REKAMAN DOKUMENTER ]",
          backBadge: "END OF TAPE",
          backTitle: "Terima Kasih Sudah Menonton",
          backQuote:
            "\"Rekaman digital dan film Catatan Akhir Sekolah tersimpan di Portal Balkes Yearbook.\"",
          backMeta: "Balkes Retro TV",
        },
      ],
    };
  }

  // vinyl-record (For The Record)
  return {
    paperBg: "#FAF7F2",
    paperAltBg: "#F2ECE1",
    inkColor: "#141418",
    mutedInk: "#52525B",
    borderColor: "#D4D4D8",
    photoBg: "#E4E4E7",
    sheets: [
      {
        frontBadge: "SIDE A • LINER NOTES",
        frontTitle: cohort,
        frontSubtitle: `${school} • ${yearLabel}`,
        frontBody: "Klik 'Buka Buku' untuk memutar tracklist kenangan angkatan.",
        photoLabel: "33 RPM LP",
        backBadge: "TRACK 01 • INTRO",
        backTitle: "Nada Pertama Angkatan",
        backQuote:
          "\"Setiap kelas punya iramanya sendiri, dan semua menyatu menjadi satu album kenangan.\"",
        backMeta: "For The Record • Side A",
      },
      {
        frontBadge: "TRACK 02 • FEATURED ARTIST",
        frontTitle: "XII — Tracklist Kelas",
        frontSubtitle: "28 Anggota • Album Angkatan",
        frontBody:
          "Potret editorial bergaya sampul album musik indie, lengkap dengan lirik kutipan pribadi.",
        photoLabel: "[ ALBUM ARTWORK KELAS ]",
        backBadge: "TRACK 03 • B-SIDE",
        backTitle: "Momen di Studio & Panggung",
          backQuote:
            "\"Dari obrolan santai sepulang sekolah hingga lagu perpisahan di malam puncak.\"",
          backMeta: "20:22 — 20:26",
      },
      {
        frontBadge: "TRACK 04 • ENCORE",
        frontTitle: "Guru & Ekstrakurikuler",
        frontSubtitle: "Special Collaboration",
        frontBody:
          "Kolase bersama para guru dan komunitas sekolah yang mengiringi perjalanan album ini.",
        photoLabel: "[ BACKSTAGE SESSIONS ]",
        backBadge: "OUTRO • PLAYLIST",
        backTitle: "Putar Ulang Kapan Saja",
        backQuote:
          "\"Seluruh foto dan film Catatan Akhir Sekolah tetap tersedia di Portal Balkes Yearbook.\"",
        backMeta: "Balkes Vinyl Press",
      },
    ],
  };
}

const PAPER_EDGE_HORIZONTAL =
  "repeating-linear-gradient(180deg, #eae5dc 0px, #eae5dc 1.5px, #cdc5b7 1.5px, #cdc5b7 3px)";
const PAPER_EDGE_VERTICAL =
  "repeating-linear-gradient(90deg, #eae5dc 0px, #eae5dc 1.5px, #cdc5b7 1.5px, #cdc5b7 3px)";

function CoverArtwork({
  concept,
  cohort,
  school,
  yearLabel,
}: {
  concept: YearbookConcept;
  cohort: string;
  school: string;
  yearLabel: string;
}) {
  if (concept.id === "retro-90s") {
    return (
      <div className="relative h-full w-full flex flex-col justify-between p-4 pl-6">
        <div className="flex items-center justify-between text-[9px] font-mono opacity-80">
          <span className="px-1.5 py-0.5 bg-amber-500/20 border border-amber-400/40 text-amber-300">
            CH-90
          </span>
          <span className="tracking-widest">VHS &bull; {yearLabel}</span>
        </div>

        {/* Retro CRT TV Body */}
        <div className="my-auto relative mx-auto w-full border-2 border-[#5C3D2E] bg-[#3B261D] p-2.5 shadow-inner">
          <div
            aria-hidden="true"
            className="absolute -top-4 left-1/2 -translate-x-1/2 flex items-end gap-0.5"
          >
            <span className="block h-4 w-[1.5px] bg-zinc-400 -rotate-[28deg] origin-bottom" />
            <span className="block h-1 w-2.5 bg-zinc-500" />
            <span className="block h-4 w-[1.5px] bg-zinc-400 rotate-[28deg] origin-bottom" />
          </div>

          <div
            className="relative h-36 w-full border-2 border-zinc-800 bg-[#0D1412] p-3 flex flex-col justify-between overflow-hidden"
            style={{ boxShadow: "inset 0 0 20px rgba(245,158,11,0.24)" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background:
                  "repeating-linear-gradient(180deg, rgba(255,255,255,0.18) 0px, rgba(255,255,255,0.18) 1px, transparent 1px, transparent 3px)",
              }}
            />
            <div className="relative z-10 flex items-center justify-between text-[8px] font-mono text-emerald-400">
              <span>&#9654; PLAY</span>
              <span>SP</span>
            </div>
            <div className="relative z-10 text-center my-auto space-y-1">
              <p className="font-display text-2xl font-bold tracking-wider text-amber-200 leading-tight">
                {cohort}
              </p>
              <p className="text-[9px] font-mono uppercase tracking-wider text-amber-100/80">
                {school}
              </p>
            </div>
            <div className="relative z-10 text-[7px] font-mono text-zinc-400 text-right">
              STEREO TV
            </div>
          </div>

          <div className="mt-2 flex items-center justify-between px-1">
            <div className="flex gap-1.5">
              <span className="h-3.5 w-3.5 rounded-full border border-zinc-400 bg-zinc-700" />
              <span className="h-3.5 w-3.5 rounded-full border border-zinc-400 bg-zinc-700" />
            </div>
            <div className="flex flex-col gap-[2px] w-16">
              <span className="h-[1.5px] bg-black/50" />
              <span className="h-[1.5px] bg-black/50" />
              <span className="h-[1.5px] bg-black/50" />
            </div>
          </div>
        </div>

        <div className="text-center text-[8px] font-mono uppercase tracking-[0.2em] opacity-65">
          Balkes Retro TV Edition
        </div>
      </div>
    );
  }

  if (concept.id === "jumanji") {
    return (
      <div className="relative h-full w-full flex flex-col justify-between p-4 pl-6 overflow-hidden">
        {/* Carved Wood Grain & Jungle Vine Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 opacity-25"
          style={{
            background:
              "repeating-linear-gradient(90deg, rgba(0,0,0,0.28) 0px, rgba(0,0,0,0.28) 2px, transparent 2px, transparent 8px)",
          }}
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0"
          style={{
            background:
              "radial-gradient(circle at 50% 48%, rgba(16,185,129,0.22), transparent 60%)",
          }}
        />

        {/* Carved Double Wood Frame & Antique Brass Corner Plates */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 left-4 border-2 border-[#926C35]/70"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 left-5 border border-[#10B981]/35"
        />
        <span aria-hidden="true" className="absolute top-2 left-4 h-3 w-3 border-t-2 border-l-2 border-[#D4AF37]" />
        <span aria-hidden="true" className="absolute top-2 right-2 h-3 w-3 border-t-2 border-r-2 border-[#D4AF37]" />
        <span aria-hidden="true" className="absolute bottom-2 left-4 h-3 w-3 border-b-2 border-l-2 border-[#D4AF37]" />
        <span aria-hidden="true" className="absolute bottom-2 right-2 h-3 w-3 border-b-2 border-r-2 border-[#D4AF37]" />

        {/* Top Expedition Header */}
        <div className="relative z-10 text-center pt-1">
          <p className="text-[7px] font-mono uppercase tracking-[0.28em] text-amber-200/75">
            Expedition &bull; {yearLabel}
          </p>
        </div>

        {/* Centerpiece: Glowing Emerald Relic + Carved Title */}
        <div className="relative z-10 my-auto flex flex-col items-center text-center space-y-2.5">
          {/* Carved Medallion with Emerald Gem */}
          <div className="relative h-16 w-16 rounded-full border-2 border-[#C69214] bg-[#1C110A] flex items-center justify-center shadow-lg">
            <div className="h-12 w-12 rounded-full border border-[#D4AF37]/50 flex items-center justify-center">
              <div
                className="h-7 w-7 rotate-45 border border-emerald-300/80 shadow-lg"
                style={{
                  background:
                    "linear-gradient(135deg, #34D399 0%, #059669 55%, #064E3B 100%)",
                  boxShadow: "0 0 18px rgba(16,185,129,0.8)",
                }}
              />
            </div>
          </div>

          <div className="space-y-1 px-2">
            <p
              className="font-display text-2xl font-bold tracking-[0.14em] uppercase text-amber-100 leading-none"
              style={{ textShadow: "0 2px 6px rgba(0,0,0,0.85)" }}
            >
              {cohort}
            </p>
            <p className="text-[9px] font-mono uppercase tracking-widest text-emerald-300/90">
              {school}
            </p>
          </div>
        </div>

        {/* Bottom Carved Motto */}
        <div className="relative z-10 text-center pb-1">
          <p className="text-[7px] italic tracking-wider text-amber-200/70">
            &ldquo;A journey for those who seek to remember&rdquo;
          </p>
        </div>
      </div>
    );
  }

  if (concept.id === "retro-gaming") {
    return (
      <div className="relative h-full w-full flex flex-col justify-between p-3.5 pl-5 overflow-hidden">
        {/* Neon Purple Perspective Grid Background */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-24 opacity-30"
          style={{
            backgroundImage:
              "linear-gradient(to right, rgba(168,85,247,0.45) 1px, transparent 1px), linear-gradient(to bottom, rgba(168,85,247,0.45) 1px, transparent 1px)",
            backgroundSize: "14px 14px",
          }}
        />

        {/* Arcade Top HUD */}
        <div className="relative z-10 flex items-center justify-between text-[8px] font-mono text-purple-300">
          <span>1UP &bull; {yearLabel.slice(0, 4)}</span>
          <span className="text-fuchsia-400 tracking-widest">HI-SCORE</span>
          <span className="text-purple-400">&#9829;&#9829;&#9829;</span>
        </div>

        {/* Neon Purple Arcade CRT Screen */}
        <div
          className="relative z-10 my-auto border-2 border-purple-500/80 bg-[#12091F] p-3.5 flex flex-col justify-between space-y-2.5"
          style={{
            boxShadow:
              "0 0 18px rgba(168,85,247,0.32), inset 0 0 18px rgba(168,85,247,0.22)",
          }}
        >
          <div className="flex items-center justify-between text-[7px] font-mono text-purple-300/80">
            <span>STAGE 01</span>
            <span className="text-cyan-300">ARCADE</span>
          </div>

          <div className="text-center space-y-1 py-2">
            <p
              className="font-mono text-xl font-extrabold uppercase tracking-[0.12em] text-white leading-tight break-words"
              style={{ textShadow: "0 0 10px rgba(168,85,247,0.9)" }}
            >
              {cohort}
            </p>
            <p className="text-[8px] font-mono uppercase tracking-wider text-purple-200/85">
              {school}
            </p>
          </div>

          <div className="mx-auto px-2.5 py-1 border border-purple-400/70 bg-purple-600/25 text-[7px] font-mono uppercase tracking-[0.18em] text-purple-200">
            PRESS START
          </div>
        </div>

        {/* Arcade D-Pad & A/B Buttons */}
        <div className="relative z-10 flex items-center justify-between px-1">
          {/* Pixel D-Pad */}
          <div className="relative h-7 w-7 flex items-center justify-center">
            <span className="absolute h-2 w-6 bg-purple-900 border border-purple-400/70" />
            <span className="absolute h-6 w-2 bg-purple-900 border border-purple-400/70" />
          </div>
          <span className="text-[7px] font-mono uppercase tracking-[0.2em] text-purple-300/70">
            INSERT COIN
          </span>
          {/* A & B Buttons */}
          <div className="flex items-center gap-1.5">
            <span className="h-4 w-4 rounded-full border border-purple-400 bg-purple-600/40 flex items-center justify-center text-[7px] font-mono text-purple-100">
              B
            </span>
            <span className="h-4 w-4 rounded-full border border-fuchsia-400 bg-fuchsia-600/40 flex items-center justify-center text-[7px] font-mono text-fuchsia-100">
              A
            </span>
          </div>
        </div>
      </div>
    );
  }

  // vinyl-record (For The Record — Vinyl & Playlist)
  return (
    <div className="relative h-full w-full flex flex-col justify-between p-4 pl-6 overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-3 bottom-3 left-3.5 w-16 flex flex-col gap-1.5 opacity-40"
      >
        <span className="h-4 bg-zinc-400 border-l-2 border-red-500" />
        <span className="h-3.5 bg-zinc-600" />
        <span className="h-4 bg-zinc-500" />
        <span className="h-3.5 bg-zinc-700" />
        <span className="h-4 bg-zinc-400" />
        <span className="h-3.5 bg-zinc-600" />
        <span className="h-4 bg-zinc-500" />
        <span className="h-3.5 bg-zinc-700" />
      </div>

      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono uppercase tracking-widest opacity-75">
        <span>Side A // LP</span>
        <span>{yearLabel}</span>
      </div>

      {/* Glossy Vinyl Disc with Red Center Label */}
      <div
        className="relative z-10 my-auto ml-auto -mr-5 h-44 w-44 rounded-full border border-white/15 shadow-2xl flex items-center justify-center"
        style={{
          background:
            "conic-gradient(from 40deg, #111114 0deg, #27272a 45deg, #09090b 95deg, #27272a 145deg, #111114 210deg, #3f3f46 255deg, #09090b 310deg, #111114 360deg)",
        }}
      >
        <div className="h-32 w-32 rounded-full border border-white/10 flex items-center justify-center">
          <div className="h-24 w-24 rounded-full bg-[#C82323] border-2 border-black/30 p-2 flex flex-col items-center justify-center text-center shadow-inner">
            <span className="text-[7px] font-mono uppercase tracking-widest text-white/90">
              For The Record
            </span>
            <p className="font-sans text-xs font-extrabold uppercase tracking-wider text-white leading-tight mt-0.5 break-words max-w-full">
              {cohort}
            </p>
            <span className="text-[7px] uppercase tracking-wider text-white/85 mt-0.5 line-clamp-1">
              {school}
            </span>
            <span className="mt-1 h-2.5 w-2.5 rounded-full bg-[#0F0F12] border border-white/30" />
          </div>
        </div>
      </div>

      <div className="relative z-10 flex items-center justify-between text-[9px] font-mono uppercase tracking-widest opacity-70">
        <span>Our Memories</span>
        <span className="text-red-400">33 RPM</span>
      </div>
    </div>
  );
}

export function YearbookStage({
  cohortName,
  schoolName,
  yearLabel = "2025 / 2026",
  concept,
  boxStyle = "slipcase",
}: YearbookStageProps) {
  const [mode, setMode] = useState<StageMode>("3d");
  const [rotationX, setRotationX] = useState(8);
  const [rotationY, setRotationY] = useState(-22);
  const [unboxProgress, setUnboxProgress] = useState(35);
  const [isDragging, setIsDragging] = useState(false);
  const [dragStart, setDragStart] = useState({ x: 0, y: 0 });
  const [flippedCount, setFlippedCount] = useState(0);
  const [spotlight, setSpotlight] = useState({ x: 50, y: 40, active: false });

  const safeCohort = cohortName.trim() || "ANGKATAN 26";
  const safeSchool = schoolName.trim() || "SMA / SMK Contoh";

  const flipTheme = getThemeFlipConfig(
    concept,
    safeCohort,
    safeSchool,
    yearLabel
  );
  const sheets = flipTheme.sheets;

  const updateSpotlight = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = Math.max(0, Math.min(100, ((e.clientX - rect.left) / rect.width) * 100));
    const y = Math.max(0, Math.min(100, ((e.clientY - rect.top) / rect.height) * 100));
    setSpotlight({ x, y, active: true });
  };

  const handlePointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    setIsDragging(true);
    setDragStart({ x: e.clientX, y: e.clientY });
  };

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    updateSpotlight(e);
    if (!isDragging) return;
    const deltaX = e.clientX - dragStart.x;
    const deltaY = e.clientY - dragStart.y;
    setDragStart({ x: e.clientX, y: e.clientY });
    setRotationY((prev) => Math.max(-180, Math.min(180, prev + deltaX * 0.6)));
    setRotationX((prev) => Math.max(-65, Math.min(65, prev - deltaY * 0.5)));
  };

  const handlePointerUp = () => setIsDragging(false);

  const doorAngle = Math.round((unboxProgress / 100) * 125);
  const bookLiftZ =
    boxStyle === "gatefold" ? Math.round((unboxProgress / 100) * 30) : 0;
  const slipcaseOffset =
    boxStyle === "slipcase" ? Math.round((unboxProgress / 100) * 104) : 0;

  return (
    <div className="rounded-3xl border border-white/10 bg-surface p-4 sm:p-6 space-y-5 shadow-2xl shadow-black/40">
      {/* Mode Switcher */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div
          role="tablist"
          aria-label="Mode preview yearbook"
          className="inline-flex rounded-full border border-white/10 bg-canvas p-1"
        >
          <button
            type="button"
            role="tab"
            aria-selected={mode === "3d"}
            onClick={() => setMode("3d")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              mode === "3d"
                ? "bg-gold text-canvas font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <Box className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Fisik 3D</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "flipbook"}
            onClick={() => setMode("flipbook")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              mode === "flipbook"
                ? "bg-gold text-canvas font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Flipbook</span>
          </button>
          <button
            type="button"
            role="tab"
            aria-selected={mode === "portal"}
            onClick={() => setMode("portal")}
            className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-1.5 text-xs font-medium transition-colors ${
              mode === "portal"
                ? "bg-gold text-canvas font-semibold"
                : "text-ink-secondary hover:text-ink"
            }`}
          >
            <MonitorSmartphone className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Portal Digital</span>
          </button>
        </div>

        <span className="text-[11px] font-medium uppercase tracking-wider text-ink-muted">
          {concept.badgeText}
        </span>
      </div>

      {/* MODE 1: ENLARGED 3D BOOK & DIE-CUT SLIPCASE + CURSOR SPOTLIGHT */}
      {mode === "3d" && (
        <div className="space-y-4">
          <div
            onPointerDown={handlePointerDown}
            onPointerMove={handlePointerMove}
            onPointerUp={handlePointerUp}
            onPointerEnter={updateSpotlight}
            onPointerLeave={() => {
              handlePointerUp();
              setSpotlight((prev) => ({ ...prev, active: false }));
            }}
            className={`relative h-[360px] sm:h-[460px] w-full rounded-2xl border border-white/10 bg-gradient-to-b from-canvas via-[#121216] to-canvas flex items-center justify-center overflow-hidden select-none touch-none ${
              isDragging ? "cursor-grabbing" : "cursor-grab"
            }`}
            style={{ perspective: "1300px" }}
          >
            {/* Ambient Studio Rim Glow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-25"
              style={{
                background: `radial-gradient(circle at 50% 35%, ${concept.accentHex}24, transparent 55%)`,
              }}
            />

            {/* Subtle Cursor Spotlight Beam */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
                spotlight.active ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: `radial-gradient(170px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.065), ${concept.accentHex}12 40%, transparent 70%)`,
              }}
            />

            {/* Studio Floor Contact Shadow */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute bottom-7 left-1/2 -translate-x-1/2 h-9 w-64 rounded-full bg-black/85 blur-xl transition-transform duration-300"
              style={{
                transform: `translateX(calc(-50% + ${Math.round(rotationY * 0.2)}px))`,
              }}
            />

            {/* Responsive Wrapper so 3D Book + Slipcase/Doors never clip on 360px mobile */}
            <div className="scale-[0.76] sm:scale-100 origin-center transition-transform">
              {/* 3D Assembly (Enlarged: Book 240x316, Box 254x330) */}
              <div
                className="relative transition-transform duration-150 ease-out"
              style={{
                width: boxStyle === "book-only" ? "240px" : "254px",
                height: boxStyle === "book-only" ? "316px" : "330px",
                transformStyle: "preserve-3d",
                transform: `rotateX(${rotationX}deg) rotateY(${rotationY}deg)`,
              }}
            >
              {/* SLIPCASE SLEEVE (Open on Right Side) */}
              {boxStyle === "slipcase" && (
                <div
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  {/* Slipcase Front Face (z = +17) — Die-Cut Transparent Window */}
                  <div
                    className="absolute inset-0 pointer-events-none"
                    style={{ transform: "translateZ(17px)" }}
                  >
                    {concept.id === "vinyl-record" ? (
                      <>
                        <div
                          className="absolute top-0 left-0 right-0 h-14 border-t border-x border-white/25 px-3.5 pt-2.5 flex flex-col justify-between"
                          style={{ backgroundColor: concept.boxBg, color: concept.textHex }}
                        >
                          <div className="flex items-center justify-between text-[8px] opacity-70">
                            <span>&#8964;</span>
                            <span className="uppercase tracking-widest">Playing from playlist</span>
                            <span>&#8942;</span>
                          </div>
                          <p className="text-[10px] font-semibold uppercase tracking-wider text-center pb-1.5 truncate">
                            {safeSchool}
                          </p>
                        </div>

                        <div
                          className="absolute top-14 bottom-[86px] left-0 w-4 border-l border-white/25"
                          style={{ backgroundColor: concept.boxBg }}
                        />
                        <div
                          className="absolute top-14 bottom-[86px] right-0 w-4 border-r border-white/25"
                          style={{ backgroundColor: concept.boxBg }}
                        />
                        <div className="absolute top-14 bottom-[86px] left-4 right-4 border border-white/25 shadow-[inset_0_0_16px_rgba(0,0,0,0.75)]" />

                        <div
                          className="absolute bottom-0 left-0 right-0 h-[86px] border-b border-x border-white/25 px-4 py-2.5 flex flex-col justify-between"
                          style={{ backgroundColor: concept.boxBg, color: concept.textHex }}
                        >
                          <div className="flex items-end justify-between">
                            <div>
                              <p className="text-[11px] font-semibold tracking-wide leading-none">
                                OUR MEMORIES
                              </p>
                              <p className="text-[9px] opacity-70 mt-0.5">{safeCohort}</p>
                            </div>
                            <span className="text-red-500 text-sm leading-none">&#10084;</span>
                          </div>
                          <div className="space-y-1">
                            <div className="h-[2px] w-full bg-white/20 relative">
                              <span className="absolute left-0 top-0 bottom-0 w-3/4 bg-white" />
                            </div>
                            <div className="flex items-center justify-between text-[8px] font-mono opacity-75">
                              <span>20:22</span>
                              <span className="text-[10px]">&#9654;</span>
                              <span>20:26</span>
                            </div>
                          </div>
                        </div>
                      </>
                    ) : concept.id === "retro-90s" ? (
                      <>
                        <div
                          className="absolute top-0 left-0 right-0 h-11 border-t border-x border-[#5C3D2E] px-3.5 flex items-center justify-between text-[9px] font-mono text-amber-300"
                          style={{ backgroundColor: "#3B261D" }}
                        >
                          <span>CH-90</span>
                          <span>VHS &bull; {yearLabel}</span>
                        </div>
                        <div
                          className="absolute top-11 bottom-14 left-0 w-4 border-l border-[#5C3D2E]"
                          style={{ backgroundColor: "#3B261D" }}
                        />
                        <div
                          className="absolute top-11 bottom-14 right-0 w-4 border-r border-[#5C3D2E]"
                          style={{ backgroundColor: "#3B261D" }}
                        />
                        <div className="absolute top-11 bottom-14 left-4 right-4 border-2 border-zinc-800 shadow-[inset_0_0_16px_rgba(0,0,0,0.8)]" />
                        <div
                          className="absolute bottom-0 left-0 right-0 h-14 border-b border-x border-[#5C3D2E] px-3.5 flex items-center justify-between"
                          style={{ backgroundColor: "#3B261D" }}
                        >
                          <div className="flex gap-2">
                            <span className="h-4 w-4 rounded-full border border-zinc-400 bg-zinc-700" />
                            <span className="h-4 w-4 rounded-full border border-zinc-400 bg-zinc-700" />
                          </div>
                          <span className="text-[9px] font-mono uppercase tracking-widest text-amber-200/80">
                            {safeSchool}
                          </span>
                        </div>
                      </>
                    ) : concept.id === "jumanji" ? (
                      <>
                        {/* Jumanji Carved Wood & Emerald Slipcase Frame */}
                        <div
                          className="absolute top-0 left-0 right-0 h-11 border-t border-x border-[#926C35]/70 px-3.5 flex items-center justify-between text-[9px] font-mono text-amber-200"
                          style={{ backgroundColor: "#1A0F09" }}
                        >
                          <span>JUNGLE RELIC</span>
                          <span className="text-emerald-400">{yearLabel.slice(0, 4)}</span>
                        </div>
                        <div
                          className="absolute top-11 bottom-12 left-0 w-4 border-l border-[#926C35]/70"
                          style={{ backgroundColor: "#1A0F09" }}
                        />
                        <div
                          className="absolute top-11 bottom-12 right-0 w-4 border-r border-[#926C35]/70"
                          style={{ backgroundColor: "#1A0F09" }}
                        />
                        <div
                          className="absolute top-11 bottom-12 left-4 right-4 border border-emerald-500/40"
                          style={{ boxShadow: "inset 0 0 18px rgba(16,185,129,0.22)" }}
                        />
                        <div
                          className="absolute bottom-0 left-0 right-0 h-12 border-b border-x border-[#926C35]/70 px-3.5 flex items-center justify-between text-[8px] font-mono text-amber-100/85"
                          style={{ backgroundColor: "#1A0F09" }}
                        >
                          <span>{safeCohort}</span>
                          <span className="text-emerald-300">{safeSchool}</span>
                        </div>
                      </>
                    ) : (
                      <>
                        {/* Retro Arcade Gaming Slipcase Frame (Purple Neon Lines) */}
                        <div
                          className="absolute top-0 left-0 right-0 h-11 border-t border-x border-purple-500/70 px-3.5 flex items-center justify-between text-[9px] font-mono text-purple-300"
                          style={{ backgroundColor: "#0A0512" }}
                        >
                          <span>1UP // ARCADE</span>
                          <span>{yearLabel.slice(0, 4)}</span>
                        </div>
                        <div
                          className="absolute top-11 bottom-14 left-0 w-4 border-l border-purple-500/70"
                          style={{ backgroundColor: "#0A0512" }}
                        />
                        <div
                          className="absolute top-11 bottom-14 right-0 w-4 border-r border-purple-500/70"
                          style={{ backgroundColor: "#0A0512" }}
                        />
                        <div
                          className="absolute top-11 bottom-14 left-4 right-4 border-2 border-purple-500/80"
                          style={{ boxShadow: "inset 0 0 18px rgba(168,85,247,0.35)" }}
                        />
                        <div
                          className="absolute bottom-0 left-0 right-0 h-14 border-b border-x border-purple-500/70 px-3.5 flex items-center justify-between text-[8px] font-mono text-purple-200"
                          style={{ backgroundColor: "#0A0512" }}
                        >
                          <span className="px-2 py-0.5 border border-purple-400/60 bg-purple-600/20 text-purple-200">
                            PRESS START
                          </span>
                          <span>{safeSchool}</span>
                        </div>
                      </>
                    )}
                  </div>

                  {/* Slipcase Back Face (z = -17) */}
                  <div
                    className="absolute inset-0 border border-white/25 p-5 flex flex-col justify-between items-center text-center shadow-2xl"
                    style={{
                      backgroundColor: concept.boxBg,
                      color: concept.textHex,
                      transform: "translateZ(-17px) rotateY(180deg)",
                    }}
                  >
                    <span className="text-[9px] font-mono uppercase tracking-widest opacity-60">
                      {safeSchool}
                    </span>
                    <div className="space-y-1.5">
                      <p
                        className="font-display text-2xl font-bold"
                        style={{ color: concept.accentHex }}
                      >
                        {safeCohort}
                      </p>
                      <p className="text-[10px] opacity-70">
                        Slipcase Die-Cut Edition
                      </p>
                    </div>
                    <span className="text-[8px] font-mono uppercase opacity-50">
                      Balkes Visual Yearbook
                    </span>
                  </div>

                  {/* Slipcase Left Spine (34px deep) */}
                  <div
                    className="absolute top-0 bottom-0 -left-[17px] w-[34px] border-y border-white/25 flex flex-col items-center justify-between py-4"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateY(-90deg)",
                    }}
                  >
                    <span className="text-[8px] font-semibold uppercase tracking-[0.2em] -rotate-90 whitespace-nowrap mt-12 text-white/90">
                      {safeSchool}
                    </span>
                    <div className="flex flex-col items-center gap-1 mb-1">
                      <span className="text-[5px] font-mono uppercase bg-white text-black px-1">
                        SCAN ME
                      </span>
                      <div className="w-4 h-14 rounded-full bg-white/90 flex flex-col items-center justify-center gap-[1.5px] px-0.5">
                        <span className="w-2 h-[1px] bg-black" />
                        <span className="w-3 h-[1px] bg-black" />
                        <span className="w-1.5 h-[1px] bg-black" />
                        <span className="w-3 h-[1px] bg-black" />
                        <span className="w-2 h-[1px] bg-black" />
                      </div>
                    </div>
                  </div>

                  {/* Slipcase Top & Bottom Walls */}
                  <div
                    className="absolute left-0 right-0 -top-[17px] h-[34px] border-x border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateX(90deg)",
                    }}
                  />
                  <div
                    className="absolute left-0 right-0 -bottom-[17px] h-[34px] border-x border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateX(-90deg)",
                    }}
                  />
                </div>
              )}

              {/* GATEFOLD BOX */}
              {boxStyle === "gatefold" && (
                <div
                  className="absolute inset-0"
                  style={{ transformStyle: "preserve-3d" }}
                >
                  <div
                    className="absolute inset-0 border border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "translateZ(-18px) rotateY(180deg)",
                    }}
                  />
                  <div
                    className="absolute inset-0 border border-white/10"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "translateZ(-17px)",
                    }}
                  />
                  <div
                    className="absolute top-0 bottom-0 -left-[18px] w-[36px] border-y border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateY(-90deg)",
                    }}
                  />
                  <div
                    className="absolute top-0 bottom-0 -right-[18px] w-[36px] border-y border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateY(90deg)",
                    }}
                  />
                  <div
                    className="absolute left-0 right-0 -top-[18px] h-[36px] border-x border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateX(90deg)",
                    }}
                  />
                  <div
                    className="absolute left-0 right-0 -bottom-[18px] h-[36px] border-x border-white/20"
                    style={{
                      backgroundColor: concept.boxBg,
                      transform: "rotateX(-90deg)",
                    }}
                  />

                  <div
                    className="absolute top-0 bottom-0 left-0 w-[127px] border border-white/25 p-2.5 transition-transform duration-300"
                    style={{
                      backgroundColor: concept.boxBg,
                      transformOrigin: "left center",
                      transform: `translateZ(18px) rotateY(-${doorAngle}deg)`,
                      backfaceVisibility: "visible",
                    }}
                  >
                    <div
                      className="h-full w-full border-y border-l opacity-45 flex items-center justify-center"
                      style={{ borderColor: concept.accentHex }}
                    >
                      <span
                        className="text-[9px] uppercase tracking-[0.2em] -rotate-90 whitespace-nowrap"
                        style={{ color: concept.accentHex }}
                      >
                        {safeCohort}
                      </span>
                    </div>
                  </div>

                  <div
                    className="absolute top-0 bottom-0 right-0 w-[127px] border border-white/25 p-2.5 transition-transform duration-300"
                    style={{
                      backgroundColor: concept.boxBg,
                      transformOrigin: "right center",
                      transform: `translateZ(18px) rotateY(${doorAngle}deg)`,
                      backfaceVisibility: "visible",
                    }}
                  >
                    <div
                      className="h-full w-full border-y border-r opacity-45 flex items-center justify-center"
                      style={{ borderColor: concept.accentHex }}
                    >
                      <span
                        className="text-[9px] uppercase tracking-[0.2em] rotate-90 whitespace-nowrap"
                        style={{ color: concept.accentHex }}
                      >
                        {yearLabel}
                      </span>
                    </div>
                  </div>
                </div>
              )}

              {/* ENLARGED HARDCOVER BOOK (240 x 316 x 26) */}
              <div
                className={`${
                  boxStyle === "book-only" ? "relative" : "absolute top-[7px] left-[7px]"
                } w-[240px] h-[316px] transition-transform duration-300`}
                style={{
                  transformStyle: "preserve-3d",
                  transform: `translateX(${slipcaseOffset}px) translateZ(${bookLiftZ}px)`,
                }}
              >
                {/* Front Cover (z = +13) */}
                <div
                  className="absolute inset-0 border border-white/25 border-t-white/45 shadow-2xl overflow-hidden"
                  style={{
                    backgroundColor: concept.coverBg,
                    color: concept.textHex,
                    transform: "translateZ(13px)",
                  }}
                >
                  {/* Dynamic Cursor Specular Sheen on Book Cover */}
                  <div
                    aria-hidden="true"
                    className="pointer-events-none absolute inset-0 z-10 transition-opacity duration-300"
                    style={{
                      background: spotlight.active
                        ? `radial-gradient(140px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.09), transparent 65%)`
                        : "linear-gradient(125deg, rgba(255,255,255,0.10) 0%, rgba(255,255,255,0.02) 34%, transparent 56%, rgba(0,0,0,0.35) 100%)",
                    }}
                  />
                  <div
                    aria-hidden="true"
                    className="absolute left-0 top-0 bottom-0 w-3.5"
                    style={{
                      background: `linear-gradient(180deg, ${concept.accentHex}, ${concept.accentHex}55)`,
                    }}
                  />
                  <CoverArtwork
                    concept={concept}
                    cohort={safeCohort}
                    school={safeSchool}
                    yearLabel={yearLabel}
                  />
                </div>

                {/* Back Cover (z = -13) */}
                <div
                  className="absolute inset-0 border border-white/20 p-5 flex flex-col justify-between"
                  style={{
                    backgroundColor: concept.coverBg,
                    color: concept.textHex,
                    transform: "translateZ(-13px) rotateY(180deg)",
                  }}
                >
                  <span className="text-[9px] uppercase tracking-[0.25em] opacity-60 text-center">
                    {safeSchool}
                  </span>
                  <div className="space-y-1.5 text-center my-auto">
                    <p
                      className="font-display text-xl font-bold tracking-widest"
                      style={{ color: concept.accentHex }}
                    >
                      {safeCohort}
                    </p>
                    <p className="text-[10px] opacity-70">
                      Hardcover Collector&apos;s Edition
                    </p>
                  </div>
                  <span className="text-[8px] uppercase tracking-widest opacity-50 text-center">
                    Balkes Visual Yearbook
                  </span>
                </div>

                {/* Book Spine (26px) */}
                <div
                  aria-hidden="true"
                  className="absolute top-0 bottom-0 -left-[13px] w-[26px] border-y border-white/20 flex items-center justify-center"
                  style={{
                    backgroundColor: concept.boxBg,
                    transform: "rotateY(-90deg)",
                  }}
                >
                  <span
                    className="text-[9px] font-semibold uppercase tracking-[0.25em] -rotate-90 whitespace-nowrap opacity-80"
                    style={{ color: concept.accentHex }}
                  >
                    {safeCohort} &bull; {yearLabel}
                  </span>
                </div>

                {/* Right Paper Block Edge (26px) */}
                <div
                  aria-hidden="true"
                  className="absolute top-[2px] bottom-[2px] -right-[13px] w-[26px] border-y border-black/25"
                  style={{
                    background: PAPER_EDGE_VERTICAL,
                    transform: "rotateY(90deg)",
                  }}
                />

                {/* Top Paper Block Edge (26px) */}
                <div
                  aria-hidden="true"
                  className="absolute -top-[13px] left-[2px] right-[2px] h-[26px] border-x border-black/25"
                  style={{
                    background: PAPER_EDGE_HORIZONTAL,
                    transform: "rotateX(90deg)",
                  }}
                />

                {/* Bottom Paper Block Edge (26px) */}
                <div
                  aria-hidden="true"
                  className="absolute -bottom-[13px] left-[2px] right-[2px] h-[26px] border-x border-black/25"
                  style={{
                    background: PAPER_EDGE_HORIZONTAL,
                    transform: "rotateX(-90deg)",
                  }}
                />
              </div>
            </div>
            </div>

            <span className="absolute bottom-3 left-4 text-[11px] text-ink-muted pointer-events-none">
              Sorot &amp; geser untuk memutar 3D
            </span>
          </div>

          {/* 3D Controls */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 pt-1">
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => {
                  setRotationX(8);
                  setRotationY((prev) => (prev === 155 ? -22 : 155));
                }}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink hover:border-gold hover:text-gold transition-colors"
              >
                <RotateCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Balik / Reset</span>
              </button>
              {boxStyle !== "book-only" && (
                <button
                  type="button"
                  onClick={() => setUnboxProgress((prev) => (prev > 40 ? 0 : 85))}
                  className="rounded-full border border-white/15 bg-canvas px-3.5 py-1.5 text-xs font-medium text-ink hover:border-gold hover:text-gold transition-colors"
                >
                  {unboxProgress > 40 ? "Masukkan Buku" : "Keluarkan Buku"}
                </button>
              )}
            </div>

            {boxStyle !== "book-only" && (
              <label className="flex items-center gap-2.5 text-xs text-ink-secondary">
                <span>
                  {boxStyle === "slipcase" ? "Geser Buku" : "Buka Pintu Box"}
                </span>
                <input
                  type="range"
                  min={0}
                  max={100}
                  value={unboxProgress}
                  onChange={(e) => setUnboxProgress(Number(e.target.value))}
                  aria-label="Kontrol unboxing buku 3D"
                  className="w-28 accent-gold cursor-pointer"
                />
              </label>
            )}
          </div>
        </div>
      )}

      {/* MODE 2: ENLARGED 1:1 FLIPBOOK + CURSOR SPOTLIGHT */}
      {mode === "flipbook" && (
        <div className="space-y-4">
          <div
            onPointerMove={updateSpotlight}
            onPointerEnter={updateSpotlight}
            onPointerLeave={() =>
              setSpotlight((prev) => ({ ...prev, active: false }))
            }
            className="relative rounded-2xl border border-white/10 bg-canvas p-3 sm:p-6 min-h-[340px] sm:min-h-[450px] flex flex-col justify-between gap-4 overflow-hidden"
            style={{ perspective: "1600px" }}
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-0 opacity-45"
              style={{
                background: `radial-gradient(ellipse at 50% 45%, ${concept.accentHex}24, transparent 62%)`,
              }}
            />

            {/* Subtle Cursor Spotlight Beam */}
            <div
              aria-hidden="true"
              className={`pointer-events-none absolute inset-0 z-20 transition-opacity duration-300 ${
                spotlight.active ? "opacity-100" : "opacity-0"
              }`}
              style={{
                background: `radial-gradient(160px circle at ${spotlight.x}% ${spotlight.y}%, rgba(255,255,255,0.06), ${concept.accentHex}10 45%, transparent 70%)`,
              }}
            />

            <div className="relative z-10 flex items-center justify-between text-xs">
              <span className="bg-gold/15 border border-gold/30 px-3 py-1 font-medium text-gold">
                {concept.name}
              </span>
              <span className="text-ink-muted">
                {flippedCount === 0
                  ? "Sampul Tertutup"
                  : `Spread ${flippedCount} / ${sheets.length}`}
              </span>
            </div>

            {/* Enlarged Open Hardcover Book (276x194 mobile -> 500x340 desktop) */}
            <div
              className="relative z-10 mx-auto w-[276px] h-[194px] sm:w-[500px] sm:h-[340px] transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] drop-shadow-[0_28px_32px_rgba(0,0,0,0.88)]"
              style={{
                transformStyle: "preserve-3d",
                transform:
                  flippedCount === 0 ? "translateX(-25%)" : "translateX(0%)",
              }}
            >
              {/* Left Hardcover Board */}
              <div
                className={`absolute top-0 bottom-0 left-0 w-1/2 p-[6px] pr-0 shadow-2xl transition-opacity duration-300 ${
                  flippedCount === 0
                    ? "opacity-0 pointer-events-none"
                    : "opacity-100"
                }`}
                style={{ backgroundColor: concept.boxBg }}
              >
                <div
                  className="h-full w-full border-y border-l border-black/20 flex"
                  style={{ background: PAPER_EDGE_VERTICAL }}
                >
                  <div
                    className="ml-2 h-full w-full p-2.5 sm:p-5 flex flex-col justify-between"
                    style={{
                      backgroundColor: flipTheme.paperAltBg,
                      color: flipTheme.inkColor,
                    }}
                  >
                    <span
                      className="text-[7px] sm:text-[9px] uppercase tracking-widest truncate"
                      style={{ color: flipTheme.mutedInk }}
                    >
                      {safeSchool}
                    </span>
                    <div className="my-auto text-center space-y-1">
                      <p className="font-display text-sm sm:text-xl font-bold">
                        {safeCohort}
                      </p>
                      <p
                        className="text-[8px] sm:text-[10px]"
                        style={{ color: flipTheme.mutedInk }}
                      >
                        {yearLabel}
                      </p>
                    </div>
                    <span
                      className="text-[7px] sm:text-[9px] truncate"
                      style={{ color: flipTheme.mutedInk }}
                    >
                      {concept.name}
                    </span>
                  </div>
                </div>
              </div>

              {/* Right Hardcover Board */}
              <div
                className="absolute top-0 bottom-0 right-0 w-1/2 p-[6px] pl-0 shadow-2xl"
                style={{ backgroundColor: concept.boxBg }}
              >
                <div
                  className="h-full w-full border-y border-r border-black/20 flex"
                  style={{ background: PAPER_EDGE_VERTICAL }}
                >
                  <div
                    className="mr-2 h-full w-full p-2.5 sm:p-5 flex flex-col justify-between"
                    style={{
                      backgroundColor: flipTheme.paperAltBg,
                      color: flipTheme.inkColor,
                    }}
                  >
                    <span
                      className="text-[7px] sm:text-[9px] uppercase tracking-widest"
                      style={{ color: flipTheme.mutedInk }}
                    >
                      Penutup
                    </span>
                    <div className="my-auto text-center space-y-1">
                      <p className="font-display text-base sm:text-2xl font-bold">
                        Terima Kasih
                      </p>
                      <p
                        className="text-[8px] sm:text-[10px]"
                        style={{ color: flipTheme.mutedInk }}
                      >
                        Akhir preview buku tahunan.
                      </p>
                    </div>
                    <span
                      className="text-[7px] sm:text-[9px] text-right"
                      style={{ color: flipTheme.mutedInk }}
                    >
                      Balkes Press
                    </span>
                  </div>
                </div>
              </div>

              {flippedCount > 0 && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute top-[6px] bottom-[6px] left-1/2 -translate-x-1/2 w-7 z-30 bg-gradient-to-r from-black/25 via-black/5 to-black/25"
                />
              )}

              {sheets.map((sheet, idx) => {
                const isFlipped = idx < flippedCount;
                const zIndex = isFlipped ? idx + 1 : sheets.length - idx + 5;
                const isCoverSheet = idx === 0;

                return (
                  <div
                    key={sheet.frontBadge}
                    onClick={() => setFlippedCount(isFlipped ? idx : idx + 1)}
                    role="button"
                    tabIndex={0}
                    onKeyDown={(e) => {
                      if (e.key === "Enter" || e.key === " ") {
                        e.preventDefault();
                        setFlippedCount(isFlipped ? idx : idx + 1);
                      }
                    }}
                    aria-label={`Balik ${sheet.frontBadge}`}
                    className="absolute top-[6px] bottom-[6px] right-[14px] w-[calc(50%-14px)] cursor-pointer transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)]"
                    style={{
                      transformOrigin: "left center",
                      transformStyle: "preserve-3d",
                      transform: isFlipped
                        ? "rotateY(-180deg)"
                        : "rotateY(0deg)",
                      zIndex,
                    }}
                  >
                    {isCoverSheet ? (
                      <div
                        className="absolute -inset-y-[6px] -right-[14px] left-0 border border-white/20 shadow-2xl overflow-hidden"
                        style={{
                          backgroundColor: concept.coverBg,
                          color: concept.textHex,
                          backfaceVisibility: "hidden",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="absolute left-0 top-0 bottom-0 w-3"
                          style={{
                            background: `linear-gradient(180deg, ${concept.accentHex}, ${concept.accentHex}55)`,
                          }}
                        />
                        <CoverArtwork
                          concept={concept}
                          cohort={safeCohort}
                          school={safeSchool}
                          yearLabel={yearLabel}
                        />
                      </div>
                    ) : (
                      <div
                        className="absolute inset-0 border-y border-r p-2.5 sm:p-5 flex flex-col justify-between shadow-md overflow-hidden"
                        style={{
                          backgroundColor: flipTheme.paperBg,
                          color: flipTheme.inkColor,
                          borderColor: flipTheme.borderColor,
                          backfaceVisibility: "hidden",
                        }}
                      >
                        <div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/15 via-white/10 to-black/5"
                        />
                        <span
                          className="relative z-10 text-[7px] sm:text-[9px] uppercase tracking-wider font-semibold truncate"
                          style={{ color: concept.accentHex }}
                        >
                          {sheet.frontBadge}
                        </span>
                        <div className="relative z-10 my-auto space-y-1.5 sm:space-y-2.5">
                          <div
                            className="h-10 sm:h-20 w-full border flex items-center justify-center text-[7px] sm:text-[10px] uppercase tracking-widest font-mono text-center px-1"
                            style={{
                              backgroundColor: flipTheme.photoBg,
                              borderColor: flipTheme.borderColor,
                              color: flipTheme.mutedInk,
                            }}
                          >
                            {sheet.photoLabel}
                          </div>
                          <h4 className="font-display text-sm sm:text-xl font-bold leading-snug">
                            {sheet.frontTitle}
                          </h4>
                          <p
                            className="text-[8px] sm:text-[11px] line-clamp-2"
                            style={{ color: flipTheme.mutedInk }}
                          >
                            {sheet.frontBody}
                          </p>
                        </div>
                        <span
                          className="relative z-10 text-[7px] sm:text-[9px] text-right"
                          style={{ color: flipTheme.mutedInk }}
                        >
                          Klik untuk balik &rarr;
                        </span>
                      </div>
                    )}

                    <div
                      className={`absolute ${
                        isCoverSheet
                          ? "-inset-y-[6px] -right-[14px] left-0"
                          : "inset-0"
                      } border p-2.5 sm:p-5 flex flex-col justify-between shadow-md overflow-hidden`}
                      style={{
                        backgroundColor: flipTheme.paperAltBg,
                        color: flipTheme.inkColor,
                        borderColor: flipTheme.borderColor,
                        transform: "rotateY(180deg)",
                        backfaceVisibility: "hidden",
                      }}
                    >
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 bg-gradient-to-r from-black/5 via-white/10 to-black/15"
                      />
                      <span
                        className="relative z-10 text-[7px] sm:text-[9px] uppercase tracking-wider font-semibold truncate"
                        style={{ color: concept.accentHex }}
                      >
                        {sheet.backBadge}
                      </span>
                      <div className="relative z-10 my-auto space-y-1.5 sm:space-y-2.5">
                        <h4 className="font-display text-sm sm:text-xl font-bold">
                          {sheet.backTitle}
                        </h4>
                        <blockquote
                          className="text-[9px] sm:text-xs italic leading-relaxed border-l-2 pl-2 sm:pl-3 line-clamp-4"
                          style={{
                            borderColor: concept.accentHex,
                            color: flipTheme.mutedInk,
                          }}
                        >
                          {sheet.backQuote}
                        </blockquote>
                      </div>
                      <span
                        className="relative z-10 text-[7px] sm:text-[9px] truncate"
                        style={{ color: flipTheme.mutedInk }}
                      >
                        &larr; {sheet.backMeta}
                      </span>
                    </div>
                  </div>
                );
              })}
            </div>

            <div className="relative z-10 flex items-center justify-between gap-2 pt-2">
              <button
                type="button"
                disabled={flippedCount === 0}
                onClick={() => setFlippedCount((c) => Math.max(0, c - 1))}
                className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-surface px-3 sm:px-4 py-1.5 text-[11px] sm:text-xs font-medium text-ink hover:border-gold hover:text-gold disabled:opacity-40 transition-colors"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Sebelumnya</span>
              </button>
              <button
                type="button"
                disabled={flippedCount === sheets.length}
                onClick={() =>
                  setFlippedCount((c) => Math.min(sheets.length, c + 1))
                }
                className="inline-flex items-center gap-1.5 rounded-full bg-gold px-3.5 sm:px-4 py-1.5 text-[11px] sm:text-xs font-semibold text-canvas hover:bg-gold-hover disabled:opacity-40 transition-colors"
              >
                <span>
                  {flippedCount === 0 ? "Buka Buku" : "Balik Halaman"}
                </span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      )}

      {/* MODE 3: PORTAL DIGITAL PREVIEW */}
      {mode === "portal" && (
        <div className="rounded-2xl border border-white/10 bg-canvas p-5 sm:p-6 min-h-[450px] flex flex-col justify-between space-y-5">
          <div className="flex items-center justify-between gap-3 border-b border-white/10 pb-4">
            <div>
              <p className="text-[11px] uppercase tracking-wider text-gold font-semibold">
                Preview Portal Balkes Yearbook (Dalam Pengembangan)
              </p>
              <h4 className="font-display text-xl font-bold text-ink">
                {safeCohort} — {safeSchool}
              </h4>
            </div>
            <span className="rounded-full bg-gold/15 border border-gold/30 px-3 py-1 text-[11px] font-medium text-gold">
              Beta Preview
            </span>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5">
            <div className="rounded-xl border border-white/10 bg-surface p-4 space-y-2">
              <div className="flex items-center justify-between text-xs text-ink-secondary">
                <span>Pengumpulan Biodata Siswa</span>
                <span className="text-gold font-semibold">92%</span>
              </div>
              <div className="h-2 rounded-full bg-canvas overflow-hidden">
                <div className="h-full w-[92%] rounded-full bg-gold" />
              </div>
              <p className="text-[11px] text-ink-muted">
                Siswa login mandiri untuk memilih foto terbaik &amp; mengisi kutipan.
              </p>
            </div>

            <div className="rounded-xl border border-white/10 bg-surface p-4 space-y-2">
              <div className="flex items-center gap-2 text-xs font-semibold text-ink">
                <Users className="h-4 w-4 text-gold" aria-hidden="true" />
                <span>Direktori Kelas &amp; Guru</span>
              </div>
              <p className="text-xs text-ink-secondary leading-relaxed">
                Arsip foto resolusi tinggi tiap kelas tersimpan aman dan hanya dapat diakses oleh siswa terdaftar.
              </p>
            </div>
          </div>

          <div className="rounded-xl border border-white/10 bg-surface p-4 flex flex-wrap items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-2 text-ink">
              <CheckCircle2 className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Status Produksi: Tahap Layout &amp; Proofing</span>
            </div>
            <span className="text-ink-muted">Terintegrasi ke Cetak</span>
          </div>
        </div>
      )}
    </div>
  );
}
