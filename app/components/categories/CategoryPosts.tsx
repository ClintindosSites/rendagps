import Link from "next/link";

import {
  BookOpen,
  SearchX,
  CalendarDays,
  ArrowRight,
  X,
  ChevronLeft,
  ChevronRight,
} from "lucide-react";

import PostCard from "@/app/components/blog/PostCard";

import type { Category } from "@/data/categories";
import type { PostMetadata } from "@/types/post";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryPostsProps {
  category: Category;
  posts: PostMetadata[];
  totalPosts: number;
  currentPage?: number;
  totalPages?: number;
  query?: string;
}

// ==========================================
// GERAR URL DA PAGINAÇÃO
// ==========================================

function buildPageUrl(slug: string, page: number, query: string) {
  const params = new URLSearchParams();

  if (query.trim()) {
    params.set("q", query.trim());
  }

  if (page > 1) {
    params.set("pagina", String(page));
  }

  const search = params.toString();

  return `/categorias/${slug}${search ? `?${search}` : ""}`;
}

// ==========================================
// GERAR NÚMEROS DA PAGINAÇÃO
// ==========================================

function getPaginationItems(
  currentPage: number,
  totalPages: number
): (number | string)[] {
  const pages = new Set<number>([1, totalPages]);

  for (let page = currentPage - 2; page <= currentPage + 2; page++) {
    if (page >= 1 && page <= totalPages) {
      pages.add(page);
    }
  }

  const sortedPages = [...pages].sort((a, b) => a - b);

  const items: (number | string)[] = [];

  sortedPages.forEach((page, index) => {
    const previousPage = sortedPages[index - 1];

    if (index > 0 && page - previousPage > 1) {
      items.push(`ellipsis-${page}`);
    }

    items.push(page);
  });

  return items;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function CategoryPosts({
  category,
  posts,
  totalPosts,
  currentPage = 1,
  totalPages = 1,
  query = "",
}: CategoryPostsProps) {
  const hasQuery = query.trim().length > 0;

  const categoryUrl = `/categorias/${category.slug}`;

  const paginationItems = getPaginationItems(currentPage, totalPages);

  const EmptyIcon = hasQuery ? SearchX : BookOpen;

  return (
    <section aria-labelledby="category-posts-title" className="min-w-0">
      {/* Cabeçalho */}
      <div className="mb-8">
        <div className="mb-3 flex items-center gap-2">
          <BookOpen size={18} className="text-secondary" aria-hidden="true" />

          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Explore nossos conteúdos
          </span>
        </div>

        <h2
          id="category-posts-title"
          className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
        >
          Artigos sobre {category.name.toLocaleLowerCase("pt-BR")}
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Aprenda e desenvolva seus conhecimentos com nossos artigos, guias e
          conteúdos gratuitos.
        </p>
      </div>

      {/* Pesquisa ativa */}
      {hasQuery && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
          <p className="min-w-0 wrap-break-word text-sm text-primary">
            Resultados para: <strong>{query}</strong>
          </p>

          <Link
            href={categoryUrl}
            className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-primary transition-colors hover:text-secondary"
          >
            <X size={16} aria-hidden="true" />
            Limpar pesquisa
          </Link>
        </div>
      )}

      {/* Quantidade de resultados */}
      <div className="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-4">
        <p className="text-sm font-medium text-muted">
          {totalPosts === 1
            ? "1 artigo encontrado"
            : `${totalPosts} artigos encontrados`}
        </p>

        {posts.length > 0 && (
          <div className="flex items-center gap-2 text-xs font-medium text-muted">
            <CalendarDays size={16} aria-hidden="true" />
            Mais recentes
          </div>
        )}
      </div>

      {/* Lista de artigos */}
      {posts.length > 0 ? (
        <div className="grid items-stretch gap-6 sm:grid-cols-2">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} variant="default" />
          ))}
        </div>
      ) : (
        /* Estado vazio */
        <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-14 text-center sm:px-10 sm:py-20">
          <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl bg-emerald-50 text-secondary">
            <EmptyIcon size={36} strokeWidth={1.6} aria-hidden="true" />
          </div>

          <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
            {hasQuery ? "Nenhum artigo encontrado" : "Novos conteúdos em breve"}
          </h3>

          <p className="mx-auto mt-4 max-w-md text-sm leading-relaxed text-muted sm:text-base">
            {hasQuery
              ? "Não encontramos artigos relacionados à sua pesquisa nesta categoria. Experimente utilizar outras palavras-chave."
              : "Estamos preparando novos artigos e guias para ajudar você a desenvolver seus conhecimentos nesta categoria."}
          </p>

          <Link
            href={hasQuery ? categoryUrl : "/blog"}
            className="mt-8 inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3 text-sm font-bold text-white transition-colors hover:bg-primary"
          >
            {hasQuery
              ? "Ver todos os artigos da categoria"
              : "Explorar outros artigos"}

            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      )}

      {/* Paginação */}
      {totalPages > 1 && posts.length > 0 && (
        <nav
          aria-label="Paginação dos artigos da categoria"
          className="mt-12 border-t border-border pt-8"
        >
          <ul className="flex flex-wrap items-center justify-center gap-2">
            {/* Página anterior */}
            {currentPage > 1 && (
              <li>
                <Link
                  href={buildPageUrl(category.slug, currentPage - 1, query)}
                  aria-label="Página anterior"
                  className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-secondary hover:text-secondary"
                >
                  <ChevronLeft size={20} aria-hidden="true" />
                </Link>
              </li>
            )}

            {/* Números das páginas */}
            {paginationItems.map(item => {
              if (typeof item === "string") {
                return (
                  <li key={item} aria-hidden="true" className="px-2 text-muted">
                    ...
                  </li>
                );
              }

              const isActive = item === currentPage;

              return (
                <li key={item}>
                  <Link
                    href={buildPageUrl(category.slug, item, query)}
                    aria-label={`Página ${item}`}
                    aria-current={isActive ? "page" : undefined}
                    className={`flex size-10 items-center justify-center rounded-lg border text-sm font-bold transition-colors ${
                      isActive
                        ? "border-primary bg-primary text-white"
                        : "border-border bg-surface text-muted hover:border-secondary hover:text-secondary"
                    }`}
                  >
                    {item}
                  </Link>
                </li>
              );
            })}

            {/* Próxima página */}
            {currentPage < totalPages && (
              <li>
                <Link
                  href={buildPageUrl(category.slug, currentPage + 1, query)}
                  aria-label="Próxima página"
                  className="flex size-10 items-center justify-center rounded-lg border border-border bg-surface text-muted transition-colors hover:border-secondary hover:text-secondary"
                >
                  <ChevronRight size={20} aria-hidden="true" />
                </Link>
              </li>
            )}
          </ul>

          <p className="mt-5 text-center text-xs text-muted">
            Página {currentPage} de {totalPages}
          </p>
        </nav>
      )}
    </section>
  );
}
