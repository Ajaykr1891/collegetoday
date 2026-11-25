import type { Metadata } from "next";
import { Suspense } from "react";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeExplorer } from "@/components/sections/CollegeExplorer";
import { colleges } from "@/data/colleges";

export const metadata: Metadata = {
  title: "Universities",
  description: "Search universities listed by the UGC, by state, city and name.",
};

export default function UniversitiesPage() {
  return (
    <ListingPage
      eyebrow="Explore"
      title="Universities"
      description={`${colleges.length} universities from UGC's published State Universities list (as on 16.11.2022). Not verified by College Today; the list may be out of date.`}
    >
      <Suspense fallback={<p className="text-navy-500">Loading universities…</p>}>
        <CollegeExplorer />
      </Suspense>
    </ListingPage>
  );
}
