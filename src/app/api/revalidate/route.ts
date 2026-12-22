import { revalidateTag } from "next/cache";
import { type NextRequest, NextResponse } from "next/server";
import { parseBody } from "next-sanity/webhook";

// Sanity webhook: called by Sanity every time the shop publishes, edits or deletes something
// in /studio. It clears the "sanity" cache tag (see sanity/lib/fetch.ts), so the change is
// live within seconds instead of the 60 s fallback.
// Security: Sanity signs every call with SANITY_REVALIDATE_SECRET (server-only env var);
// unsigned or wrongly signed requests are rejected and do nothing.
export async function POST(req: NextRequest) {
  const secret = process.env.SANITY_REVALIDATE_SECRET;
  if (!secret) {
    return NextResponse.json({ message: "Revalidation is not configured" }, { status: 500 });
  }

  try {
    // true = wait a moment so Sanity's API already returns the new content when we re-fetch.
    const { isValidSignature, body } = await parseBody<{ _type?: string }>(req, secret, true);
    if (!isValidSignature) {
      return NextResponse.json({ message: "Invalid signature" }, { status: 401 });
    }

    // expire: 0 = the next visitor gets fresh content (not a stale copy refreshed in the background).
    revalidateTag("sanity", { expire: 0 });
    return NextResponse.json({ revalidated: true, type: body?._type ?? null });
  } catch {
    return NextResponse.json({ message: "Bad request" }, { status: 400 });
  }
}
