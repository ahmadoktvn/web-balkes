export interface YearbookConcept {
  id: "retro-90s" | "vinyl-record" | "jumanji" | "retro-gaming";
  name: string;
  tagline: string;
  coverBg: string;
  boxBg: string;
  accentHex: string;
  textHex: string;
  badgeText: string;
  outfitRecommendation: string;
  locationRecommendation: string;
  spreadMood: string;
}

export const YEARBOOK_CONCEPTS: YearbookConcept[] = [
  {
    id: "vinyl-record",
    name: "For The Record (Vinyl)",
    tagline: "Piringan hitam, kaset & playlist kenangan",
    coverBg: "#0F0F12",
    boxBg: "#08080A",
    accentHex: "#DC2626",
    textHex: "#F9FAFB",
    badgeText: "Vinyl • Slipcase Playlist",
    outfitRecommendation: "Jaket kulit, band tee, denim gelap, atau gaya indie kasual.",
    locationRecommendation: "Toko piringan hitam, studio musik, atau lorong kota malam.",
    spreadMood: "Estetika album musik, label vinyl merah, dan tracklist angkatan.",
  },
  {
    id: "retro-90s",
    name: "Retro TV Jadul",
    tagline: "Televisi CRT klasik, VHS & nostalgia 90-an",
    coverBg: "#241914",
    boxBg: "#160F0C",
    accentHex: "#F59E0B",
    textHex: "#FEF3C7",
    badgeText: "CRT TV • VHS Edition",
    outfitRecommendation: "Jaket varsity, kaus grafis retro, kacamata tint, dan sneakers.",
    locationRecommendation: "Kantin sekolah, lapangan basket, atau ruang tamu klasik.",
    spreadMood: "Nuansa layar tabung CRT, scanline VHS, dan kolase 90-an.",
  },
  {
    id: "jumanji",
    name: "Jumanji Expedition",
    tagline: "Papan kayu ukir antik, permata zamrud & petualangan rimba",
    coverBg: "#2B1A10",
    boxBg: "#1A0F09",
    accentHex: "#10B981",
    textHex: "#FDE68A",
    badgeText: "Carved Wood • Emerald Relic",
    outfitRecommendation: "Pakaian safari, cargo earth-tone, boots petualang, atau linen hutan.",
    locationRecommendation: "Hutan pinus, kebun raya, air terjun, atau bangunan kayu tua.",
    spreadMood: "Ukiran kayu mahoni, peta ekspedisi kuno, dan kilau permata zamrud.",
  },
  {
    id: "retro-gaming",
    name: "Retro Arcade Gaming",
    tagline: "Layar arcade neon ungu, pixel HUD & tombol 1UP",
    coverBg: "#0D0716",
    boxBg: "#07040C",
    accentHex: "#A855F7",
    textHex: "#F5F3FF",
    badgeText: "Arcade • Purple Neon Edition",
    outfitRecommendation: "Jaket bomber, hoodie oversized, sneakers retro, atau gaya streetwear.",
    locationRecommendation: "Ruang game arcade, studio neon ungu, atau night street.",
    spreadMood: "Grid neon ungu, HUD 1UP pixel, dan tipografi game klasik 80/90-an.",
  },
];

export const COHORT_NAME_SUGGESTIONS = [
  "ANGKATAN 26",
  "GENERASI 26",
  "CLASS OF 26",
  "ALUMNI 26",
  "EDISI 2026",
];

export interface RoadmapPhase {
  step: string;
  title: string;
  duration: string;
  summary: string;
  balkesHandles: string[];
  committeePrepares: string[];
}

export const PRODUCTION_ROADMAP: RoadmapPhase[] = [
  {
    step: "01",
    title: "Setup Portal & Konsep",
    duration: "Minggu 1–2",
    summary:
      "Menentukan tema visual angkatan sekaligus mengaktifkan akun sekolah di Portal Balkes Yearbook.",
    balkesHandles: [
      "Konsultasi moodboard & konsep tiap kelas",
      "Aktivasi ruang angkatan di Portal Balkes Yearbook (Django)",
      "Penyusunan jadwal pemotretan & rundown tim",
    ],
    committeePrepares: [
      "Daftar nama siswa & pembagian kelas",
      "Garis besar tema angkatan yang disepakati",
      "Koordinator per kelas untuk komunikasi lapangan",
    ],
  },
  {
    step: "02",
    title: "Pemotretan & Syuting Film",
    duration: "Minggu 3–6",
    summary:
      "Sesi foto konsep kelas, foto profil siswa, guru, ekstrakurikuler, hingga syuting film Catatan Akhir Sekolah.",
    balkesHandles: [
      "Menurunkan tim fotografer, pengarah gaya & videografer",
      "Peralatan lighting studio portabel & kamera cinema",
      "Pengambilan footage dokumenter untuk video angkatan",
    ],
    committeePrepares: [
      "Izin lokasi & koordinasi waktu pemotretan di sekolah",
      "Kesiapan dresscode sesuai konsep per kelas",
    ],
  },
  {
    step: "03",
    title: "Kurasi Foto di Portal Digital",
    duration: "Minggu 7–9",
    summary:
      "Siswa memilih foto terbaik dan mengisi biodata/pesan kesan langsung melalui Portal Balkes Yearbook—tanpa rekap manual di spreadsheet.",
    balkesHandles: [
      "Upload hasil foto ke Portal Balkes Yearbook",
      "Color grading & retouching foto terpilih",
      "Layouting majalah bespoke sesuai konsep tiap angkatan",
    ],
    committeePrepares: [
      "Mengingatkan siswa mengisi biodata & memilih foto sebelum tenggat",
      "Review final draft layout sebelum naik cetak",
    ],
  },
  {
    step: "04",
    title: "Cetak Premium & Unboxing",
    duration: "Minggu 10–12",
    summary:
      "Proses cetak berkualitas koleksi, perakitan box eksklusif, hingga pengiriman ke sekolah untuk momen malam puncak.",
    balkesHandles: [
      "Quality control cetak, laminasi, dan binding jahit benang",
      "Perakitan slipcase / box custom per siswa",
      "Pengiriman aman & rilis final film Catatan Akhir Sekolah",
    ],
    committeePrepares: [
      "Penerimaan paket & distribusi ke seluruh siswa angkatan",
    ],
  },
];
