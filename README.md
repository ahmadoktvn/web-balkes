# Balkes Visual — Website Resmi & CMS Portofolio

Website resmi **Balkes Visual** (jasa fotografi, videografi, dan dokumentasi sinematik) yang dibangun secara dinamis, modern, dan SEO-friendly.

## Tech Stack
- **Framework:** Next.js 16 (App Router, TypeScript)
- **Styling:** Tailwind CSS v4 + Lucide Icons
- **CMS & Media Storage:** Sanity CMS (`/studio`) + Sanity Image CDN
- **SEO:** Dynamic Metadata API, `sitemap.xml`, `robots.txt`, dan Schema `JSON-LD` (`PhotographyBusiness`)

---

## Struktur Halaman & Fitur
- `/` — Beranda (Hero sinematik, keunggulan, layanan unggulan, portofolio *Editorial Bento Grid*, alur booking 5 langkah, testimoni, dan FAQ)
- `/layanan` & `/layanan/[slug]` — Katalog kategori layanan beserta rincian paket harga, *deliverables*, dan tombol booking WhatsApp otomatis
- `/portofolio` — Galeri foto & video dengan filter kategori interaktif dan Lightbox preview
- `/tentang-kami` — Profil studio, alur kerja tim, area layanan, dan testimoni klien
- `/booking` — Formulir reservasi & konsultasi gratis yang terformat langsung ke WhatsApp resmi
- `/studio` — Dashboard **Sanity Studio** untuk mengelola konten, harga paket, dan upload foto/video secara dinamis

*(Acuan desain UI/UX lengkap tersedia di [UI_GUIDE.md](./UI_GUIDE.md)).*

---

## Menjalankan Secara Lokal

1. **Instal dependensi:**
   ```bash
   npm install
   ```

2. **Siapkan environment variables:**
   Salin `.env.example` menjadi `.env.local`, lalu isi nilai Sanity Project ID Anda:
   ```env
   NEXT_PUBLIC_SITE_URL=http://localhost:3000
   NEXT_PUBLIC_SANITY_PROJECT_ID=your_project_id
   NEXT_PUBLIC_SANITY_DATASET=production
   NEXT_PUBLIC_SANITY_API_VERSION=2025-01-01
   ```
   > Selama konten di Sanity belum diisi/di-Publish, website tetap menampilkan data fallback lokal agar halaman tetap rapi saat preview.

3. **Jalankan server development:**
   ```bash
   npm run dev
   ```
   Buka `http://localhost:3000` untuk melihat website, dan `http://localhost:3000/studio` untuk membuka CMS.

---

## Deploy ke Production (Vercel / Netlify)

1. Push repository ini ke GitHub (file `.env` dan `.env.local` sudah otomatis di-ignore di `.gitignore`).
2. Hubungkan repository ke **Vercel** atau **Netlify**, lalu isi **Environment Variables**:
   - `NEXT_PUBLIC_SANITY_PROJECT_ID`
   - `NEXT_PUBLIC_SANITY_DATASET=production`
   - `NEXT_PUBLIC_SITE_URL=https://domain-live-anda.vercel.app` (tanpa `/` di akhir)
3. Di [sanity.io/manage](https://www.sanity.io/manage) → **API → CORS Origins**, tambahkan URL live Anda dan centang **Allow credentials** agar `/studio` dapat login dan upload aset.
4. Undang pemilik/admin di tab **Members** pada dashboard Sanity agar dapat mengakses `/studio`.
