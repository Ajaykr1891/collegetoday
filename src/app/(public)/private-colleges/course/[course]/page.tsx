import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { DirectoryListing } from "@/components/directory/DirectoryListing";
import { categories, getCategory } from "@/data/directory/catalog";
import { directoryMetadata } from "@/data/directory/seo";
import { collegesInCategory } from "@/data/directory/queries";

type Props = { params: Promise<{ course: string }> };

// One page per field of study (engineering, medical, law, pharmacy, nursing and so on).
// A field with no listed college shows a clear empty message and is never offered to search engines.
export const dynamicParams = false;
export const generateStaticParams = () => categories.map((c) => ({ course: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = getCategory((await params).course);
  if (!category) return {};
  return directoryMetadata({
    title: `Private ${category.label} Colleges in India`,
    description: `${category.description} Each listing shows whether its details are verified.`,
    path: `/private-colleges/course/${category.slug}`,
    items: collegesInCategory(category.slug),
  });
}

export default async function PrivateCollegesCoursePage({ params }: Props) {
  const slug = (await params).course;
  const category = getCategory(slug);
  if (!category) notFound();
  const items = collegesInCategory(category.slug);
  return (
    <DirectoryListing
      title={`Private ${category.label} Colleges`}
      description={`${category.description} ${items.length} listing${items.length === 1 ? "" : "s"} so far.`}
      crumbs={[
        { label: "Home", href: "/" },
        { label: "Private colleges", href: "/private-colleges" },
        { label: "By course", href: "/private-colleges/courses" },
        { label: category.label },
      ]}
      items={items}
      adContext={{ course: category.label }}
      current={`/private-colleges/course/${category.slug}`}
    />
  );
}
