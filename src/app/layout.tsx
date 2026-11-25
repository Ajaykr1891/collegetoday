import type { Metadata, Viewport } from "next";
import { Manrope, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { SkipLink } from "@/components/layout/SkipLink";
import { siteConfig } from "@/data/site";

const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta", display: "swap" });
const manrope = Manrope({ subsets: ["latin"], variable: "--font-manrope", display: "swap" });

// Root layout: fonts, global metadata and the <html>/<body> shell only.
// Page chrome (navbar/footer) lives in each route group's own layout:
//   (public)  -> marketing website
//   (admin)   -> staff console   (/admin)
//   (student) -> student portal  (/student)
export const metadata: Metadata = {
  metadataBase: new URL(siteConfig.url),
  title: {
    default: "College Today | Education Counselling & College Admissions in India",
    template: "%s | College Today",
  },
  description: siteConfig.description,
  applicationName: "College Today",
  manifest: "/manifest.webmanifest",
  appleWebApp: { capable: true, title: "College Today", statusBarStyle: "default" },
  openGraph: {
    title: "College Today - Your Dream College, Our Guidance!",
    description: siteConfig.description,
    type: "website",
    locale: "en_IN",
  },
};

export const viewport: Viewport = {
  themeColor: "#102b5c",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en-IN" className={`${jakarta.variable} ${manrope.variable}`}>
      <body>
        <SkipLink />
        {children}
      </body>
    </html>
  );
}
