"use client";

import { useState } from "react";
import { siteConfig } from "@/config/site";
import { whatsappLink } from "@/lib/whatsapp";
import { buttonBase } from "@/components/ui/ButtonLink";
import { WhatsAppIcon } from "@/components/ui/Icons";

// Enquiry form that hands off to WhatsApp: the answers become a pre-filled message.
// Nothing is sent to or stored on our server (privacy-friendly, no spam/DB to manage).
// TODO: if the owner later wants enquiries by email/Google Sheet, add src/app/api/enquiry.

const AREAS = [
  "Al Barsha", "Arabian Ranches", "Business Bay", "Deira", "Downtown Dubai", "Dubai Hills",
  "Dubai Marina", "International City", "JLT", "JVC", "Jumeirah", "Mirdif", "Other area",
];

const LIMITS = { name: 60, message: 500 };

type Errors = Partial<Record<"name" | "area", string>>;

/** styles = category names for the "Interested in" list (passed from the server page). */
export function EnquiryForm({ styles }: { styles: string[] }) {
  const [errors, setErrors] = useState<Errors>({});

  function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string, max = 100) => String(data.get(k) ?? "").trim().slice(0, max);

    const name = get("name", LIMITS.name);
    const area = get("area");
    const style = get("style");
    const windows = get("windows", 3);
    const message = get("message", LIMITS.message);

    const next: Errors = {};
    if (name.length < 2) next.name = "Please enter your name.";
    if (!area) next.area = "Please choose your area.";
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    const details = [
      `Name: ${name}`,
      `Area: ${area}`,
      style ? `Interested in: ${style}` : "",
      windows ? `Number of windows: ${windows}` : "",
      message ? `Message: ${message}` : "",
    ].filter(Boolean);
    const text = [`Hi ${siteConfig.name}, I'd like to book a free measurement.`, "", ...details].join("\n");

    window.open(whatsappLink(text), "_blank", "noopener,noreferrer");
  }

  const field =
    "mt-1.5 block w-full rounded-xl border border-line bg-white px-4 py-3 text-base text-ink outline-none transition-colors focus:border-brand focus:ring-2 focus:ring-brand/15";
  const label = "text-sm font-medium text-brand";

  return (
    <form onSubmit={onSubmit} noValidate className="space-y-4" aria-describedby="enquiry-note">
      <div>
        <label htmlFor="enq-name" className={label}>
          Your name <span className="text-brand-accent-dark">*</span>
        </label>
        <input
          id="enq-name"
          name="name"
          autoComplete="name"
          maxLength={LIMITS.name}
          required
          aria-invalid={!!errors.name}
          aria-describedby={errors.name ? "enq-name-error" : undefined}
          className={field}
        />
        {errors.name && (
          <p id="enq-name-error" className="mt-1 text-sm text-red-700">
            {errors.name}
          </p>
        )}
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="enq-area" className={label}>
            Area in Dubai <span className="text-brand-accent-dark">*</span>
          </label>
          <select
            id="enq-area"
            name="area"
            required
            defaultValue=""
            aria-invalid={!!errors.area}
            aria-describedby={errors.area ? "enq-area-error" : undefined}
            className={field}
          >
            <option value="" disabled>
              Choose area
            </option>
            {AREAS.map((a) => (
              <option key={a}>{a}</option>
            ))}
          </select>
          {errors.area && (
            <p id="enq-area-error" className="mt-1 text-sm text-red-700">
              {errors.area}
            </p>
          )}
        </div>

        <div>
          <label htmlFor="enq-windows" className={label}>
            Number of windows
          </label>
          <input id="enq-windows" name="windows" type="number" inputMode="numeric" min={1} max={99} className={field} />
        </div>
      </div>

      <div>
        <label htmlFor="enq-style" className={label}>
          Interested in
        </label>
        <select id="enq-style" name="style" defaultValue="" className={field}>
          <option value="">Not sure yet, please advise</option>
          {styles.map((name) => (
            <option key={name}>{name}</option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="enq-message" className={label}>
          Message
        </label>
        <textarea
          id="enq-message"
          name="message"
          rows={4}
          maxLength={LIMITS.message}
          placeholder="e.g. Blackout curtains for 2 bedrooms, preferred visit time…"
          className={field}
        />
      </div>

      <button
        type="submit"
        className={`${buttonBase} w-full bg-brand text-white hover:bg-brand-light`}
      >
        <WhatsAppIcon className="h-5 w-5" />
        Send on WhatsApp
      </button>
      <p id="enquiry-note" className="text-center text-xs text-muted">
        Opens WhatsApp with your details filled in. Nothing is stored on this website.
      </p>
    </form>
  );
}
