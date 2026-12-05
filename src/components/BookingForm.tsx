"use client";

import { useState } from "react";
import { useSearchParams } from "next/navigation";
import { MessageCircle } from "lucide-react";
import type { Service } from "@/lib/types";

interface BookingFormProps {
  services: Service[];
  whatsappNumber: string;
}

export function BookingForm({
  services,
  whatsappNumber,
}: BookingFormProps) {
  const searchParams = useSearchParams();
  const initialService = searchParams.get("layanan") || "";

  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [selectedService, setSelectedService] = useState(
    initialService || services[0]?.title || ""
  );
  const [eventDate, setEventDate] = useState("");
  const [location, setLocation] = useState("");
  const [notes, setNotes] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const messageLines = [
      "Halo Balkes Visual, saya ingin konsultasi / booking layanan:",
      "",
      `*Nama:* ${name}`,
      `*No. WhatsApp:* ${phone}`,
      `*Layanan:* ${selectedService}`,
      eventDate ? `*Tanggal Acara:* ${eventDate}` : null,
      location ? `*Lokasi:* ${location}` : null,
      notes ? `*Catatan:* ${notes}` : null,
    ].filter(Boolean);

    const url = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
      messageLines.join("\n")
    )}`;
    window.open(url, "_blank", "noopener,noreferrer");
  };

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-white/10 bg-surface p-6 sm:p-8 space-y-5"
    >
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="name" className="block text-sm font-medium text-ink">
            Nama Lengkap <span className="text-gold">*</span>
          </label>
          <input
            id="name"
            type="text"
            required
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Contoh: Raka Pratama"
            className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>

        <div className="space-y-2">
          <label htmlFor="phone" className="block text-sm font-medium text-ink">
            Nomor WhatsApp <span className="text-gold">*</span>
          </label>
          <input
            id="phone"
            type="tel"
            required
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            placeholder="Contoh: 081234567890"
            className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        <div className="space-y-2">
          <label htmlFor="service" className="block text-sm font-medium text-ink">
            Pilih Layanan <span className="text-gold">*</span>
          </label>
          <select
            id="service"
            value={selectedService}
            onChange={(e) => setSelectedService(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          >
            {services.map((srv) => (
              <option key={srv.id} value={srv.title}>
                {srv.title}
              </option>
            ))}
          </select>
        </div>

        <div className="space-y-2">
          <label htmlFor="date" className="block text-sm font-medium text-ink">
            Rencana Tanggal Acara
          </label>
          <input
            id="date"
            type="date"
            value={eventDate}
            onChange={(e) => setEventDate(e.target.value)}
            className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
          />
        </div>
      </div>

      <div className="space-y-2">
        <label htmlFor="location" className="block text-sm font-medium text-ink">
          Lokasi / Kota Acara
        </label>
        <input
          id="location"
          type="text"
          value={location}
          onChange={(e) => setLocation(e.target.value)}
          placeholder="Contoh: Bandung / Jakarta Selatan"
          className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        />
      </div>

      <div className="space-y-2">
        <label htmlFor="notes" className="block text-sm font-medium text-ink">
          Catatan / Konsep yang Diinginkan
        </label>
        <textarea
          id="notes"
          rows={4}
          value={notes}
          onChange={(e) => setNotes(e.target.value)}
          placeholder="Ceritakan singkat konsep, jumlah jam liputan, atau pertanyaan Anda..."
          className="w-full rounded-xl border border-white/15 bg-canvas px-4 py-3 text-sm text-ink placeholder:text-ink-muted focus:border-gold focus:outline-none focus:ring-1 focus:ring-gold"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-gold px-6 py-3.5 text-sm font-semibold text-canvas hover:bg-gold-hover transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-gold"
      >
        <MessageCircle className="h-4 w-4" aria-hidden="true" />
        <span>Kirim Konsultasi via WhatsApp</span>
      </button>
    </form>
  );
}
