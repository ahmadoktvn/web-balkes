import { defineArrayMember, defineField, defineType } from "sanity";

export const serviceType = defineType({
  name: "service",
  title: "Layanan & Paket",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Nama Layanan", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "slug",
      title: "Slug URL",
      type: "slug",
      options: { source: "title", maxLength: 96 },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "category",
      title: "Kategori",
      type: "string",
      options: {
        list: [
          { title: "Fotografi", value: "foto" },
          { title: "Videografi", value: "video" },
          { title: "Yearbook", value: "yearbook" },
        ],
      },
      initialValue: "foto",
    }),
    defineField({ name: "shortDescription", title: "Deskripsi Singkat", type: "string" }),
    defineField({ name: "fullDescription", title: "Deskripsi Lengkap", type: "text", rows: 4 }),
    defineField({ name: "startingPrice", title: "Harga Mulai (contoh: Rp 1.500.000)", type: "string" }),
    defineField({
      name: "coverImage",
      title: "Foto Sampul",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text (SEO)", type: "string" }),
      ],
    }),
    defineField({
      name: "packages",
      title: "Daftar Paket",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Nama Paket", type: "string" }),
            defineField({ name: "priceLabel", title: "Harga", type: "string" }),
            defineField({ name: "duration", title: "Durasi / Sesi", type: "string" }),
            defineField({ name: "isPopular", title: "Paket Populer?", type: "boolean", initialValue: false }),
            defineField({
              name: "deliverables",
              title: "Yang Didapat (Deliverables)",
              type: "array",
              of: [{ type: "string" }],
            }),
          ],
        }),
      ],
    }),
    defineField({ name: "order", title: "Urutan Tampil", type: "number", initialValue: 1 }),
  ],
});
