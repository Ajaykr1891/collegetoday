import { ListingPage } from "@/components/templates/ListingPage";
import { DirectoryPlaceGrid } from "@/components/directory/DirectoryPlaceGrid";
import { CategoryLinks } from "@/components/directory/CategoryLinks";
import { DemoNotice } from "@/components/ui/Demo";
import { directoryMetadata } from "@/data/directory/seo";
import { directoryCities, publicColleges } from "@/data/directory/queries";
import { slugify } from "@/lib/slug";

export const metadata = directoryMetadata({
  title: "Private Colleges by City",
  description: "Choose a city to see the private colleges and universities listed there.",
  path: "/private-colleges/cities",
  items: publicColleges,
});

export default function PrivateCollegesByCityPage() {
  return (
    <ListingPage
      eyebrow="Private college directory"
      title="Private Colleges by City"
      description="Pick a city. Cities with no listed college do not appear yet."
    >
      <DemoNotice>The counts below are for fictional sample records.</DemoNotice>
      <div className="mt-8">
        <CategoryLinks />
        <DirectoryPlaceGrid
          noun="cities"
          places={directoryCities.map((c) => ({ name: c.name, href: `/private-colleges/${slugify(c.state ?? "")}/${c.slug}`, count: c.count, note: c.state }))}
        />
      </div>
    </ListingPage>
  );
}
