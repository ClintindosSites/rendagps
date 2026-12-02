import Link from "next/link";

import { Home, ChevronRight } from "lucide-react";

import { site } from "@/data/site";

interface BreadcrumbItem {
  label: string;
  href: string;
}

interface PostBreadcrumbProps {
  title: string;
  slug: string;
  category?: {
    name: string;
    slug: string;
  };
}

export default function PostBreadcrumb({
  title,
  slug,
  category,
}: PostBreadcrumbProps) {
  const items: BreadcrumbItem[] = [
    {
      label: "Início",
      href: "/",
    },
    {
      label: "Blog",
      href: "/blog",
    },
  ];

  if (category) {
    items.push({
      label: category.name,
      href: `/categorias/${category.slug}`,
    });
  }

  items.push({
    label: title,
    href: `/blog/${slug}`,
  });

  // Dados estruturados para SEO
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, site.url).href,
    })),
  };

  return (
    <>
      {/* Dados estruturados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Navegação */}
      <nav aria-label="Caminho de navegação" className="mb-8">
        <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-sm leading-relaxed text-muted">
          {items.map((item, index) => {
            const isFirst = index === 0;
            const isLast = index === items.length - 1;

            return (
              <li key={item.href} className="flex min-w-0 items-center gap-2">
                {!isFirst && (
                  <ChevronRight
                    size={14}
                    aria-hidden="true"
                    className="shrink-0 text-slate-400"
                  />
                )}

                {isLast ? (
                  <span
                    aria-current="page"
                    className="font-medium text-primary"
                  >
                    {item.label}
                  </span>
                ) : (
                  <Link
                    href={item.href}
                    className="inline-flex items-center gap-1.5 transition-colors hover:text-secondary"
                  >
                    {isFirst && (
                      <Home size={15} aria-hidden="true" className="shrink-0" />
                    )}

                    {item.label}
                  </Link>
                )}
              </li>
            );
          })}
        </ol>
      </nav>
    </>
  );
}
