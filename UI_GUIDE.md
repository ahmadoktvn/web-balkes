# Panduan Desain UI/UX & Arsitektur Tampilan — Balkes Visual

Dokumen ini menjadi acuan resmi untuk perancangan ulang website publik **Balkes Visual** menggunakan **Next.js (App Router) + Tailwind CSS + Sanity CMS**. Panduan ini disusun untuk memperbaiki seluruh kendala pada versi statis sebelumnya (kontras teks, responsivitas mobile, inkonsistensi layout, aset media, dan struktur SEO) agar website tampil **elegan, profesional, dinamis, dan SEO-friendly**.

---

## 1. Identitas Visual & Prinsip Desain

### 1.1 Karakter Brand
- **Nuansa:** Sinematik, Elegan, Hangat, Profesional, dan Terpercaya.
- **Target Audiens:** Pasangan (Wedding & Pre-Wedding), Penyelenggara Acara (Event), UMKM/Brand (Food, Product, Beauty), Keluarga, serta Sekolah/Panitia (Yearbook).

### 1.2 Prinsip Utama Perbaikan UI
1. **Kontras Tinggi & Keterbacaan Utama:** Tidak boleh ada teks gelap di atas latar gelap atau teks abu-abu pudar di atas latar putih. Setiap teks di atas foto **wajib** memakai lapisan gelap (*gradient scrim*).
2. **Mobile-First & Zero Horizontal Scroll:** Seluruh section harus rapi pada layar `360px–375px` tanpa scrollbar horizontal.
3. **Hierarki Informasi Jelas:** Setiap halaman hanya memiliki **1 `<h1>` utama**, diikuti `<h2>` dan `<h3>` yang terstruktur.
4. **Media Ringan & Tajam:** Foto disajikan dalam format **WebP/AVIF** dengan rasio aspek terkunci agar tidak gepeng atau menyebabkan *layout shift* (CLS).

---

## 2. Design Tokens (Sistem Warna, Tipografi & Spacing)

### 2.1 Palet Warna (*Color System*)
Menggunakan tema **Dark Luxury Editorial** dengan aksen **Warm Gold** agar selaras dengan identitas Balkes Visual namun jauh lebih modern dan nyaman dibaca.

| Token | Nama | Kode Hex | Penggunaan Utama |
| :--- | :--- | :--- | :--- |
| `bg-canvas` | Obsidian Black | `#0B0B0D` | Latar belakang utama halaman |
| `bg-surface` | Charcoal Card | `#141418` | Latar kartu layanan, paket, testimoni |
| `bg-elevated` | Graphite Elevated | `#1E1E24` | Hover card, modal, dropdown mobile |
| `bg-light` | Warm Ivory | `#F8F7F4` | Opsional untuk section kontras terang (dengan teks `#111827`) |
| `accent-primary` | Balkes Gold | `#EAB308` | Tombol CTA utama, highlight angka/badge, ikon aksen |
| `accent-hover` | Deep Amber | `#CA8A04` | State hover tombol utama |
| `accent-soft` | Gold Tint | `rgba(234, 179, 8, 0.12)` | Background badge kategori & tag aktif |
| `text-primary` | Crisp White | `#F9FAFB` | Judul & teks utama di latar gelap |
| `text-secondary` | Cool Zinc | `#A1A1AA` | Deskripsi paragraf & subjudul di latar gelap |
| `text-muted` | Muted Gray | `#71717A` | Caption, label meta, copyright |
| `border-subtle` | Hairline White | `rgba(255, 255, 255, 0.10)` | Garis tepi kartu, navbar, dan pemisah section |
| `whatsapp` | WA Green | `#16A34A` | Tombol khusus aksi cepat WhatsApp (opsional/ikon) |

> **Aturan Kontras:** Minimal rasio kontras `4.5:1` untuk teks normal dan `3:1` untuk teks besar. Jangan gunakan teks `#000000` di atas `#0B0B0D` atau `#D4D4D8` di atas `#FFFFFF`.

---

### 2.2 Tipografi (*Typography Scale*)
Memuat font melalui `next/font/google` agar bebas *flicker* dan optimal secara performa:

- **Display / Heading Font:** `Cormorant Garamond` (weight `600`, `700`) — Memberikan kesan editorial, mewah, dan artistik khas studio fotografi.
- **Body & UI Font:** `Plus Jakarta Sans` (weight `400`, `500`, `600`, `700`) — Sangat bersih untuk paragraf, tombol, label harga, dan tampilan mobile.
- **Brand Wordmark (Opsional):** `Grey Qo` hanya untuk aksen tanda tangan/logo teks (tidak dipakai untuk isi paragraf atau judul section).

| Elemen | Desktop | Mobile | Line Height | Weight & Font |
| :--- | :--- | :--- | :--- | :--- |
| **Hero Title (`<h1>`)** | `56px` (`text-6xl`) | `36px` (`text-4xl`) | `1.1` | `Cormorant Garamond` Bold |
| **Page Title (`<h1>` subpage)** | `48px` (`text-5xl`) | `32px` (`text-3xl`) | `1.15` | `Cormorant Garamond` Bold |
| **Section Heading (`<h2>`)** | `36px` (`text-4xl`) | `28px` (`text-2xl`) | `1.2` | `Cormorant Garamond` SemiBold |
| **Card Title (`<h3>`)** | `22px` (`text-xl`) | `18px` (`text-lg`) | `1.3` | `Plus Jakarta Sans` SemiBold |
| **Body Lead** | `18px` (`text-lg`) | `16px` (`text-base`) | `1.6` | `Plus Jakarta Sans` Regular |
| **Body Default** | `16px` (`text-base`) | `14px`–`15px` | `1.65` | `Plus Jakarta Sans` Regular |
| **Caption / Badge** | `12px` (`text-xs`) | `12px` (`text-xs`) | `1.4` | `Plus Jakarta Sans` Medium (uppercase tracking) |

---

### 2.3 Layout, Container & Spacing
- **Container Utama:** `max-w-7xl mx-auto px-4 sm:px-6 lg:px-8`
- **Jarak Antar Section:** `py-16 md:py-24` (konsisten di semua halaman—menghilangkan jarak kosong berlebih seperti antara Portofolio dan Cara Booking di versi lama).
- **Grid Gap:** `gap-6 lg:gap-8`
- **Border Radius:**
  - Kartu besar & gambar portofolio: `rounded-2xl` (`16px`)
  - Tombol CTA utama: `rounded-full` (`9999px`) atau `rounded-xl` (`12px`)
  - Input form & badge: `rounded-xl` / `rounded-full`
- **Aturan Anti-Overflow:** Root `<body>` menggunakan `overflow-x-hidden`, tidak memakai margin negatif di luar container.

---

## 3. Spesifikasi Komponen Global

### 3.1 Navbar (Sticky Header)
- **Tinggi:** `72px` (`h-18`) desktop & mobile.
- **Tampilan:** Fixed top, transparan gelap saat di paling atas hero, berubah menjadi `bg-[#0B0B0D]/85 backdrop-blur-md border-b border-white/10` saat di-scroll.
- **Navigasi Kiri:** Logo Balkes Visual (selalu mengarah ke `/`, **bukan** `#carouselExampleCaptions`).
- **Navigasi Tengah (Desktop):**
  - `Home` (`/`)
  - `Layanan` (`/layanan`)
  - `Portofolio` (`/portofolio`)
  - `Tentang Kami` (`/tentang-kami`)
  - `Yearbook` (tautan ke portal Django Balkes Yearbook dengan ikon eksternal kecil/badge)
- **Navigasi Kanan:** Tombol CTA `Booking Sekarang` (`/booking` atau modal/WhatsApp).
- **Menu Mobile (`< 768px`):**
  - Hamburger button dengan `aria-label="Buka menu navigasi"`.
  - Panel menu terbuka dengan **latar solid `#0B0B0D`** (bukan transparan!), padding lega, dan tombol CTA besar di bagian bawah.
- **Padding Konten Subhalaman:** Setiap halaman selain hero full-bleed wajib memiliki `pt-28 md:pt-32` agar judul halaman tidak tertutup navbar.

### 3.2 Tombol (*Buttons*)
- **Primary Button:** Latar `#EAB308`, teks `#0B0B0D` (`font-semibold`), hover `#CA8A04`, transisi halus `transition-all`.
- **Secondary / Outline Button:** Border `border-white/25`, teks `#F9FAFB`, hover `bg-white/10 border-white/50`.
- **Ghost Link:** Teks `#EAB308` dengan ikon panah `→` yang bergeser saat hover.

### 3.3 Kartu (*Cards*)
1. **Service Card:**
   - Rasio gambar `aspect-[4/5]` atau `aspect-[4/3]`.
   - **Wajib Gradient Scrim:** `bg-gradient-to-t from-[#0B0B0D] via-[#0B0B0D]/40 to-transparent` di atas gambar.
   - Isi di bawah: Kategori badge, Nama Layanan (`<h3>`), 1 baris deskripsi singkat, kisaran harga (*Mulai Rp ...*), dan indikator *Lihat Paket →*.
2. **Portfolio Card:**
   - Foto `object-cover` dengan efek zoom halus saat hover (`group-hover:scale-105 duration-500`).
   - Overlay judul proyek & kategori muncul halus saat hover (atau terlihat rapi di bawah kartu pada mobile).
   - Untuk video: Tampilkan **gambar poster thumbnail** + tombol ikon *Play* di tengah; video hanya dimuat/diputar saat diklik.
3. **Booking Step Card (*Cara Booking*):**
   - Semua kartu memakai `h-full flex flex-col` sehingga **tinggi seragam**.
   - Layout desktop: Grid `grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4` (atau 3 di atas + 2 di bawah agar lebar kartu cukup dan **tidak ada kata terpotong**).
   - Berisi: Nomor langkah (`01`–`05` berwarna emas), ikon bersih (`Lucide Icons`), judul singkat, dan 2–3 baris keterangan.

### 3.4 Footer
- **Layout:** Grid 4 kolom di desktop (`Brand Info`, `Navigasi`, `Layanan Populer`, `Kontak & Sosial Media`), stack rapi di mobile.
- **Sosial Media:** Ikon Instagram (`@balkesvis.id`), TikTok (akun resmi brand), dan WhatsApp wajib memiliki `aria-label` dan `target="_blank" rel="noopener noreferrer"`.
- **Copyright Dinamis:** Otomatis menampilkan tahun berjalan (`© {new Date().getFullYear()} Balkes Visual. All rights reserved.`).

---

## 4. Blueprint & Wireframe per Halaman

### 4.1 Homepage (`/`)
Urutan section dari atas ke bawah:
1. **Hero Section (`min-h-[88vh]`):**
   - Background foto/video sinematik terbaik (tanpa watermark, orientasi benar) + overlay gelap `bg-black/55`.
   - Badge kecil: `Studio Fotografi & Videografi Profesional`
   - `<h1>`: *"Abadikan Setiap Momen Berharga dengan Sentuhan Sinematik"*
   - Subheadline singkat (maks. 2 baris) menjelaskan fokus layanan + area operasional.
   - 2 CTA: `Konsultasi & Booking` (Primary) + `Lihat Portofolio` (Outline).
2. **Keunggulan (*Kenapa Balkes Visual?*):**
   - 3 atau 4 kartu sejajar (`Kualitas Sinematik`, `Tim Berpengalaman`, `Proses Cepat & Terstruktur`, `Hasil Siap Cetak & Digital`).
3. **Layanan Unggulan:**
   - Grid 3 kolom (6 layanan utama: *Wedding, Pre-Wedding, Event, Food & Product, Beauty, Family*).
   - Tombol `"Lihat Semua Layanan & Harga"` menuju `/layanan`.
4. **Portofolio Pilihan:**
   - Galeri kurasi 6–8 foto terbaik + 1–2 showreel video.
   - Tombol `"Jelajahi Galeri Lengkap"` menuju `/portofolio`.
5. **Cara Booking (5 Langkah):**
   - `01. Pilih Layanan` → `02. Konsultasi & Cek Jadwal` → `03. Pembayaran DP` → `04. Pemotretan & Editing` → `05. Pengiriman Hasil`.
   - Dilengkapi tombol CTA `"Mulai Booking Sekarang"`.
6. **Testimoni Klien & FAQ:**
   - 3 kartu testimoni klien + 4–5 pertanyaan FAQ (*Accordion*) seputar lama pengerjaan, revisi, dan sistem DP.
7. **Final CTA Banner:**
   - Kotak highlight dengan tombol langsung ke WhatsApp & `/booking`.

---

### 4.2 Halaman Layanan (`/layanan` & `/layanan/[slug]`)
- **Halaman `/layanan`:**
  - Header (`<h1>`): *"Layanan Fotografi & Videografi"* + deskripsi singkat.
  - Grid kategori layanan (dengan opsi tab filter: *Semua / Foto / Video / Yearbook*).
  - Banner khusus **Balkes Yearbook** yang mengarahkan sekolah/panitia ke layanan yearbook atau portal Django Yearbook.
- **Halaman Detail `/layanan/[slug]` (contoh: `/layanan/wedding`):**
  - Breadcrumb (`Home / Layanan / Wedding`).
  - Penjelasan layanan + daftar yang didapat (*What's Included*).
  - **Tabel/Kartu Paket Harga (2–3 Tier: Basic, Standard, Exclusive):**
    - Nama paket, harga (atau *"Mulai dari Rp..."*), daftar deliverable dengan ikon centang, dan tombol **"Pilih Paket Ini"** (otomatis membuka WhatsApp dengan template pesan berisi nama layanan & paket).
  - Mini galeri portofolio khusus kategori tersebut.

---

### 4.3 Halaman Portofolio (`/portofolio` & `/portofolio/[slug]`)
- Header (`<h1>`): *"Galeri Karya Balkes Visual"*.
- **Filter Bar Sticky/Rapi:** Tombol pill (`Semua`, `Wedding`, `Pre-Wedding`, `Event`, `Food & Product`, `Beauty`, `Family`, `Video`).
- **Grid Galeri:**
  - Desktop 3 kolom (`grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6`).
  - Klik foto membuka **Lightbox Modal** (tombol Next/Prev, Close, nama proyek & kategori).
- **Section Videografi:**
  - Grid video `aspect-video` dengan thumbnail poster + modal player agar halaman tidak berat saat dibuka.

---

### 4.4 Halaman Tentang Kami (`/tentang-kami`)
- Header (`<h1>`): *"Tentang Balkes Visual"*.
- **Profil & Filosofi Studio:** Layout 2 kolom (Foto tim/behind-the-scenes di kiri, narasi bersih di kanan — teks putih `#F9FAFB` di atas latar `#0B0B0D`).
- **Sejarah & Perjalanan:** Timeline singkat berdiri dan berkembangnya Balkes Visual (copywriting bersih tanpa typo).
- **Area Layanan & Kontak Resmi:** Daftar kota yang dilayani, alamat/studio, jam operasional, dan tautan media sosial.
- **Testimoni Lengkap:** Daftar ulasan klien.

---

### 4.5 Halaman Booking (`/booking`)
- Layout 2 kolom di desktop:
  - **Kiri (Info & Kontak Cepat):** Jam operasional, nomor WhatsApp resmi, catatan sistem DP & konsultasi gratis.
  - **Kanan (Form Booking Interaktif):**
    - Nama Lengkap
    - Nomor WhatsApp
    - Pilih Layanan (dropdown dinamis dari CMS)
    - Pilih Paket (opsional)
    - Tanggal & Lokasi Acara
    - Catatan Tambahan
    - Tombol Submit: **"Kirim Konsultasi via WhatsApp"** (otomatis menyusun pesan rapi dan membuka `wa.me/...`).

---

## 5. Checklist Teknis UI, SEO & Aksesibilitas

- [ ] `<html lang="id">` terpasang di root layout.
- [ ] Setiap halaman dan rute dinamis (`/layanan/[slug]`, `/portofolio/[slug]`) memiliki `title`, `meta description`, dan `og:image` unik via `generateMetadata`.
- [ ] Hanya ada **1 `<h1>`** per halaman, tidak ada tag heading kosong.
- [ ] Seluruh gambar memakai `next/image` (format WebP/AVIF, atribut `alt` deskriptif, tanpa watermark pihak ketiga, orientasi foto benar).
- [ ] Tidak ada horizontal scroll di layar `375px` (`iPhone SE/13 mini`) maupun `1440px` desktop.
- [ ] Semua tombol/link ikon memiliki `aria-label` dan `focus-visible` ring berwarna emas (`#EAB308`).
- [ ] Tersedia `sitemap.xml`, `robots.txt`, dan Schema `JSON-LD` (`PhotographyBusiness`).
