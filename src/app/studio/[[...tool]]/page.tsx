// Admin panel (Sanity Studio) at /studio. Only people invited to the Sanity project can log in;
// Sanity handles the login, so the site itself stores no passwords.
// It is outside the (site) group: no header, footer, WhatsApp buttons or ad tracking here.
import { NextStudio } from "next-sanity/studio";
import config from "../../../../sanity.config";

export const dynamic = "force-static";
export { metadata, viewport } from "next-sanity/studio";

export default function StudioPage() {
  return <NextStudio config={config} />;
}
