import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdSlot } from "@/components/ads/AdSlot";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeExplorer } from "@/components/sections/CollegeExplorer";
import { collegesInState, getState, states } from "@/data/college-queries";

type Props = { params: Promise<{ state: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => states.map((s) => ({ state: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = getState((await params).state);
  if (!state) return {};
  return {
    title: `Colleges in ${state.name}`,
    description: `University listings in ${state.name}. Source-labelled and not verified by College Today.`,
  };
}

export default async function StateCollegesPage({ params }: Props) {
  const state = getState((await params).state);
  if (!state) notFound();
  const items = collegesInState(state.slug);

  return (
    <ListingPage
      eyebrow="Colleges by state"
      title={`Colleges in ${state.name}`}
      description={`${items.length} listing${items.length === 1 ? "" : "s"} from UGC's published lists. Confirm fees, seats and approvals with each institution.`}
    >
      <AdSlot placement="P3" context={{ state: state.name }} contained={false} className="mb-8" />
      <Suspense fallback={<p className="text-navy-500">Loading colleges…</p>}>
        <CollegeExplorer items={items} showStateFilter={false} />
      </Suspense>
    </ListingPage>
  );
}
