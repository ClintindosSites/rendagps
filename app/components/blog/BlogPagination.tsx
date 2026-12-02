import Link from "next/link";

import { ChevronLeft, ChevronRight } from "lucide-react";

interface BlogPaginationProps {
  currentPage: number;
  totalPages: number;
  query?: string;
  category?: string;
}

export default function BlogPagination({
  currentPage,
  totalPages,
  query = "",
  category = "",
}: BlogPaginationProps) {
  if (totalPages <= 1) {
    return null;
  }

  function getPageUrl(page: number) {
    const params = new URLSearchParams();

    if (query) {
      params.set("q", query);
    }

    if (category) {
      params.set("categoria", category);
    }

    if (page > 1) {
      params.set("pagina", String(page));
    }

    const search = params.toString();

    return search ? `/blog?${search}` : "/blog";
  }

  const pages = Array.from(
    { length: totalPages },
    (_, index) => index + 1
  ).filter(
    page =>
      page === 1 || page === totalPages || Math.abs(page - currentPage) <= 1
  );

  const buttonClass =
    "inline-flex h-10 min-w-10 items-center justify-center rounded-lg border border-border bg-surface px-3 text-sm font-semibold text-muted transition hover:border-secondary hover:text-secondary";

  return (
    <nav
      aria-label="Paginação do blog"
      className="mt-12 flex flex-wrap items-center justify-center gap-2"
    >
      {currentPage > 1 && (
        <Link
          href={getPageUrl(currentPage - 1)}
          aria-label="Página anterior"
          className={buttonClass}
        >
          <ChevronLeft size={18} />
        </Link>
      )}

      {pages.map((page, index) => (
        <div key={page} className="flex items-center gap-2">
          {index > 0 && page - pages[index - 1] > 1 && (
            <span className="px-1 text-muted">...</span>
          )}

          <Link
            href={getPageUrl(page)}
            aria-label={`Página ${page}`}
            aria-current={page === currentPage ? "page" : undefined}
            className={
              page === currentPage
                ? "inline-flex h-10 min-w-10 items-center justify-center rounded-lg bg-primary px-3 text-sm font-bold text-white"
                : buttonClass
            }
          >
            {page}
          </Link>
        </div>
      ))}

      {currentPage < totalPages && (
        <Link
          href={getPageUrl(currentPage + 1)}
          aria-label="Próxima página"
          className={buttonClass}
        >
          <ChevronRight size={18} />
        </Link>
      )}
    </nav>
  );
}
