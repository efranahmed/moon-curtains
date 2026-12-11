import { defineField, defineType } from "sanity";

// A curtain/blind category, e.g. "Wave Curtains" → /collections/wave-curtains
export const category = defineType({
  name: "category",
  title: "Category",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required().max(60) }),
    defineField({
      name: "slug",
      title: "Page address (slug)",
      type: "slug",
      description: "Used in the URL. Click Generate after typing the name.",
      options: { source: "name", maxLength: 60 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "description", title: "Short description", type: "text", rows: 3, validation: (r) => r.max(300) }),
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the photo (for Google)", type: "string", validation: (r) => r.required() })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "order", title: "Order in lists", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "name", media: "image" } },
});
