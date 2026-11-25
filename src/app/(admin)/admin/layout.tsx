import type { Metadata } from "next";

// Metadata only. The console frame (sidebar) lives in (portal)/layout.tsx and the
// sign-in screen in (auth)/layout.tsx. The staff console must never appear in search.
export const metadata: Metadata = {
  title: { default: "Admin", template: "%s | College Today Admin" },
  robots: { index: false, follow: false },
};

export default function AdminRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
