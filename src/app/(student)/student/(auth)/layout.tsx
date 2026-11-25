import { AuthShell } from "@/components/layout/AuthShell";

export default function StudentAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthShell
      heading="Your admission journey, in one place"
      points={["Save colleges and compare them", "Track every enquiry and application", "Keep your counselling plan and documents together"]}
    >
      {children}
    </AuthShell>
  );
}
