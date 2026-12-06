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
    defineField({
      name: "videoUrl",
      title: "URL Video (YouTube / Instagram / TikTok / MP4)",
      description:
        "Disarankan untuk video panjang (> 1 menit) via YouTube agar tetap ringan.",
      type: "url",
    }),
    defineField({
      name: "videoFile",
      title: "Upload File Video Langsung (.mp4 / .webm)",
      description:
        "Khusus klip pendek/teaser (maksimal 20 MB agar cepat dimuat). Jika diisi, akan diprioritaskan dibanding URL Video.",
      type: "file",
      options: {
        accept: "video/mp4,video/webm",
      },
      validation: (Rule) =>
        Rule.custom(async (value, context) => {
          const ref = (value as { asset?: { _ref?: string } } | undefined)?.asset
            ?._ref;
          if (!ref) return true;
          const client = context.getClient({ apiVersion: "2025-01-01" });
          const size = await client.fetch<number | null>(
            `*[_id == $id][0].size`,
            { id: ref }
          );
          if (typeof size === "number" && size > 20 * 1024 * 1024) {
            return `Ukuran video ${(size / 1024 / 1024).toFixed(1)} MB melebihi batas 20 MB. Kompres video atau gunakan link YouTube.`;
          }
          return true;
        }),
    }),
    defineField({ name: "clientName", title: "Nama Klien", type: "string" }),
    defineField({ name: "location", title: "Lokasi", type: "string" }),
    defineField({ name: "description", title: "Deskripsi Proyek", type: "text", rows: 3 }),
    defineField({ name: "featured", title: "Tampilkan di Homepage?", type: "boolean", initialValue: false }),
  ],
});
