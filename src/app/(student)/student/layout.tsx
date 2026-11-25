import type { Metadata } from "next";

// Metadata only. The signed-in look (sidebar) lives in (portal)/layout.tsx and the
// sign-in screens in (auth)/layout.tsx, so each area gets the right frame.
export const metadata: Metadata = {
  title: { default: "Student Portal", template: "%s | College Today" },
  robots: { index: false, follow: false },
};

export default function StudentRootLayout({ children }: { children: React.ReactNode }) {
  return children;
}
