import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Pengaturan Situs",
  type: "document",
  fields: [
    defineField({ name: "brandName", title: "Nama Brand", type: "string", validation: (r) => r.required() }),
    defineField({ name: "tagline", title: "Tagline Hero", type: "string" }),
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
