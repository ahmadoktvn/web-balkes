import { defineField, defineType } from "sanity";

export const testimonialType = defineType({
  name: "testimonial",
  title: "Testimoni Klien",
  type: "document",
  fields: [
    defineField({ name: "clientName", title: "Nama Klien", type: "string", validation: (r) => r.required() }),
    defineField({ name: "eventType", title: "Jenis Acara / Layanan", type: "string" }),
    defineField({ name: "quote", title: "Ulasan", type: "text", rows: 3, validation: (r) => r.required() }),
    defineField({ name: "rating", title: "Rating (1-5)", type: "number", initialValue: 5 }),
  ],
});
