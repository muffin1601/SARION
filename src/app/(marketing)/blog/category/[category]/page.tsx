import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { SectionHeader } from "@/components/marketing/section-header";
import { BreadcrumbNav } from "@/components/marketing/breadcrumb-nav";
import { PostGrid } from "@/components/blog/post-grid";
import { JsonLd } from "@/components/seo/json-ld";
import { breadcrumbSchema } from "@/lib/seo/schema";
import { getActiveCategorySlugs, getPostsByCategory } from "@/lib/blog/posts";
import { paginatedMetadata, resolveArchivePage } from "@/lib/blog/pagination";
import { CATEGORIES, getCategoryBySlug } from "@/content/categories";

export function generateStaticParams() {
  const active = getActiveCategorySlugs();
  return CATEGORIES.filter((c) => active.has(c.slug)).map((c) => ({ category: c.slug }));
}

// Empty categories are not pre-rendered and must not be served on demand either.
export const dynamicParams = false;

export async function generateMetadata({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}): Promise<Metadata> {
  const { category: slug } = await params;
  const { page } = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) return {};
  const posts = getPostsByCategory(slug);

  return paginatedMetadata(
    {
      title: `${category.name} Articles for Agencies`,
      description: `${category.description} ${posts.length} practical article${posts.length === 1 ? "" : "s"} from the Sarion blog.`,
      path: `/blog/category/${category.slug}`,
    },
    resolveArchivePage(page, posts.length),
  );
}

export default async function CategoryPage({
  params,
  searchParams,
}: {
  params: Promise<{ category: string }>;
  searchParams: Promise<{ page?: string }>;
}) {
  const { category: slug } = await params;
  const { page } = await searchParams;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const posts = getPostsByCategory(slug);
  // No posts means no page: an empty archive is a soft 404.
  if (!posts.length) notFound();
  const current = resolveArchivePage(page, posts.length);
  if (current === null) notFound();
  const trail = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: category.name, path: `/blog/category/${category.slug}` },
  ];

  return (
    <>
      <JsonLd id="category-breadcrumb" data={breadcrumbSchema(trail)} />
      <section className="mSectionTight">
        <div className="mContainer">
          <BreadcrumbNav trail={trail} />
          <SectionHeader
            as="h1"
            align="left"
            eyebrow="Category"
            title={category.name}
            description={category.description}
          />
        </div>
      </section>
      <section className="mSection">
        <div className="mContainer">
          <PostGrid posts={posts} page={current} basePath={`/blog/category/${category.slug}`} />
        </div>
      </section>
    </>
  );
}
