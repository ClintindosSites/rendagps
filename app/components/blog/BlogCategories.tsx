import Link from "next/link";

import { LayoutGrid } from "lucide-react";

import { categories } from "@/data/categories";

interface BlogCategoriesProps {
  activeCategory?: string;
  query?: string;
}

export default function BlogCategories({
  activeCategory = "",
  query = "",
}: BlogCategoriesProps) {
  function getCategoryUrl(slug?: string) {
    const params = new URLSearchParams();

    if (query) {
      params.set("q", query);
    }

    if (slug) {
      params.set("categoria", slug);
    }

    const search = params.toString();

    return search ? `/blog?${search}` : "/blog";
  }

  const baseClass =
    "inline-flex shrink-0 items-center gap-2 whitespace-nowrap rounded-full border px-5 py-2.5 text-sm font-semibold transition-colors";

  const activeClass = "border-primary bg-primary text-white";

  const inactiveClass =
    "border-border bg-surface text-muted hover:border-secondary hover:text-secondary";

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <nav
          aria-label="Filtrar artigos por categoria"
          className="flex items-center gap-3 overflow-x-auto py-5"
        >
          <Link
            href={getCategoryUrl()}
            aria-current={!activeCategory ? "page" : undefined}
            className={`${baseClass} ${
              !activeCategory ? activeClass : inactiveClass
            }`}
          >
            <LayoutGrid size={16} />
            Todos os artigos
          </Link>

          {categories.map(category => {
            const isActive = activeCategory === category.slug;

            return (
              <Link
                key={category.slug}
                href={getCategoryUrl(category.slug)}
                aria-current={isActive ? "page" : undefined}
                className={`${baseClass} ${
                  isActive ? activeClass : inactiveClass
                }`}
              >
                {category.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </section>
  );
}
