import { defineField, defineType } from "sanity";

// A REAL customer review (e.g. copied from Google Maps with the customer's permission).
// Never add made-up reviews: they break Google and consumer-protection rules.
export const testimonial = defineType({
  name: "testimonial",
  title: "Customer review",
  type: "document",
  fields: [
    defineField({ name: "name", title: "Customer name", type: "string", description: "First name + initial, e.g. Sarah M.", validation: (r) => r.required().max(40) }),
    defineField({ name: "area", title: "Area in Dubai", type: "string", description: "e.g. Dubai Hills", validation: (r) => r.max(40) }),
    defineField({ name: "product", title: "What they bought", type: "string", description: "e.g. Wave curtains", validation: (r) => r.max(40) }),
    defineField({ name: "rating", title: "Stars (1-5)", type: "number", initialValue: 5, validation: (r) => r.required().integer().min(1).max(5) }),
    defineField({ name: "text", title: "Review", type: "text", rows: 4, validation: (r) => r.required().max(400) }),
  ],
  preview: { select: { title: "name", subtitle: "text" } },
});
