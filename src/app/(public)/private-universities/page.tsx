import { DirectoryListing } from "@/components/directory/DirectoryListing";
import { directoryMetadata } from "@/data/directory/seo";
import { publicUniversities } from "@/data/directory/queries";

export const metadata = directoryMetadata({
  title: "Private Universities in India",
  description: "Private universities and deemed-to-be universities listed on College Today, with their verification status.",
  path: "/private-universities",
  items: publicUniversities,
});

export default function PrivateUniversitiesPage() {
  return (
    <DirectoryListing
      title="Private Universities in India"
      description="Private universities and private deemed-to-be universities. Affiliated private colleges are listed under their own profiles."
      crumbs={[{ label: "Home", href: "/" }, { label: "Private universities" }]}
      items={publicUniversities}
      current="/private-universities"
    />
  );
}
