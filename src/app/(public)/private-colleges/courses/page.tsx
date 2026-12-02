import { ListingPage } from "@/components/templates/ListingPage";
import { DirectoryPlaceGrid } from "@/components/directory/DirectoryPlaceGrid";
import { CategoryLinks } from "@/components/directory/CategoryLinks";
import { DemoNotice } from "@/components/ui/Demo";
import { categories } from "@/data/directory/catalog";
import { directoryMetadata } from "@/data/directory/seo";
import { collegesInCategory, publicColleges } from "@/data/directory/queries";

export const metadata = directoryMetadata({
  title: "Private Colleges by Course",
  description: "Choose a field of study, such as engineering, medical, law or pharmacy, to see the private colleges that offer it.",
  path: "/private-colleges/courses",
  items: publicColleges,
});

export default function PrivateCollegesByCoursePage() {
  return (
    <ListingPage
      eyebrow="Private college directory"
      title="Private Colleges by Course"
      description="Pick a field of study. Fields with no listed college do not appear yet."
    >
      <DemoNotice>The counts below are for fictional sample records.</DemoNotice>
      <div className="mt-8">
        <CategoryLinks />
        <DirectoryPlaceGrid
          noun="courses"
          places={categories
            .map((c) => ({ name: c.label, href: `/private-colleges/course/${c.slug}`, count: collegesInCategory(c.slug).length }))
            .filter((c) => c.count > 0)}
        />
      </div>
    </ListingPage>
  );
}
