import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { ListingPage } from "@/components/templates/ListingPage";
import { CollegeExplorer } from "@/components/sections/CollegeExplorer";
import { cities, collegesInCity, getCity } from "@/data/college-queries";

type Props = { params: Promise<{ city: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => cities.map((c) => ({ city: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const city = getCity((await params).city);
  if (!city) return {};
  return {
    title: `Colleges in ${city.name}`,
    description: `University listings in ${city.name}${city.state ? `, ${city.state}` : ""}. Not verified by College Today.`,
  };
}

export default async function CityCollegesPage({ params }: Props) {
  const city = getCity((await params).city);
  if (!city) notFound();
  const items = collegesInCity(city.slug);

  return (
    <ListingPage
      eyebrow="Colleges by city"
      title={`Colleges in ${city.name}`}
      description={`${items.length} listing${items.length === 1 ? "" : "s"}${city.state ? ` in ${city.state}` : ""}, from UGC's published lists. Confirm details with each institution.`}
    >
      <Suspense fallback={<p className="text-navy-500">Loading colleges…</p>}>
        <CollegeExplorer items={items} showStateFilter={false} />
      </Suspense>
    </ListingPage>
  );
}
