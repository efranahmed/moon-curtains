import { siteConfig } from "@/config/site";

/**
 * Build a wa.me link with a pre-filled message.
 * Always use this helper; never hard-code WhatsApp links in components.
 */
export function whatsappLink(message?: string): string {
  const base = `https://wa.me/${siteConfig.contact.whatsapp}`;
  return message ? `${base}?text=${encodeURIComponent(message)}` : base;
}

/** Pre-filled enquiry message for a specific product. */
export function productEnquiryLink(product: { name: string; code?: string; url?: string }): string {
  const parts = [`Hi Moon Curtains, I'm interested in "${product.name}"`];
  if (product.code) parts.push(`(code: ${product.code})`);
  if (product.url) parts.push(product.url);
  return whatsappLink(parts.join(" "));
}

/** Pre-filled "please share the price" message for a specific product. */
export function productQuoteLink(product: { name: string; code?: string; url?: string }): string {
  const parts = [`Hi Moon Curtains, could you share the price for "${product.name}"`];
  if (product.code) parts.push(`(code: ${product.code})`);
  parts.push("for my windows?");
  if (product.url) parts.push(product.url);
  return whatsappLink(parts.join(" "));
}

/** tel: link built from the display phone number. */
export function phoneLink(): string {
  return `tel:${siteConfig.contact.phone.replace(/[^\d+]/g, "")}`;
}
