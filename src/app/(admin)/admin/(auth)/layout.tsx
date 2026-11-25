import { AuthShell } from "@/components/layout/AuthShell";

export default function AdminAuthLayout({ children }: { children: React.ReactNode }) {
  return (
    <AuthShell
      heading="The College Today staff console"
      points={["Leads, follow-ups and counselling in one place", "Colleges, agreements and commissions tracked honestly", "Advertisements managed with approval"]}
    >
      {children}
    </AuthShell>
  );
}
