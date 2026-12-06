"use client";

import { useState } from "react";
import { Calendar, Camera, MessageCircle, Users } from "lucide-react";

type PackageMode = "full" | "book-portal" | "digital-cinema";

const PACKAGE_OPTIONS: Array<{
  id: PackageMode;
  title: string;
  subtitle: string;
}> = [
  {
    id: "full",
    title: "Lengkap (Buku + Box + Cinema)",
    subtitle: "Buku hardcover, box custom, foto, film catatan akhir & portal digital",
  },
  {
    id: "book-portal",
    title: "Buku Cetak + Portal Digital",
    subtitle: "Pemotretan tiap kelas, layout bespoke, cetak hardcover & Portal Balkes",
  },
  {
    id: "digital-cinema",
    title: "Portal Digital & Film Angkatan",
    subtitle: "Tanpa cetak fisik; fokus di pemotretan, video dokumenter & arsip portal",
  },
];

export function SmartEstimator({ whatsappNumber }: { whatsappNumber: string }) {
  const [studentCount, setStudentCount] = useState(240);
  const [packageMode, setPackageMode] = useState<PackageMode>("full");
  const [schoolName, setSchoolName] = useState("");
  const [city, setCity] = useState("");

  const estimatedWeeks =
    packageMode === "digital-cinema"
      ? studentCount > 300
        ? "4–6 Minggu"
        : "3–4 Minggu"
      : studentCount > 350
        ? "12–14 Minggu"
        : "8–12 Minggu";

  const photographers = studentCount >= 350 ? 3 : studentCount >= 180 ? 2 : 1;
  const videographers = packageMode === "book-portal" ? 0 : studentCount >= 250 ? 2 : 1;

  const selectedPackageLabel =
    PACKAGE_OPTIONS.find((p) => p.id === packageMode)?.title || "";

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const lines = [
      "Halo Tim Balkes Yearbook, kami ingin konsultasi & amankan slot angkatan:",
      "",
      `*Sekolah:* ${schoolName || "-"}`,
      `*Kota / Daerah:* ${city || "-"}`,
      `*Perkiraan Jumlah Siswa:* ± ${studentCount} siswa`,
      `*Paket Diminati:* ${selectedPackageLabel}`,
      `*Estimasi Kebutuhan Tim:* ${photographers} Fotografer${
        videographers > 0 ? ` + ${videographers} Videografer` : ""
      }`,
    ];
    window.open(
      `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
        lines.join("\n")
      )}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-3xl border border-gold/25 bg-surface p-6 sm:p-10 grid grid-cols-1 lg:grid-cols-12 gap-8 items-start"
    >
      {/* Left Inputs */}
      <div className="lg:col-span-7 space-y-6">
        <div className="space-y-3">
          <div className="flex items-center justify-between">
            <label
              htmlFor="student-slider"
              className="text-sm font-semibold text-ink"
            >
              Perkiraan Jumlah Siswa
            </label>
            <span className="rounded-full bg-gold/15 border border-gold/30 px-3.5 py-1 text-sm font-bold text-gold">
              {studentCount} Siswa
            </span>
          </div>
          <input
            id="student-slider"
            type="range"
            min={60}
            max={600}
            step={10}
            value={studentCount}
            onChange={(e) => setStudentCount(Number(e.target.value))}
            className="w-full accent-gold cursor-pointer"
          />
          <div className="flex justify-between text-[11px] text-ink-muted">
            <span>60 siswa</span>
            <span>300 siswa</span>
            <span>600 siswa</span>
          </div>
        </div>

        <div className="space-y-2.5">
          <span className="block text-sm font-semibold text-ink">
            Pilih Format Produksi
          </span>
          <div className="grid grid-cols-1 gap-2.5">
            {PACKAGE_OPTIONS.map((opt) => {
              const isActive = packageMode === opt.id;
              return (
                <button
                  key={opt.id}
                  type="button"
                  onClick={() => setPackageMode(opt.id)}
                  className={`rounded-2xl border p-4 text-left transition-all ${
                    isActive
                      ? "border-gold bg-gold/10"
                      : "border-white/10 bg-canvas hover:border-white/25"
                  }`}
                >
                  <p className="text-sm font-semibold text-ink">{opt.title}</p>
                  <p className="text-xs text-ink-secondary mt-0.5">
                    {opt.subtitle}
                  </p>
                </button>
              );
            })}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="space-y-1.5">
            <label htmlFor="est-school" className="block text-xs font-medium text-ink-secondary">
              Nama Sekolah
            </label>
            <input
              id="est-school"
              type="text"
              required
              value={schoolName}
              onChange={(e) => setSchoolName(e.target.value)}
              placeholder="Contoh: SMA / SMK Contoh"
              className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
          <div className="space-y-1.5">
            <label htmlFor="est-city" className="block text-xs font-medium text-ink-secondary">
              Kota / Kabupaten
            </label>
            <input
              id="est-city"
              type="text"
              required
              value={city}
              onChange={(e) => setCity(e.target.value)}
              placeholder="Contoh: Kota Bandung"
              className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-2.5 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
            />
          </div>
        </div>
      </div>

      {/* Right Live Summary */}
      <div className="lg:col-span-5 rounded-2xl border border-white/10 bg-canvas p-6 space-y-5">
        <div className="space-y-1">
          <span className="text-[11px] font-semibold uppercase tracking-widest text-gold">
            Estimasi Produksi
          </span>
          <h3 className="font-display text-2xl font-bold text-ink">
            Ringkasan Kebutuhan Tim
          </h3>
        </div>

        <div className="space-y-3.5 text-sm">
          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="flex items-center gap-2 text-ink-secondary">
              <Users className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Jumlah Siswa</span>
            </span>
            <span className="font-semibold text-ink">± {studentCount} Siswa</span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="flex items-center gap-2 text-ink-secondary">
              <Camera className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Rekomendasi Kru</span>
            </span>
            <span className="font-semibold text-ink">
              {photographers} Fotografer
              {videographers > 0 ? ` + ${videographers} Videografer` : ""}
            </span>
          </div>

          <div className="flex items-center justify-between border-b border-white/10 pb-3">
            <span className="flex items-center gap-2 text-ink-secondary">
              <Calendar className="h-4 w-4 text-gold" aria-hidden="true" />
              <span>Estimasi Durasi</span>
            </span>
            <span className="font-semibold text-gold">{estimatedWeeks}</span>
          </div>
        </div>

        <p className="text-xs leading-relaxed text-ink-muted">
          Sudah termasuk akses penuh ke Portal Balkes Yearbook untuk pengumpulan foto &amp; biodata siswa secara online.
        </p>

        <button
          type="submit"
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover active:scale-[0.98] transition-all"
        >
          <MessageCircle className="h-4 w-4" aria-hidden="true" />
          <span>Amankan Slot &amp; Minta Penawaran</span>
        </button>
      </div>
    </form>
  );
}
