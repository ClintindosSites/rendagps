import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";

import CategoryHero from "@/app/components/categories/CategoryHero";
import CategoryNavigation from "@/app/components/categories/CategoryNavigation";
import CategoryPosts from "@/app/components/categories/CategoryPosts";
import CategoryTools from "@/app/components/categories/CategoryTools";
import CategoryProducts from "@/app/components/categories/CaegoryProducts";
import CategoryAbout from "@/app/components/categories/CategoryAbout";
import BlogSidebar from "@/app/components/blog/BlogSidebar";
import AdSlot from "@/app/components/blog/AdSlot";
import Newsletter from "@/app/components/home/Newsletter";

import { getCategoryBySlug, getAllCategorySlugs } from "@/data/categories";
import { getPostsByCategory, searchPosts } from "@/lib/blog";
import { site } from "@/data/site";

interface PageProps {
  params: Promise<{ slug: string }>;
  searchParams: Promise<{
    q?: string | string[];
    pagina?: string | string[];
  }>;
}

const POSTS_PER_PAGE = 8;
// Ative somente depois de implementar as rotas correspondentes.
const SHOW_TOOLS = false;
const SHOW_PRODUCTS = false;

export const dynamicParams = false;

export function generateStaticParams() {
  return getAllCategorySlugs().map(slug => ({ slug }));
}

function first(value?: string | string[]) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

function pageNumber(value: string) {
  if (!/^\d+$/.test(value)) return 1;
  const number = Number(value);
  return Number.isSafeInteger(number) && number > 0 ? number : 1;
}

function categoryPath(slug: string, page = 1, query = "") {
  const params = new URLSearchParams();
  if (query) params.set("q", query);
  if (page > 1) params.set("pagina", String(page));
  const search = params.toString();
  return `/categorias/${slug}${search ? `?${search}` : ""}`;
}

function getCategoryResults(slug: string, query: string) {
  const posts = getPostsByCategory(slug);
  const matchingSlugs = query
    ? new Set(searchPosts(query).map(post => post.slug))
    : null;
  const filteredPosts = matchingSlugs
    ? posts.filter(post => matchingSlugs.has(post.slug))
    : posts;
  return {
    posts,
    filteredPosts,
    totalPages: Math.max(1, Math.ceil(filteredPosts.length / POSTS_PER_PAGE)),
  };
}

export async function generateMetadata({
  params,
  searchParams,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category)
    return {
      title: "Categoria não encontrada",
      robots: { index: false, follow: false },
    };

  const search = await searchParams;
  const query = first(search.q).trim().slice(0, 120);
  const { posts, totalPages } = getCategoryResults(slug, query);
  const page = Math.min(pageNumber(first(search.pagina)), totalPages);
  const title = `${category.seoTitle}${page > 1 ? ` - Página ${page}` : ""}`;
  const canonical = new URL(categoryPath(slug, query ? 1 : page), site.url)
    .href;

  return {
    title,
    description: category.seoDescription,
    alternates: { canonical },
    robots: { index: !query && posts.length > 0, follow: true },
    openGraph: {
      type: "website",
      title,
      description: category.seoDescription,
      url: canonical,
      siteName: site.name,
      locale: "pt_BR",
    },
    twitter: { card: "summary", title, description: category.seoDescription },
  };
}

export default async function CategoryPage({
  params,
  searchParams,
}: PageProps) {
  const { slug } = await params;
  const category = getCategoryBySlug(slug);
  if (!category) notFound();

  const search = await searchParams;
  const query = first(search.q).trim().slice(0, 120);
  const rawPage = first(search.pagina);
  const { posts, filteredPosts, totalPages } = getCategoryResults(slug, query);
  const currentPage = Math.min(pageNumber(rawPage), totalPages);
  if (
    search.pagina !== undefined &&
    rawPage !== (currentPage > 1 ? String(currentPage) : "")
  ) {
    redirect(categoryPath(slug, currentPage, query));
  }
  const start = (currentPage - 1) * POSTS_PER_PAGE;
  const paginatedPosts = filteredPosts.slice(start, start + POSTS_PER_PAGE);
  const url = new URL(categoryPath(slug, currentPage, query), site.url).href;

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#collection`,
        url,
        name: category.heading,
        description: category.seoDescription,
        inLanguage: "pt-BR",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: paginatedPosts.map((post, index) => ({
            "@type": "ListItem",
            position: start + index + 1,
            name: post.title,
            url: new URL(`/blog/${post.slug}`, site.url).href,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: new URL("/", site.url).href,
          },
          {
            "@type": "ListItem",
            position: 2,
            name: "Categorias",
            item: new URL("/categorias", site.url).href,
          },
          {
            "@type": "ListItem",
            position: 3,
            name: category.name,
            item: new URL(categoryPath(slug), site.url).href,
          },
        ],
      },
    ],
  };

  return (
    <main className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />
      <CategoryHero
        category={category}
        totalPosts={posts.length}
        query={query}
      />
      <CategoryNavigation activeSlug={category.slug} />
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-16">
        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          <CategoryPosts
            category={category}
            posts={paginatedPosts}
            totalPosts={filteredPosts.length}
            currentPage={currentPage}
            totalPages={totalPages}
            query={query}
          />
          <div className="min-w-0 space-y-6">
            <BlogSidebar />
            <AdSlot placement="sidebar" enabled={!query && posts.length > 0} />
          </div>
        </div>
      </div>
      {SHOW_TOOLS && <CategoryTools category={category} limit={4} />}
      {SHOW_PRODUCTS && <CategoryProducts category={category} limit={3} />}
      <CategoryAbout category={category} />
      <Newsletter />
    </main>
  );
}
