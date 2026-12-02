import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryListing } from "@/components/directory/DirectoryListing";
import { directoryMetadata } from "@/data/directory/seo";
import { collegesInDirectoryCity, directoryCities, getDirectoryCity, getDirectoryState } from "@/data/directory/queries";
import { slugify } from "@/lib/slug";

type Props = { params: Promise<{ state: string; city: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => directoryCities.map((c) => ({ state: slugify(c.state ?? ""), city: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state, city } = await params;
  const place = getDirectoryCity(state, city);
  if (!place) return {};
  return directoryMetadata({
    title: `Private Colleges in ${place.name}, ${place.state}`,
    description: `Private colleges and universities listed in ${place.name}, ${place.state}, with their verification status.`,
    path: `/private-colleges/${state}/${city}`,
    items: collegesInDirectoryCity(state, city),
  });
}

export default async function PrivateCollegesCityPage({ params }: Props) {
  const { state, city } = await params;
  const place = getDirectoryCity(state, city);
  const parent = getDirectoryState(state);
  if (!place || !parent) notFound();
  const items = collegesInDirectoryCity(state, city);
  return (
    <DirectoryListing
      title={`Private Colleges in ${place.name}`}
      description={`${items.length} private listing${items.length === 1 ? "" : "s"} in ${place.name}, ${place.state}.`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Private colleges", href: "/private-colleges" },
        { label: parent.name, href: `/private-colleges/${parent.slug}` },
        { label: place.name },
      ]}
      items={items}
      lock={["state", "city"]}
      initial={{ state: place.state ?? "", city: place.name }}
      adContext={{ state: place.state, city: place.name }}
    />
  );
}
