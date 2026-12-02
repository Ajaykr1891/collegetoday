import Link from "next/link";
import { DirectoryListing } from "@/components/directory/DirectoryListing";
import { directoryMetadata } from "@/data/directory/seo";
import { publicColleges } from "@/data/directory/queries";

export const metadata = directoryMetadata({
  title: "Private Colleges in India",
  description: "Search private colleges and universities across Indian states by city, course, hostel and more. Every record shows whether it is verified.",
  path: "/private-colleges",
  items: publicColleges,
});

const link = "font-semibold text-navy-500 underline";

export default function PrivateCollegesPage() {
  return (
    <DirectoryListing
      title="Private Colleges in India"
      description="Search private colleges and universities by state, city, course and more. Free listings, clear verification status, no paid rankings."
      crumbs={[{ label: "Home", href: "/" }, { label: "Private colleges" }]}
      items={publicColleges}
      current="/private-colleges"
    >
      <p className="mb-8 text-sm text-navy-600">
        Browse by <Link className={link} href="/private-colleges/states">state</Link>, <Link className={link} href="/private-colleges/cities">city</Link> or <Link className={link} href="/private-colleges/courses">course</Link>.
      </p>
    </DirectoryListing>
  );
}
