import { SiteChrome } from "@/components/layout/SiteChrome";

// Layout for every public page. "(site)" is a route group: it does not appear in the URL.
export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return <SiteChrome>{children}</SiteChrome>;
}
