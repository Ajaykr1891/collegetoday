import { ListingPage } from "@/components/templates/ListingPage";
import { DirectoryPlaceGrid } from "@/components/directory/DirectoryPlaceGrid";
import { CategoryLinks } from "@/components/directory/CategoryLinks";
import { DemoNotice } from "@/components/ui/Demo";
import { directoryMetadata } from "@/data/directory/seo";
import { directoryStates, publicColleges } from "@/data/directory/queries";

export const metadata = directoryMetadata({
  title: "Private Colleges by State",
  description: "Choose an Indian state or union territory to see the private colleges and universities listed there.",
  path: "/private-colleges/states",
  items: publicColleges,
});

export default function PrivateCollegesByStatePage() {
  return (
    <ListingPage
      eyebrow="Private college directory"
      title="Private Colleges by State"
      description="Pick a state or union territory. States with no listed college do not appear yet."
    >
      <DemoNotice>The counts below are for fictional sample records.</DemoNotice>
      <div className="mt-8">
        <CategoryLinks />
        <DirectoryPlaceGrid noun="states" places={directoryStates.map((s) => ({ name: s.name, href: `/private-colleges/${s.slug}`, count: s.count }))} />
      </div>
    </ListingPage>
  );
}
