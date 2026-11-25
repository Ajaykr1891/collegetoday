import type { MetadataRoute } from "next";

// PWA manifest. Add 192/512 PNG icons to /public/icons and a service worker
// in a later phase to make the site fully installable/offline-capable.
export default function manifest(): MetadataRoute.Manifest {
  return {
    name: "College Today",
    short_name: "College Today",
    description: "Education counselling and college admissions across India.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#102b5c",
    icons: [
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "any" },
      { src: "/icon.svg", sizes: "any", type: "image/svg+xml", purpose: "maskable" },
    ],
  };
}
