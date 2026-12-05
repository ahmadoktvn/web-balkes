import { defineField, defineType } from "sanity";

export const portfolioItemType = defineType({
  name: "portfolioItem",
  title: "Portofolio",
  type: "document",
  fields: [
    defineField({ name: "title", title: "Judul Proyek", type: "string", validation: (r) => r.required() }),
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
          "Wedding",
          "Pre-Wedding",
          "Event",
          "Food & Product",
          "Beauty",
          "Family",
          "Yearbook",
        ],
      },
      validation: (r) => r.required(),
    }),
    defineField({
      name: "mediaType",
      title: "Tipe Media",
      type: "string",
      options: {
        list: [
          { title: "Foto", value: "photo" },
          { title: "Video", value: "video" },
        ],
      },
      initialValue: "photo",
    }),
    defineField({
      name: "image",
      title: "Foto / Poster Video",
      type: "image",
      options: { hotspot: true },
      fields: [
        defineField({ name: "alt", title: "Alt Text (SEO)", type: "string" }),
      ],
    }),
    defineField({ name: "videoUrl", title: "URL Video (YouTube/Vimeo/MP4)", type: "url" }),
    defineField({ name: "clientName", title: "Nama Klien", type: "string" }),
    defineField({ name: "location", title: "Lokasi", type: "string" }),
    defineField({ name: "description", title: "Deskripsi Proyek", type: "text", rows: 3 }),
    defineField({ name: "featured", title: "Tampilkan di Homepage?", type: "boolean", initialValue: false }),
  ],
});
