import { defineField, defineType } from "sanity";

// The current promotion (one document). Switch "Show on website" off when there is no offer.
export const offer = defineType({
  name: "offer",
  title: "Current offer",
  type: "document",
  fields: [
    defineField({ name: "active", title: "Show on website", type: "boolean", initialValue: true }),
    defineField({ name: "badge", title: "Small label", type: "string", description: "e.g. Limited Time", validation: (r) => r.required().max(30) }),
    defineField({ name: "title", title: "Offer title", type: "string", validation: (r) => r.required().max(70) }),
    defineField({ name: "text", title: "Offer details", type: "text", rows: 3, validation: (r) => r.required().max(200) }),
    defineField({ name: "validUntil", title: "Valid until (optional)", type: "string", description: "e.g. Valid until 31 January", validation: (r) => r.max(40) }),
    defineField({
      name: "whatsappMessage",
      title: "WhatsApp message",
      type: "string",
      description: "Pre-filled text when a customer taps the offer.",
      validation: (r) => r.required().max(200),
    }),
  ],
  preview: { select: { title: "title", subtitle: "badge" } },
});
