import Link from "next/link";

import {
  LayoutGrid,
  Wallet,
  Banknote,
  TrendingUp,
  Rocket,
  CreditCard,
  BriefcaseBusiness,
  Calculator,
  type LucideIcon,
} from "lucide-react";

import { getAllCategories } from "@/data/categories";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolsCategoriesProps {
  tools: FinancialTool[];
  activeCategory?: string;
  query?: string;
}

// ==========================================
// ÍCONES DAS CATEGORIAS
// ==========================================

const categoryIcons: Record<string, LucideIcon> = {
  "financas-pessoais": Wallet,
  "renda-extra": Banknote,
  investimentos: TrendingUp,
  empreendedorismo: Rocket,
  "dividas-e-credito": CreditCard,
  "mei-e-negocios": BriefcaseBusiness,
};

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
// ESTILOS DOS FILTROS
// ==========================================

function getLinkClassName(isActive: boolean) {
  const baseClasses =
    "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap rounded-full border px-5 py-3 text-sm font-semibold transition-all duration-200 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary";

  const activeClasses = "border-primary bg-primary text-white shadow-sm";

  const inactiveClasses =
    "border-border bg-background text-muted hover:border-secondary hover:bg-emerald-50 hover:text-primary";

  return `${baseClasses} ${isActive ? activeClasses : inactiveClasses}`;
}

// ==========================================
// ESTILOS DOS CONTADORES
// ==========================================

function getCountClassName(isActive: boolean) {
  return `inline-flex min-w-6 items-center justify-center rounded-full px-2 py-0.5 text-xs font-bold ${
    isActive ? "bg-white/20 text-white" : "bg-slate-200/70 text-muted"
  }`;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolsCategories({
  tools,
  activeCategory = "",
  query = "",
}: ToolsCategoriesProps) {
  const categories = getAllCategories();

  // Contabilizar ferramentas por categoria.
  const categoryCounts = new Map<string, number>();

  for (const tool of tools) {
    categoryCounts.set(
      tool.category,
      (categoryCounts.get(tool.category) ?? 0) + 1
    );
  }

  // Exibir somente categorias que possuem ferramentas.
  const availableCategories = categories.filter(
    category => (categoryCounts.get(category.slug) ?? 0) > 0
  );

  const isAllActive = !activeCategory;

  if (tools.length === 0) {
    return null;
  }

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
        {/* Cabeçalho */}
        <div className="mb-5">
          <div className="flex items-center gap-2">
            <LayoutGrid
              size={19}
              className="text-secondary"
              aria-hidden="true"
            />

            <h2 className="text-base font-bold text-foreground">
              Encontre a ferramenta ideal
            </h2>
          </div>

          <p className="mt-2 text-sm text-muted">
            Filtre nossas calculadoras financeiras por assunto.
          </p>
        </div>

        {/* Navegação */}
        <nav aria-label="Categorias de ferramentas financeiras">
          <ul className="flex items-center gap-3 overflow-x-auto px-1 pb-3 pt-1">
            {/* Todas as ferramentas */}
            <li className="shrink-0">
              <Link
                href={buildFilterUrl("", query)}
                aria-current={isAllActive ? "page" : undefined}
                className={getLinkClassName(isAllActive)}
              >
                <LayoutGrid size={17} aria-hidden="true" />
                Todas
                <span className={getCountClassName(isAllActive)}>
                  {tools.length}
                </span>
              </Link>
            </li>

            {/* Categorias disponíveis */}
            {availableCategories.map(category => {
              const Icon = categoryIcons[category.slug] ?? Calculator;

              const isActive = activeCategory === category.slug;

              const count = categoryCounts.get(category.slug) ?? 0;

              return (
                <li key={category.slug} className="shrink-0">
                  <Link
                    href={buildFilterUrl(category.slug, query)}
                    aria-current={isActive ? "page" : undefined}
                    className={getLinkClassName(isActive)}
                  >
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />

                    {category.name}

                    <span className={getCountClassName(isActive)}>{count}</span>
                  </Link>
                </li>
              );
            })}
          </ul>
        </nav>
      </div>
    </section>
  );
}
