import { siteConfig } from "@/config/site";

// FAQ content (moves to Sanity in Step 6). Answers are plain text so they work
// both on the page and in the FAQPage JSON-LD.
// TODO: owner to confirm every fact marked [confirm] below (timings, warranty, areas, payment).

export type FaqItem = { q: string; a: string };
export type FaqGroup = { id: string; title: string; items: FaqItem[] };

const { contact } = siteConfig;

export const faqGroups: FaqGroup[] = [
  {
    id: "pricing",
    title: "Pricing",
    items: [
      {
        q: "How much do curtains cost in Dubai?",
        a: "Every curtain is made to measure, so the price depends on your window size, the fabric, the lining and the type of track or rod. Send us your window photos or the product code on WhatsApp for a quick estimate, and we confirm the exact quote after a free home measurement.",
      },
      {
        q: "Is the home measurement really free?",
        a: "Yes. We visit your home anywhere in Dubai, measure every window and show you fabric samples at no cost and with no obligation to order.", // [confirm] all of Dubai?
      },
      {
        q: "Is installation included in the price?",
        a: "Professional installation by our own team is included with made-to-measure orders. Tracks, rods and motorised systems are quoted separately depending on what you choose.", // [confirm]
      },
      {
        q: "Do you offer motorised or smart curtains?",
        a: "Yes, we can fit motorised tracks that work with a remote or a smartphone app. Ask us on WhatsApp for options and prices for your windows.", // [confirm]
      },
    ],
  },
  {
    id: "measurement-installation",
    title: "Measurement & Installation",
    items: [
      {
        q: "How long does it take to get my curtains?",
        a: "Most made-to-measure orders are tailored and installed within 3–7 days after measurement. Large villa or majlis projects may take a little longer, and we always confirm the date with you in advance.", // [confirm]
      },
      {
        q: "Which areas do you cover?",
        a: "We measure and install across Dubai, including Dubai Hills, Al Barsha, JVC, Dubai Marina, Downtown, Mirdif and International City. For other emirates, message us on WhatsApp.", // [confirm]
      },
      {
        q: "Can you make curtains for curved, bay or very tall windows?",
        a: "Yes. We regularly fit bent tracks for curved and bay windows, and floor-to-ceiling curtains for double-height majlis and villa windows.",
      },
      {
        q: "Do I need to be at home for the measurement?",
        a: "Yes, someone should be there so we can check the windows, discuss styles and show you fabric samples. The visit usually takes 20–40 minutes.", // [confirm]
      },
    ],
  },
  {
    id: "fabrics-care",
    title: "Fabrics & Care",
    items: [
      {
        q: "What is the difference between blackout and dim-out curtains?",
        a: "Blackout curtains block almost all light, which is ideal for bedrooms and keeping rooms cooler in the Dubai summer. Dim-out curtains block most light but keep a soft glow, which suits living rooms, offices and kids' rooms.",
      },
      {
        q: "Can I see the fabrics before ordering?",
        a: `Yes. Visit our showroom at ${contact.address} to see and touch the fabrics, or ask us to bring samples during the free home measurement.`,
      },
      {
        q: "How do I clean my curtains?",
        a: "Most sheers and polyester curtains are machine washable on a gentle cycle. Velvet, jacquard and lined curtains should be dry cleaned. We give you care instructions for your fabric when we install.",
      },
    ],
  },
  {
    id: "ordering",
    title: "Ordering",
    items: [
      {
        q: "How do I order?",
        a: `Choose a design on our website or in the showroom, message us on WhatsApp (${contact.phone}) and we will book your free measurement. After measuring we send your final quote, and once you confirm we tailor and install your curtains.`,
      },
      {
        q: "Can I buy curtains online on this website?",
        a: "We don't sell through online checkout because every curtain is made to fit your windows. Instead, send us the product code or a screenshot on WhatsApp and we will guide you from there.",
      },
      {
        q: "Do you give a warranty?",
        a: "Yes, our tailoring and installation come with a warranty. Just message us on WhatsApp if anything needs adjusting after installation.", // [confirm] warranty length
      },
    ],
  },
];

export const allFaqs: FaqItem[] = faqGroups.flatMap((g) => g.items);
