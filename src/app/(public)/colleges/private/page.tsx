import type { Metadata } from "next";
import Link from "next/link";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeCard } from "@/components/ui/CollegeCard";
import { DemoNotice } from "@/components/ui/Demo";
import { EmptyState } from "@/components/ui/EmptyState";
import { Button } from "@/components/ui/Button";
import { colleges, demoColleges } from "@/data/colleges";

export const metadata: Metadata = {
  title: "Private Colleges",
  description: "Private colleges and universities: how this directory will work.",
  robots: { index: false },
};

export default function PrivateCollegesPage() {
  const real = colleges.filter((c) => c.type === "Private");
  const demo = demoColleges.filter((c) => c.type === "Private");
  return (
    <ListingPage
      eyebrow="Explore"
      title="Private Colleges"
      description="Private college data has not been imported yet. This page shows how the directory will look once verified listings are added."
    >
      {real.length === 0 && (
        <EmptyState
          title="No verified private college listings yet"
          description="We only publish colleges once their details are checked. A counsellor can suggest private options that fit your budget and goals."
          action={<Button href="/contact#enquiry">Free counselling</Button>}
        />
      )}
      <p className="text-sm text-navy-700">Looking for private colleges across India? Try the new <Link href="/private-colleges" className="font-semibold text-navy-500 underline">Private College Directory</Link>, with filters for state, city, course and more.</p>
      <div className="mt-10"><DemoNotice>The colleges below are fictional samples that show the page layout. They are not real institutions.</DemoNotice></div>
      <h2 className="sr-only">Sample private colleges</h2>
      <div className="mt-6 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {[...real, ...demo].map((c) => <CollegeCard key={c.slug} college={c} />)}
      </div>
    </ListingPage>
  );
}
