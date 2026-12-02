import Link from "next/link";

import { Calculator, SearchX, LayoutGrid, ArrowRight, X } from "lucide-react";

import ToolCard from "@/app/components/tools/ToolCard";

import { getCategoryBySlug } from "@/data/categories";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolsGridProps {
  tools: FinancialTool[];
  query?: string;
  activeCategory?: string;
}

// ==========================================
// CONSTRUIR URL DOS FILTROS
// ==========================================

function buildFilterUrl(category: string, query: string) {
  const params = new URLSearchParams();

  if (category) {
    params.set("categoria", category);
  }

  if (query.trim()) {
    params.set("q", query.trim());
  }

  const search = params.toString();

  return `/ferramentas${search ? `?${search}` : ""}`;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolsGrid({
  tools,
  query = "",
  activeCategory = "",
}: ToolsGridProps) {
  const normalizedQuery = query.trim();

  const hasQuery = normalizedQuery.length > 0;

  const hasCategory = activeCategory.length > 0;

  const hasFilters = hasQuery || hasCategory;

  const category = hasCategory ? getCategoryBySlug(activeCategory) : undefined;

  const EmptyIcon = hasFilters ? SearchX : Calculator;

  return (
    <section
      id="ferramentas"
      aria-labelledby="tools-grid-title"
      className="scroll-mt-28 bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        {/* Cabeçalho da seção */}
        <div className="mb-10 max-w-3xl">
          {/* Identificação */}
          <div className="mb-4 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <Calculator size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Simplifique sua vida financeira
            </span>
          </div>

          {/* Título */}
          <h2
            id="tools-grid-title"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {category
              ? `Ferramentas de ${category.name.toLocaleLowerCase("pt-BR")}`
              : "Explore nossas ferramentas financeiras"}
          </h2>

          {/* Descrição */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Utilize nossas calculadoras gratuitas para planejar suas finanças,
            simular diferentes cenários e tomar decisões mais conscientes.
          </p>
        </div>

        {/* Filtros ativos */}
        {hasFilters && (
          <div className="mb-8 rounded-xl border border-emerald-200 bg-emerald-50 p-4 sm:p-5">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex min-w-0 flex-wrap items-center gap-3">
                <span className="text-sm font-semibold text-primary">
                  Filtros ativos:
                </span>

                {/* Pesquisa ativa */}
                {hasQuery && (
                  <Link
                    href={buildFilterUrl(activeCategory, "")}
                    aria-label={`Remover pesquisa: ${normalizedQuery}`}
                    className="inline-flex min-w-0 max-w-full items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-secondary hover:text-secondary"
                  >
                    <span className="min-w-0 break-all">
                      Pesquisa: {normalizedQuery}
                    </span>

                    <X size={15} className="shrink-0" aria-hidden="true" />
                  </Link>
                )}

                {/* Categoria ativa */}
                {hasCategory && (
                  <Link
                    href={buildFilterUrl("", normalizedQuery)}
                    aria-label={`Remover filtro de categoria: ${category?.name ?? activeCategory}`}
                    className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-white px-4 py-2 text-xs font-semibold text-primary transition-colors hover:border-secondary hover:text-secondary"
                  >
                    {category?.name ?? activeCategory}

                    <X size={15} className="shrink-0" aria-hidden="true" />
                  </Link>
                )}
              </div>

              {/* Limpar todos os filtros */}
              <Link
                href="/ferramentas"
                className="inline-flex shrink-0 items-center gap-2 text-xs font-bold text-primary transition-colors hover:text-secondary"
              >
                <X size={16} aria-hidden="true" />
                Limpar todos
              </Link>
            </div>
          </div>
        )}

        {/* Quantidade de resultados */}
        <div className="mb-8 flex flex-wrap items-center justify-between gap-3 border-b border-border pb-5">
          <p className="text-sm font-medium text-muted">
            {tools.length === 1
              ? "1 ferramenta encontrada"
              : `${tools.length} ferramentas encontradas`}
          </p>

          {tools.length > 0 && (
            <div className="flex items-center gap-2 text-xs font-medium text-muted">
              <LayoutGrid size={17} aria-hidden="true" />
              Ferramentas gratuitas
            </div>
          )}
        </div>

        {/* Grid de ferramentas */}
        {tools.length > 0 ? (
          <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {tools.map(tool => (
              <ToolCard key={tool.slug} tool={tool} />
            ))}
          </div>
        ) : (
          /* Estado vazio */
          <div className="rounded-2xl border border-dashed border-border bg-surface px-6 py-16 text-center sm:px-10 sm:py-24">
            <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl bg-emerald-100 text-secondary">
              <EmptyIcon size={38} strokeWidth={1.6} aria-hidden="true" />
            </div>

            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              {hasFilters
                ? "Nenhuma ferramenta encontrada"
                : "Novas ferramentas em breve"}
            </h3>

            <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
              {hasFilters
                ? "Não encontramos ferramentas relacionadas à sua pesquisa ou aos filtros selecionados. Experimente utilizar outras palavras-chave ou limpar os filtros."
                : "Estamos desenvolvendo novas calculadoras financeiras para ajudar você a organizar suas finanças e planejar seus objetivos."}
            </p>

            <Link
              href={hasFilters ? "/ferramentas" : "/blog"}
              className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-secondary px-7 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
            >
              {hasFilters
                ? "Ver todas as ferramentas"
                : "Explorar nossos artigos"}

              <ArrowRight
                size={18}
                className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                aria-hidden="true"
              />
            </Link>
          </div>
        )}
      </div>
    </section>
  );
}
