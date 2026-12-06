import type {
  FaqItem,
  PortfolioItem,
  Service,
  SiteSettings,
  Testimonial,
} from "./types";

export const fallbackSiteSettings: SiteSettings = {
  brandName: "Balkes Visual",
  taglineRich: [
    {
      _type: "block",
      children: [
        { _type: "span", text: "Abadikan Setiap Momen ", marks: [] },
        { _type: "span", text: "Berharga", marks: ["strong"] },
        { _type: "span", text: " dengan Sentuhan Sinematik", marks: [] },
      ],
    },
  ],
  description:
    "Studio jasa fotografi dan videografi profesional untuk Wedding, Pre-Wedding, Event, Food & Product, Beauty, Family, dan Yearbook sekolah.",
  whatsappNumber: "6288218631220",
  instagramUrl: "https://www.instagram.com/balkesvis.id",
  tiktokUrl: "https://www.tiktok.com/@balkesvis.id",
  yearbookPortalUrl: "https://yearbook.balkesvisual.com",
  serviceArea: "Jabodetabek, Jawa Barat & Seluruh Indonesia",
  address: "Studio Balkes Visual, Indonesia",
  operatingHours: "Senin – Minggu, 08.00 – 21.00 WIB",
  email: "halo@balkesvisual.com",
};

export const fallbackServices: Service[] = [
  {
    id: "srv-wedding",
    title: "Wedding Photography & Cinema",
    slug: "wedding",
    category: "foto",
    shortDescription:
      "Dokumentasi akad hingga resepsi dengan pendekatan candid, editorial, dan video sinematik.",
    fullDescription:
      "Kami mengabadikan setiap detail sakral dan momen emosional pernikahan Anda mulai dari persiapan, akad/pemberkatan, hingga resepsi dengan tim fotografer dan videografer berpengalaman.",
    startingPrice: "Rp 3.500.000",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Layanan foto dan video wedding profesional oleh Balkes Visual",
    packages: [
      {
        name: "Paket Akad / Intimate",
        priceLabel: "Rp 3.500.000",
        duration: "4 Jam Liputan",
        deliverables: [
          "1 Fotografer Utama + 1 Asisten",
          "80+ Foto Edit Tone Premium",
          "Semua File Mentah (Google Drive)",
          "1 Album Kolase Eksklusif",
        ],
      },
      {
        name: "Paket Full Day Cinema",
        priceLabel: "Rp 6.500.000",
        duration: "8–10 Jam Liputan",
        isPopular: true,
        deliverables: [
          "2 Fotografer + 1 Videografer",
          "150+ Foto Edit Tone Editorial",
          "Video Highlight Sinematik (3–5 Menit)",
          "1 Album Magnetik + Flashdisk Box",
        ],
      },
      {
        name: "Paket Exclusive Royal",
        priceLabel: "Rp 9.500.000",
        duration: "Full Day + Same Day Edit",
        deliverables: [
          "2 Fotografer + 2 Videografer + Drone",
          "250+ Foto Edit + Cetak 16R Frame",
          "Video Full Dokumentasi + Teaser IG Reels",
          "Album Eksklusif Hardcover & Box Kayu",
        ],
      },
    ],
  },
  {
    id: "srv-prewedding",
    title: "Pre-Wedding Session",
    slug: "pre-wedding",
    category: "foto",
    shortDescription:
      "Sesi foto konsep indoor maupun outdoor dengan arahan gaya natural dan mood sinematik.",
    fullDescription:
      "Wujudkan konsep foto pre-wedding impian Anda—mulai dari gaya minimalis studio, alam terbuka, hingga tema editorial kota dengan arahan pose yang nyaman.",
    startingPrice: "Rp 1.800.000",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Sesi foto pre-wedding outdoor oleh Balkes Visual",
    packages: [
      {
        name: "Paket Casual Outdoor",
        priceLabel: "Rp 1.800.000",
        duration: "3 Jam Sesi (1 Lokasi)",
        deliverables: [
          "1 Fotografer + Pengarah Gaya",
          "40 Foto Edit Resolusi Tinggi",
          "Semua File Original via Cloud",
        ],
      },
      {
        name: "Paket Concept & Reel",
        priceLabel: "Rp 3.200.000",
        duration: "6 Jam Sesi (2 Lokasi)",
        isPopular: true,
        deliverables: [
          "1 Fotografer + 1 Videografer",
          "75 Foto Edit + 2 Cetak 16R Frame",
          "Video Teaser Pre-Wedding (1 Menit)",
        ],
      },
    ],
  },
  {
    id: "srv-event",
    title: "Event & Corporate",
    slug: "event",
    category: "foto",
    shortDescription:
      "Liputan seminar, konser, gathering perusahaan, wisuda, hingga peluncuran produk.",
    fullDescription:
      "Dokumentasi acara yang sigap menangkap pembicara, interaksi audiens, suasana panggung, dan detail branding untuk kebutuhan publikasi maupun arsip perusahaan.",
    startingPrice: "Rp 1.500.000",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Dokumentasi foto dan video event oleh Balkes Visual",
    packages: [
      {
        name: "Paket Half Day Event",
        priceLabel: "Rp 1.500.000",
        duration: "4 Jam Liputan",
        deliverables: [
          "1 Fotografer Profesional",
          "100+ Foto Edit Siap Publikasi",
          "Pengiriman Cepat H+1 (Preview)",
        ],
      },
      {
        name: "Paket Corporate Full",
        priceLabel: "Rp 3.800.000",
        duration: "8 Jam Liputan",
        isPopular: true,
        deliverables: [
          "2 Fotografer + 1 Videografer",
          "Video Aftermovie (2–3 Menit)",
          "Seluruh Dokumentasi Siap Media Sosial",
        ],
      },
    ],
  },
  {
    id: "srv-food-product",
    title: "Food & Product Photography",
    slug: "food-product",
    category: "foto",
    shortDescription:
      "Foto katalog produk, menu F&B, dan konten komersial yang meningkatkan daya tarik brand.",
    fullDescription:
      "Tingkatkan konversi penjualan bisnis kuliner, fashion, dan UMKM Anda dengan tata cahaya studio profesional, styling properti yang tepat, dan retouching tajam.",
    startingPrice: "Rp 850.000",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Foto komersial makanan dan produk oleh Balkes Visual",
    packages: [
      {
        name: "Paket UMKM Starter",
        priceLabel: "Rp 850.000",
        duration: "Maks. 10 SKU / Menu",
        deliverables: [
          "20 Foto Edit High-Resolution",
          "Basic Food/Product Styling",
          "Siap Pakai untuk Marketplace & IG",
        ],
      },
      {
        name: "Paket Brand Campaign",
        priceLabel: "Rp 2.200.000",
        duration: "Maks. 25 SKU / Menu",
        isPopular: true,
        deliverables: [
          "50+ Foto Konsep & Katalog",
          "1 Video Short Reels Produk (30 Detik)",
          "Creative Direction & Properti Studio",
        ],
      },
    ],
  },
  {
    id: "srv-beauty-family",
    title: "Beauty & Family Portrait",
    slug: "beauty-family",
    category: "foto",
    shortDescription:
      "Potret studio untuk personal branding, beauty lookbook, wisuda, maupun keluarga.",
    fullDescription:
      "Sesi potret eksklusif dengan pencahayaan studio lembut yang menonjolkan karakter wajah, detail riasan, dan kehangatan momen bersama keluarga.",
    startingPrice: "Rp 750.000",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Sesi foto beauty dan keluarga oleh Balkes Visual",
    packages: [
      {
        name: "Paket Portrait Studio",
        priceLabel: "Rp 750.000",
        duration: "90 Menit Sesi",
        deliverables: [
          "25 Foto Retouching Halus",
          "Maksimal 2 Ganti Kostum",
          "Semua File Pilihan via Google Drive",
        ],
      },
      {
        name: "Paket Family Signature",
        priceLabel: "Rp 1.450.000",
        duration: "2 Jam Sesi",
        isPopular: true,
        deliverables: [
          "40 Foto Edit + 1 Cetak 16R Frame",
          "Hingga 8 Anggota Keluarga",
          "Bebas Pilih Konsep Latar",
        ],
      },
    ],
  },
  {
    id: "srv-yearbook",
    title: "Balkes Yearbook & Dokumenter",
    slug: "yearbook",
    category: "yearbook",
    shortDescription:
      "Produksi foto, video catatan akhir sekolah, hingga sistem portal digital Balkes Yearbook.",
    fullDescription:
      "Solusi lengkap buku tahunan sekolah dan angkatan: mulai dari pemotretan tematik tiap kelas, video dokumenter catatan akhir sekolah, hingga pengelolaan data siswa lewat platform Balkes Yearbook.",
    startingPrice: "Custom / Per Siswa",
    coverImage: "/images/card-editorial.svg",
    coverAlt: "Layanan foto dan video yearbook sekolah oleh Balkes Visual",
    packages: [
      {
        name: "Paket Dokumentasi Sekolah",
        priceLabel: "Hubungi Kami",
        duration: "Sesuai Jumlah Kelas",
        isPopular: true,
        deliverables: [
          "Sesi Foto Konsep per Kelas & Ekskul",
          "Video Catatan Akhir Sekolah (Sinematik)",
          "Akses Portal Digital Balkes Yearbook",
        ],
      },
    ],
  },
];

export const fallbackPortfolio: PortfolioItem[] = [
  {
    id: "pf-1",
    title: "Akad & Resepsi Intimate — Raka & Nadia",
    slug: "wedding-raka-nadia",
    category: "Wedding",
    mediaType: "photo",
    imageUrl: "/images/portfolio-wide.svg",
    imageAlt: "Dokumentasi pernikahan intimate Raka dan Nadia oleh Balkes Visual",
    clientName: "Raka & Nadia",
    location: "Jakarta Selatan",
    description:
      "Liputan penuh suasana hangat pernikahan bernuansa klasik modern dengan pencahayaan natural.",
    featured: true,
  },
  {
    id: "pf-2",
    title: "Golden Hour Pre-Wedding — Dimas & Sinta",
    slug: "prewedding-dimas-sinta",
    category: "Pre-Wedding",
    mediaType: "photo",
    imageUrl: "/images/card-editorial.svg",
    imageAlt: "Sesi foto pre-wedding golden hour Dimas dan Sinta",
    clientName: "Dimas & Sinta",
    location: "Bandung",
    description:
      "Eksplorasi siluet senja dan komposisi editorial di kawasan perbukitan Bandung.",
    featured: true,
  },
  {
    id: "pf-3",
    title: "Commercial Menu & Beverage Shoot",
    slug: "food-artisan-coffee",
    category: "Food & Product",
    mediaType: "photo",
    imageUrl: "/images/portfolio-wide.svg",
    imageAlt: "Foto katalog menu minuman dan makanan komersial",
    clientName: "Kopi Senja Roastery",
    location: "Tangerang",
    description:
      "Pemotretan katalog menu musiman dengan teknik moody lighting untuk kebutuhan media sosial dan billboard.",
    featured: true,
  },
  {
    id: "pf-4",
    title: "Wedding Cinematic Highlight",
    slug: "video-wedding-cinematic",
    category: "Wedding",
    mediaType: "video",
    imageUrl: "/images/hero-studio.svg",
    imageAlt: "Thumbnail video highlight pernikahan sinematik oleh Balkes Visual",
    clientName: "Fajar & Aulia",
    location: "Bogor",
    description:
      "Film pendek pernikahan berdurasi 4 menit yang merangkum janji suci dan kebahagiaan keluarga.",
    featured: true,
  },
  {
    id: "pf-5",
    title: "Beauty Editorial Lookbook",
    slug: "beauty-editorial-lookbook",
    category: "Beauty",
    mediaType: "photo",
    imageUrl: "/images/card-editorial.svg",
    imageAlt: "Foto beauty editorial close-up dengan pencahayaan studio",
    clientName: "Lumina Skincare",
    location: "Jakarta",
    description:
      "Pemotretan beauty close-up yang menonjolkan tekstur kulit alami dan kilau riasan.",
    featured: true,
  },
  {
    id: "pf-6",
    title: "Catatan Akhir Sekolah — SMAN Angkatan",
    slug: "yearbook-catatan-akhir-sekolah",
    category: "Yearbook",
    mediaType: "video",
    imageUrl: "/images/portfolio-wide.svg",
    imageAlt: "Produksi foto dan video catatan akhir sekolah Balkes Yearbook",
    clientName: "Panitia Angkatan",
    location: "Jawa Barat",
    description:
      "Dokumentasi perjalanan masa SMA mulai dari foto tematik kelas hingga film dokumenter perpisahan.",
    featured: true,
  },
];

export const fallbackTestimonials: Testimonial[] = [
  {
    id: "testi-1",
    clientName: "Abuzaedin",
    eventType: "Wedding & Cinema",
    quote:
      "Timnya sangat kooperatif dari awal konsultasi sampai hari-H. Hasil foto dan videonya rapi, warnanya elegan, dan dikirim tepat waktu.",
    rating: 5,
  },
  {
    id: "testi-2",
    clientName: "Kizaedin",
    eventType: "Pre-Wedding Outdoor",
    quote:
      "Awalnya kami kaku saat difoto, tapi fotografernya pandai mengarahkan gaya jadi hasilnya tetap natural dan berkesan.",
    rating: 5,
  },
  {
    id: "testi-3",
    clientName: "Nadia Putri",
    eventType: "Food & Product",
    quote:
      "Foto produk kami langsung terlihat jauh lebih profesional di Instagram dan marketplace. Sangat membantu menaikkan kepercayaan pembeli.",
    rating: 5,
  },
];

export const fallbackFaqs: FaqItem[] = [
  {
    id: "faq-1",
    question: "Berapa lama proses editing hingga hasil foto dan video selesai?",
    answer:
      "Untuk sesi reguler (Product, Beauty, Family, Event) estimasi selesai 3–7 hari kerja. Untuk Wedding dan Pre-Wedding estimasi 14–21 hari kerja, dengan preview foto pilihan dikirim lebih cepat dalam H+2.",
  },
  {
    id: "faq-2",
    question: "Bagaimana sistem pembayaran dan DP untuk mengunci tanggal?",
    answer:
      "Untuk mengunci jadwal pemotretan, cukup melakukan pembayaran DP sebesar 30%–50% dari nilai paket. Pelunasan dilakukan maksimal pada hari-H setelah sesi selesai.",
  },
  {
    id: "faq-3",
    question: "Apakah Balkes Visual melayani pemotretan di luar kota?",
    answer:
      "Ya, kami melayani area Jabodetabek, Jawa Barat, dan siap berangkat ke seluruh Indonesia sesuai kesepakatan jadwal serta akomodasi tim.",
  },
  {
    id: "faq-4",
    question: "Apakah bisa request konsep atau referensi foto sendiri?",
    answer:
      "Tentu saja. Sebelum sesi berlangsung, tim kami akan berdiskusi dengan Anda untuk menyusun moodboard, pilihan warna busana, hingga referensi pose.",
  },
];
