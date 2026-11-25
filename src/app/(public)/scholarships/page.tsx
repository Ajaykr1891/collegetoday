import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { Alert } from "@/components/ui/Alert";
import { DemoBadge } from "@/components/ui/Demo";
import { demoScholarships, scholarshipSafety, scholarshipTypes } from "@/data/scholarships";

export const metadata: Metadata = {
  title: "Scholarships",
  description: "Types of scholarships, where to look, and how to stay safe from scholarship scams.",
};

export default function ScholarshipsPage() {
  return (
    <ListingPage eyebrow="Tools" title="Scholarships" description="Understand the main types of scholarships and where to find real, official ones.">
      <Alert variant="warning" title="Details come from the provider" className="mb-8">
        We do not list scholarship amounts, eligibility or deadlines here because they change. Use the provider&apos;s official notice for current details.
      </Alert>

      <Tabs
        label="Scholarship types"
        items={scholarshipTypes.map((t) => ({
          id: t.id,
          label: t.title,
          content: (
            <div className="grid gap-6 lg:grid-cols-2">
              <Card>
                <h2 className="font-display text-2xl text-navy-900">{t.title} scholarships</h2>
                <p className="mt-2 text-navy-700">{t.description}</p>
                <p className="mt-4 text-sm text-navy-600"><strong className="text-navy-900">Where to look:</strong> {t.lookAt}</p>
              </Card>
              <div>
                <p className="mb-3 flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-navy-500">Layout preview <DemoBadge /></p>
                <ul className="space-y-3">
                  {demoScholarships.filter((s) => s.type === t.id).map((s) => (
                    <li key={s.id} className="rounded-2xl border border-dashed border-navy-200 bg-white p-5">
                      <p className="font-display text-lg text-navy-900">{s.name}</p>
                      <p className="mt-1 text-sm text-navy-600">Amount, eligibility and deadline: see the provider&apos;s official notice.</p>
                    </li>
                  ))}
                  {demoScholarships.every((s) => s.type !== t.id) && (
                    <li className="rounded-2xl border border-dashed border-navy-200 bg-white p-5 text-sm text-navy-600">No sample card for this type.</li>
                  )}
                </ul>
              </div>
            </div>
          ),
        }))}
      />

      <Card className="mt-10">
        <h2 className="font-display text-2xl text-navy-900">Stay safe</h2>
        <ul className="mt-4 space-y-3 text-sm text-navy-800">
          {scholarshipSafety.map((s) => <li key={s} className="flex gap-3"><span className="mt-1.5 h-2 w-2 shrink-0 rounded-full bg-saffron-500" aria-hidden />{s}</li>)}
        </ul>
      </Card>
    </ListingPage>
  );
}
