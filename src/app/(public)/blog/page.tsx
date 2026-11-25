import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight } from "lucide-react";
import { ListingPage } from "@/components/templates/ListingPage";
import { Card } from "@/components/ui/Card";
import { Badge } from "@/components/ui/Badge";
import { DemoBadge, DemoNotice } from "@/components/ui/Demo";
import { posts } from "@/data/blog";

export const metadata: Metadata = {
  title: "Blog",
  description: "Practical guides on choosing courses and colleges, documents, fees and applications.",
  robots: { index: false },
};

export default function BlogPage() {
  return (
    <ListingPage eyebrow="Resources" title="Blog" description="Plain-language guides for students and parents on choosing a course, comparing colleges and applying.">
      <div className="mb-8"><DemoNotice>These are sample articles that show the blog layout. They are drafts and have not been through editorial review.</DemoNotice></div>
      <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {posts.map((p) => (
          <Card key={p.slug} hover className="flex h-full flex-col">
            <div className="flex flex-wrap items-center gap-2"><Badge tone="blue">{p.category}</Badge><DemoBadge /></div>
            <h2 className="font-display mt-4 text-xl leading-snug text-navy-900">
              <Link href={`/blog/${p.slug}`} className="hover:text-navy-500 hover:underline">{p.title}</Link>
            </h2>
            <p className="mt-2 flex-1 text-sm leading-relaxed text-navy-700/80">{p.excerpt}</p>
            <div className="mt-5 flex items-center justify-between text-sm">
              <span className="text-navy-500">{p.readMinutes} min read</span>
              <Link href={`/blog/${p.slug}`} className="inline-flex items-center gap-1 font-bold text-navy-900 hover:text-saffron-700">Read <ArrowRight className="h-4 w-4" aria-hidden /></Link>
            </div>
          </Card>
        ))}
      </div>
    </ListingPage>
  );
}
