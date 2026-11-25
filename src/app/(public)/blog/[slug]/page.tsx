import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ContentPage } from "@/components/templates/ContentPage";
import { ArticleBody } from "@/components/ui/ArticleBody";
import { Alert } from "@/components/ui/Alert";
import { Button } from "@/components/ui/Button";
import { getPost, posts } from "@/data/blog";

type Props = { params: Promise<{ slug: string }> };

export const dynamicParams = false;
export const generateStaticParams = () => posts.map((p) => ({ slug: p.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = getPost(slug);
  return post ? { title: post.title, description: post.excerpt, robots: { index: false } } : {};
}

export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = getPost(slug);
  if (!post) notFound();

  return (
    <ContentPage eyebrow={post.category} title={post.title} description={post.excerpt}>
      <Alert variant="demo" title="Sample article" className="not-prose mb-8">
        This is a draft article used to show the blog layout. It has not been through editorial review.
      </Alert>
      <ArticleBody blocks={post.body} />
      <div className="not-prose mt-12 rounded-3xl bg-navy-50 p-6">
        <p className="font-display text-xl text-navy-900">Want help applying this to your own situation?</p>
        <p className="mt-1 text-sm text-navy-700">Talk to a counsellor. The first session is free and there is no obligation.</p>
        <div className="mt-4"><Button href="/contact#enquiry">Free counselling</Button></div>
      </div>
      <p className="mt-8 text-sm"><Link href="/blog" className="font-semibold">← Back to all articles</Link></p>
    </ContentPage>
  );
}
