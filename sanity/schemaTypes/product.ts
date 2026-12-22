import { defineArrayMember, defineField, defineType } from "sanity";

// Mirrors the Product type in src/types/index.ts.
const rooms = [
  { title: "Living Room", value: "living" },
  { title: "Bedroom", value: "bedroom" },
  { title: "Majlis", value: "majlis" },
  { title: "Office", value: "office" },
  { title: "Kids Room", value: "kids" },
  { title: "Dining", value: "dining" },
];

export const product = defineType({
  name: "product",
  title: "Product",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Name", type: "string", validation: (r) => r.required().max(80) }),
    defineField({
      name: "slug",
      title: "Page address (slug)",
      type: "slug",
      description: "Used in the URL. Click Generate after typing the name.",
      options: { source: "name", maxLength: 80 },
      validation: (r) => r.required(),
    }),
    defineField({ name: "code", title: "Shop code", type: "string", description: "e.g. MC-W01. Shown to customers and sent on WhatsApp.", validation: (r) => r.required().max(20) }),
    defineField({ name: "category", title: "Category", type: "reference", to: [{ type: "category" }], validation: (r) => r.required() }),
    defineField({
      name: "images",
      title: "Photos",
      type: "array",
      description: "First photo is the main one. Add at least 2: room view + fabric close-up.",
      of: [
        defineArrayMember({
          type: "image",
          options: { hotspot: true },
          fields: [defineField({ name: "alt", title: "Describe the photo (for Google)", type: "string", validation: (r) => r.required() })],
        }),
      ],
      validation: (r) => r.required().min(1),
    }),
    defineField({ name: "fabric", title: "Fabric", type: "string", validation: (r) => r.required() }),
    defineField({
      name: "colors",
      title: "Colours",
      type: "array",
      of: [
        defineArrayMember({
          type: "object",
          fields: [
            defineField({ name: "name", title: "Colour name", type: "string", validation: (r) => r.required() }),
            defineField({ name: "hex", title: "Swatch colour (e.g. #e8e0d0)", type: "string", validation: (r) => r.required().regex(/^#[0-9a-fA-F]{6}$/) }),
          ],
        }),
      ],
    }),
    defineField({ name: "rooms", title: "Suitable rooms", type: "array", of: [{ type: "string" }], options: { list: rooms, layout: "grid" } }),
    defineField({ name: "blackoutPercent", title: "Light blocking %", type: "number", validation: (r) => r.min(0).max(100) }),
    defineField({ name: "description", title: "Description", type: "text", rows: 4, validation: (r) => r.required() }),
    defineField({ name: "features", title: "Key points (checklist)", type: "array", of: [{ type: "string" }] }),
    defineField({ name: "featured", title: "Show as best seller", type: "boolean", initialValue: false }),
    defineField({ name: "isNew", title: "Mark as new", type: "boolean", initialValue: false }),
    defineField({
      name: "startingPrice",
      title: "Starting price (AED) - hidden on the site for now",
      type: "number",
      description: "Prices are not shown on the website at the moment (Price on request).",
    }),
    defineField({ name: "showPrice", title: "Show this price (when prices are switched on)", type: "boolean", initialValue: true }),
    defineField({ name: "priceUnit", title: "Price per", type: "string", options: { list: [{ title: "Metre", value: "m" }, { title: "Square metre", value: "sqm" }] }, initialValue: "m" }),
  ],
  preview: { select: { title: "name", subtitle: "code", media: "images.0" } },
});
