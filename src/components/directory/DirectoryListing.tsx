import { PageHeader } from "@/components/ui/PageHeader";
import { Section } from "@/components/ui/Section";
import { DemoNotice } from "@/components/ui/Demo";
import type { Crumb } from "@/components/ui/Breadcrumbs";
import { ContactCTA } from "@/components/sections/ContactCTA";
import { AdSlot } from "@/components/ads/AdSlot";
import type { AdContext } from "@/data/demo/ads";
import { CategoryLinks } from "./CategoryLinks";
import { DirectoryExplorer } from "./DirectoryExplorer";
import type { DirectoryCollege, DirectoryFilters } from "@/types/directory";

type LockKey = Exclude<keyof DirectoryFilters, "q">;

/**
 * Shared page for every directory listing (all, state, city, course, universities).
 * Order on the page: sponsored block (separate, labelled), quick links, then the organic list.
 */
export function DirectoryListing({
  title,
  eyebrow = "Private college directory",
  description,
  crumbs,
  items,
  lock,
  initial,
  adContext,
  current,
  children,
}: {
  title: string;
  eyebrow?: string;
  description: string;
  crumbs: Crumb[];
  items: DirectoryCollege[];
  lock?: LockKey[];
  initial?: Partial<DirectoryFilters>;
  adContext?: AdContext;
  current?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <PageHeader title={title} eyebrow={eyebrow} description={description} crumbs={crumbs} />
      <Section tone="soft">
        <DemoNotice>
          Every college in this directory is a fictional sample used to preview the layout. Fees, accreditation, affiliations, AISHE codes, contact details and placements are left as “Not provided” on purpose. Real, sourced records will replace these.
        </DemoNotice>
        <div className="mt-8">
          <AdSlot placement="P3" context={adContext} contained={false} className="mb-8" />
          <CategoryLinks current={current} />
          {children}
          <DirectoryExplorer items={items} lock={lock} initial={initial} />
        </div>
      </Section>
      <ContactCTA />
    </>
  );
}
