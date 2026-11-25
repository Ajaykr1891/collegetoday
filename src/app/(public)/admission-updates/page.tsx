import type { Metadata } from "next";
import { ListingPage } from "@/components/templates/ListingPage";
import { Tabs } from "@/components/ui/Tabs";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge, DemoNotice } from "@/components/ui/Demo";
import { demoUpdates, type UpdateCategory } from "@/data/demo/updates";

export const metadata: Metadata = {
  title: "Admission Updates",
  description: "How admission news and notices will appear on College Today. Sample items only.",
  robots: { index: false },
};

function UpdateList({ category }: { category?: UpdateCategory }) {
  const items = demoUpdates.filter((u) => !category || u.category === category);
  return (
    <ul className="grid gap-5 md:grid-cols-2">
      {items.map((u) => (
        <li key={u.id}>
          <Card hover className="h-full">
            <div className="flex flex-wrap items-center gap-2">
              <Badge tone="blue">{u.category}</Badge>
              <DemoBadge />
            </div>
            <h3 className="font-display mt-3 text-lg leading-snug text-navy-900">{u.title}</h3>
            <p className="mt-2 text-sm leading-relaxed text-navy-700/80">{u.summary}</p>
            <p className="mt-4 text-xs text-navy-500">Date: not shown on demo items</p>
          </Card>
        </li>
      ))}
    </ul>
  );
}

export default function AdmissionUpdatesPage() {
  return (
    <ListingPage eyebrow="Exams" title="Admission Updates" description="A feed of admission, exam and scholarship notices, each linking to the official source." showCta>
      <div className="mb-8">
        <DemoNotice>The items below are made-up examples that show the layout. They are not real announcements and carry no dates.</DemoNotice>
      </div>
      <h2 className="sr-only">Latest updates</h2>
      <Tabs
        label="Update categories"
        items={[
          { id: "all", label: "All", content: <UpdateList /> },
          { id: "admissions", label: "Admissions", content: <UpdateList category="Admissions" /> },
          { id: "exams", label: "Exams", content: <UpdateList category="Exams" /> },
          { id: "scholarships", label: "Scholarships", content: <UpdateList category="Scholarships" /> },
        ]}
      />
    </ListingPage>
  );
}
