import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectionHeader } from "@/components/marketing/section-header";
import { BreadcrumbNav } from "@/components/marketing/breadcrumb-nav";
import { PostGrid } from "@/components/blog/post-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { getPostsByAuthor } from "@/lib/blog/posts";
import { paginatedMetadata, resolveArchivePage } from "@/lib/blog/pagination";
import { AUTHORS, getAuthorById } from "@/content/authors/authors";

export function generateStaticParams() {
  return AUTHORS.map((a) => ({ author: a.id }));
}

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ author: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { author: id } = await params;
  const { page } = await searchParams;
  const author = getAuthorById(id);
  if (!author) return {};

  return paginatedMetadata(
    {
      title: `${author.name} — Articles on Agency Operations`,
      description: `${author.bio} Articles by ${author.name} (${author.role}).`,
      path: `/blog/author/${author.id}`,
    },
    resolveArchivePage(page, getPostsByAuthor(id).length),
  );
}

export default async function AuthorPage({
  params,
  searchParams,
}: {
  params: Promise<{ author: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { author: id } = await params;
  const { page } = await searchParams;
  const author = getAuthorById(id);
  if (!author) notFound();

  const posts = getPostsByAuthor(id);
  const current = resolveArchivePage(page, posts.length);
  if (current === null) notFound();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: author.name, path: `/blog/author/${author.id}` },
  ];

  return (
    <>
      <JsonLd id="author-breadcrumb" data={breadcrumbSchema(trail)} />
      <section className="mSectionTight">
        <div className="mContainer">
          <BreadcrumbNav trail={trail} />
          <SectionHeader as="h1" align="left" eyebrow="Author" title={author.name} description={author.bio} />
        </div>
      </section>
      <section className="mSection">
        <div className="mContainer">
          <PostGrid posts={posts} page={current} basePath={`/blog/author/${author.id}`} />
        </div>
      </section>
    </>
  );
}
