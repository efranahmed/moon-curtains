import { defineField, defineType } from "sanity";

const DAYS = ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday", "Sunday"];
const time = (name: string, title: string) =>
  defineField({
    name,
    title,
    type: "string",
    description: "24-hour time, e.g. 10:00",
    validation: (r) => r.regex(/^([01]\d|2[0-3]):[0-5]\d$/, { name: "time" }),
  });

// Shop-wide settings (one document). Phone, WhatsApp and address stay in the code
// (src/config/site.ts) so they are identical everywhere for Google.
export const siteSettings = defineType({
  name: "siteSettings",
  title: "Site settings",
  type: "document",
  fields: [
    defineField({ name: "announcement", title: "Top bar message", type: "string", validation: (r) => r.max(70) }),
    defineField({ name: "hours", title: "Opening hours (shown on the site)", type: "string", description: "e.g. Sat–Thu 10:00–22:00", validation: (r) => r.max(50) }),
    defineField({
      name: "openDays",
      title: "Open days (for Google)",
      type: "array",
      of: [{ type: "string" }],
      options: { list: DAYS, layout: "grid" },
    }),
    time("opens", "Opens at (for Google)"),
    time("closes", "Closes at (for Google)"),
    defineField({ name: "googleReviewsUrl", title: "Google reviews link", type: "url" }),
    defineField({ name: "instagram", title: "Instagram link", type: "url" }),
    defineField({ name: "tiktok", title: "TikTok link", type: "url" }),
    defineField({ name: "facebook", title: "Facebook link", type: "url" }),
  ],
  preview: { prepare: () => ({ title: "Site settings" }) },
});
