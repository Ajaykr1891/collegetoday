import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryListing } from "@/components/directory/DirectoryListing";
import { directoryMetadata } from "@/data/directory/seo";
import { collegesInDirectoryState, directoryStates, getDirectoryState } from "@/data/directory/queries";

type Props = { params: Promise<{ state: string }> };

// Only states that have at least one listing get a page, so there are no empty or thin pages.
export const dynamicParams = false;
export const generateStaticParams = () => directoryStates.map((s) => ({ state: s.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const state = getDirectoryState((await params).state);
  if (!state) return {};
  return directoryMetadata({
    title: `Private Colleges in ${state.name}`,
    description: `Private colleges and universities listed in ${state.name}, with their verification status. Confirm fees and approvals with each college.`,
    path: `/private-colleges/${state.slug}`,
    items: collegesInDirectoryState(state.slug),
  });
}

export default async function PrivateCollegesStatePage({ params }: Props) {
  const state = getDirectoryState((await params).state);
  if (!state) notFound();
  const items = collegesInDirectoryState(state.slug);
  return (
    <DirectoryListing
      title={`Private Colleges in ${state.name}`}
      description={`${items.length} private listing${items.length === 1 ? "" : "s"} in ${state.name}. Each one shows whether its details are verified.`}
      crumbs={[{ label: "Home", href: "/" }, { label: "Private colleges", href: "/private-colleges" }, { label: state.name }]}
      items={items}
      lock={["state"]}
      initial={{ state: state.name }}
      adContext={{ state: state.name }}
    />
  );
}
