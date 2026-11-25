import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeExplorer } from "@/components/sections/CollegeExplorer";
import { colleges } from "@/data/colleges";

export const metadata: Metadata = {
  title: "Government Colleges",
  description: "State government universities listed by the UGC.",
};

export default function GovernmentCollegesPage() {
  const items = colleges.filter((c) => c.type === "Government");
  return (
    <ListingPage
      eyebrow="Explore"
      title="Government Colleges"
      description={`${items.length} state government universities from UGC's published list. Not verified by College Today. Government institutions also include central and other bodies that are not in this list yet.`}
    >
      <Suspense fallback={<p className="text-navy-500">Loading colleges…</p>}>
        <CollegeExplorer items={items} />
      </Suspense>
    </ListingPage>
  );
}
