import Link from "next/link";

import { Home, ChevronRight } from "lucide-react";

import { site } from "@/data/site";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolBreadcrumbProps {
  tool: FinancialTool;
}

// ==========================================
// TIPAGEM DOS ITENS
// ==========================================

interface BreadcrumbItem {
  label: string;
  href: string;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolBreadcrumb({ tool }: ToolBreadcrumbProps) {
  // ========================================
  // ITENS DA NAVEGAÇÃO
  // ========================================

  const items: BreadcrumbItem[] = [
    {
      label: "Início",
      href: "/",
    },
    {
      label: "Ferramentas",
      href: "/ferramentas",
    },
    {
      label: tool.name,
      href: `/ferramentas/${tool.slug}`,
    },
  ];

  // ========================================
  // DADOS ESTRUTURADOS — SEO
  // ========================================

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",

    itemListElement: items.map((item, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: item.label,
      item: new URL(item.href, site.url).toString(),
    })),
  };

  // ========================================
  // RENDERIZAÇÃO
  // ========================================

  return (
    <>
      {/* Dados estruturados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(breadcrumbSchema).replace(/</g, "\\u003c"),
        }}
      />

      {/* Navegação estrutural */}
      <div className="border-b border-border bg-surface">
        <div className="mx-auto max-w-7xl px-5 py-4 md:px-8">
          <nav aria-label="Navegação estrutural">
            <ol className="flex flex-wrap items-center gap-x-2 gap-y-2 text-xs sm:text-sm">
              {items.map((item, index) => {
                const isFirst = index === 0;

                const isLast = index === items.length - 1;

                return (
                  <li
                    key={item.href}
                    className="flex min-w-0 max-w-full items-center gap-2"
                  >
                    {/* Separador */}
                    {!isFirst && (
                      <ChevronRight
                        size={15}
                        strokeWidth={1.8}
                        className="shrink-0 text-muted/60"
                        aria-hidden="true"
                      />
                    )}

                    {/* Página atual */}
                    {isLast ? (
                      <span
                        aria-current="page"
                        className="min-w-0 wrap-break-word font-semibold text-primary"
                      >
                        {item.label}
                      </span>
                    ) : (
                      /* Links anteriores */
                      <Link
                        href={item.href}
                        className="inline-flex items-center gap-2 font-medium text-muted transition-colors hover:text-secondary"
                      >
                        {isFirst && (
                          <Home
                            size={16}
                            strokeWidth={1.8}
                            className="shrink-0"
                            aria-hidden="true"
                          />
                        )}

                        {item.label}
                      </Link>
                    )}
                  </li>
                );
              })}
            </ol>
          </nav>
        </div>
      </div>
    </>
  );
}
