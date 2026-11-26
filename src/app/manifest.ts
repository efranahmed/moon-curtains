import type { MetadataRoute } from "next";
import { siteConfig } from "@/config/site";

// /manifest.webmanifest: app name, colors and icon when saved to a phone home screen.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: `${siteConfig.name}: Curtains & Blinds in Dubai`,
    short_name: siteConfig.name,
    description: siteConfig.description,
    start_url: "/",
    display: "standalone",
    background_color: "#fbf9f5",
    theme_color: "#07233f",
    icons: [{ src: "/icon.png", sizes: "512x512", type: "image/png" }],
  };
}
