import type { Metadata } from "next";

import Link from "next/link";

import { Newspaper, SearchX, X } from "lucide-react";

import { getAllPosts, searchPosts } from "@/lib/blog";

import { categories } from "@/data/categories";
import { site } from "@/data/site";

import BlogHero from "@/app/components/blog/BlogHero";
import BlogCategories from "@/app/components/blog/BlogCategories";
import BlogSidebar from "@/app/components/blog/BlogSidebar";
import BlogPagination from "@/app/components/blog/BlogPagination";
import PostCard from "@/app/components/blog/PostCard";

interface BlogPageProps {
  searchParams: Promise<{
    q?: string | string[];
    categoria?: string | string[];
    pagina?: string | string[];
  }>;
}

const POSTS_PER_PAGE = 9;

function getParam(value?: string | string[]) {
  return Array.isArray(value) ? (value[0] ?? "") : (value ?? "");
}

export async function generateMetadata({
  searchParams,
}: BlogPageProps): Promise<Metadata> {
  const params = await searchParams;

  const query = getParam(params.q).trim();

  const category = categories.find(
    item => item.slug === getParam(params.categoria)
  );

  const page = Math.max(1, Number.parseInt(getParam(params.pagina), 10) || 1);

  const canonical = new URL("/blog", site.url);

  if (page > 1 && !query && !category) {
    canonical.searchParams.set("pagina", String(page));
  }

  const title = query
    ? `Resultados para "${query}"`
    : category
      ? `Artigos sobre ${category.name}`
      : page > 1
        ? `Blog de Educação Financeira - Página ${page}`
        : "Blog de Finanças Pessoais e Renda Extra";

  const description =
    "Aprenda sobre finanças pessoais, renda extra, investimentos e empreendedorismo com artigos e guias práticos do Renda GPS.";

  return {
    title,
    description,

    alternates: {
      canonical:
        category && !query
          ? `${site.url}/categorias/${category.slug}`
          : canonical.href,
    },

    robots: {
      index: !query && !category,
      follow: true,
    },

    openGraph: {
      type: "website",
      title,
      description,
      url: canonical.href,
      siteName: site.name,
      locale: "pt_BR",
    },
  };
}

export default async function BlogPage({ searchParams }: BlogPageProps) {
  const params = await searchParams;

  const query = getParam(params.q).trim().slice(0, 120);

  const category = categories.find(
    item => item.slug === getParam(params.categoria)
  );

  const activeCategory = category?.slug ?? "";

  const requestedPage = Math.max(
    1,
    Number.parseInt(getParam(params.pagina), 10) || 1
  );

  // Pesquisa nos artigos MDX
  let posts = query ? searchPosts(query) : getAllPosts();

  // Filtro por categoria
  if (activeCategory) {
    posts = posts.filter(post => post.category === activeCategory);
  }

  // Paginação
  const totalPosts = posts.length;

  const totalPages = Math.max(1, Math.ceil(totalPosts / POSTS_PER_PAGE));

  const currentPage = Math.min(requestedPage, totalPages);

  const startIndex = (currentPage - 1) * POSTS_PER_PAGE;

  const paginatedPosts = posts.slice(startIndex, startIndex + POSTS_PER_PAGE);

  const hasFilters = Boolean(query || activeCategory);

  return (
    <main className="bg-background">
      <BlogHero query={query} category={activeCategory} />

      <BlogCategories activeCategory={activeCategory} query={query} />

      <section
        aria-labelledby="blog-posts-title"
        className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-16"
      >
        <div className="grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* Publicações */}
          <div className="min-w-0">
            {/* Cabeçalho */}
            <div className="mb-8">
              <div className="mb-3 flex items-center gap-2">
                <Newspaper size={20} className="text-secondary" />

                <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                  Conhecimento que transforma
                </span>
              </div>

              <h2
                id="blog-posts-title"
                className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
              >
                {query
                  ? `Resultados para "${query}"`
                  : category
                    ? category.name
                    : "Últimas publicações"}
              </h2>

              <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
                {category
                  ? `Explore nossos conteúdos sobre ${category.name.toLowerCase()}.`
                  : "Explore nossos artigos e desenvolva seus conhecimentos financeiros."}
              </p>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
                <span className="text-sm text-muted">
                  <strong className="text-foreground">{totalPosts}</strong>

                  {totalPosts === 1
                    ? " artigo encontrado"
                    : " artigos encontrados"}
                </span>

                {hasFilters && (
                  <Link
                    href="/blog"
                    className="inline-flex items-center gap-2 text-sm font-semibold text-secondary hover:underline"
                  >
                    <X size={16} />
                    Limpar filtros
                  </Link>
                )}
              </div>
            </div>

            {/* Lista de artigos */}
            {paginatedPosts.length > 0 ? (
              <div className="grid gap-6 sm:grid-cols-2">
                {paginatedPosts.map(post => (
                  <PostCard key={post.slug} post={post} />
                ))}
              </div>
            ) : (
              <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center">
                <div className="mx-auto mb-6 flex h-20 w-20 items-center justify-center rounded-full bg-emerald-50">
                  <SearchX size={36} className="text-secondary" />
                </div>

                <h3 className="text-xl font-bold text-foreground">
                  Nenhum artigo encontrado
                </h3>

                <p className="mx-auto mt-3 max-w-md text-sm leading-relaxed text-muted">
                  Tente pesquisar utilizando outras palavras ou explore nossas
                  categorias de conteúdo.
                </p>

                <Link
                  href="/blog"
                  className="mt-6 inline-flex rounded-lg bg-secondary px-6 py-3 text-sm font-bold text-white transition hover:bg-primary"
                >
                  Ver todos os artigos
                </Link>
              </div>
            )}

            {/* Paginação */}
            <BlogPagination
              currentPage={currentPage}
              totalPages={totalPages}
              query={query}
              category={activeCategory}
            />
          </div>

          {/* Sidebar */}
          <BlogSidebar />
        </div>
      </section>
    </main>
  );
}
