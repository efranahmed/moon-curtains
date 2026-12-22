import { defineField, defineType } from "sanity";

// A real installation photo for /gallery (and the home page when "featured").
export const galleryItem = defineType({
  name: "galleryItem",
  title: "Gallery photo",
  type: "document",
  fields: [
    defineField({
      name: "image",
      title: "Photo",
      type: "image",
      options: { hotspot: true },
      fields: [defineField({ name: "alt", title: "Describe the photo (for Google)", type: "string", validation: (r) => r.required().max(160) })],
      validation: (r) => r.required(),
    }),
    defineField({ name: "caption", title: "Short caption", type: "string", description: "e.g. Linen wave curtains, villa in Al Barsha", validation: (r) => r.required().max(60) }),
    defineField({ name: "featured", title: "Show on the home page", type: "boolean", initialValue: false }),
    defineField({ name: "order", title: "Order", type: "number", description: "Lower numbers show first." }),
  ],
  orderings: [{ title: "Order", name: "orderAsc", by: [{ field: "order", direction: "asc" }] }],
  preview: { select: { title: "caption", media: "image" } },
});
