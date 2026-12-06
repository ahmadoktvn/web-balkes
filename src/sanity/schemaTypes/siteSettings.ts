import { defineArrayMember, defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Pengaturan Situs",
  type: "document",
  fields: [
    defineField({ name: "brandName", title: "Nama Brand", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "logo",
      title: "Logo Brand (Navbar & Default Favicon)",
      description: "Ditampilkan di sebelah judul pada Navbar dan menjadi fallback ikon tab browser.",
      type: "image",
      options: { hotspot: true },
    }),
    defineField({
      name: "favicon",
      title: "Favicon Tab Browser (Opsional)",
      description: "Ikon kecil khusus di tab browser. Jika kosong, otomatis memakai Logo Brand.",
      type: "image",
    }),
    defineField({
      name: "taglineRich",
      title: "Tagline Hero (Bold = Kuning)",
      description:
        "Blok kata tertentu lalu klik Bold (B / Ctrl+B) agar tampil berwarna kuning emas di Hero.",
      type: "array",
      of: [
        defineArrayMember({
          type: "block",
          styles: [{ title: "Normal", value: "normal" }],
          lists: [],
          marks: {
            decorators: [{ title: "Highlight Kuning (Bold)", value: "strong" }],
            annotations: [],
          },
        }),
      ],
    }),
    defineField({ name: "description", title: "Deskripsi Singkat", type: "text", rows: 3 }),
    defineField({ name: "whatsappNumber", title: "Nomor WhatsApp (628...)", type: "string" }),
    defineField({ name: "instagramUrl", title: "Link Instagram", type: "url" }),
    defineField({ name: "tiktokUrl", title: "Link TikTok", type: "url" }),
    defineField({ name: "yearbookPortalUrl", title: "Link Portal Balkes Yearbook", type: "url" }),
    defineField({ name: "serviceArea", title: "Area Layanan", type: "string" }),
    defineField({ name: "address", title: "Alamat Studio", type: "string" }),
    defineField({ name: "operatingHours", title: "Jam Operasional", type: "string" }),
    defineField({ name: "email", title: "Email Resmi", type: "string" }),
  ],
});
