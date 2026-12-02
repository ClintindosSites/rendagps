import Link from "next/link";

import {
  LayoutGrid,
  Wallet,
  Banknote,
  TrendingUp,
  Rocket,
  CreditCard,
  BriefcaseBusiness,
  BookOpen,
  type LucideIcon,
} from "lucide-react";

import { getAllCategories } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryNavigationProps {
  activeSlug?: string;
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
// ESTILOS DOS LINKS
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
// COMPONENTE
// ==========================================

export default function CategoryNavigation({
  activeSlug,
}: CategoryNavigationProps) {
  const categories = getAllCategories();

  const isAllActive = !activeSlug;

  return (
    <section className="border-b border-border bg-surface">
      <div className="mx-auto max-w-7xl px-5 py-6 md:px-8">
        {/* Identificação da navegação */}
        <div className="mb-4 flex items-center gap-2">
          <LayoutGrid size={18} className="text-secondary" aria-hidden="true" />

          <span className="text-sm font-bold text-foreground">
            Explore nossas categorias
          </span>
        </div>

        {/* Navegação horizontal */}
        <nav aria-label="Categorias do Renda GPS">
          <ul className="flex items-center gap-3 overflow-x-auto px-1 pb-3 pt-1">
            {/* Todas as categorias */}
            <li className="shrink-0">
              <Link
                href="/categorias"
                aria-current={isAllActive ? "page" : undefined}
                className={getLinkClassName(isAllActive)}
              >
                <LayoutGrid size={17} aria-hidden="true" />
                Todas
              </Link>
            </li>

            {/* Categorias individuais */}
            {categories.map(category => {
              const Icon = categoryIcons[category.slug] ?? BookOpen;

              const isActive = activeSlug === category.slug;

              return (
                <li key={category.slug} className="shrink-0">
                  <Link
                    href={`/categorias/${category.slug}`}
                    aria-current={isActive ? "page" : undefined}
                    className={getLinkClassName(isActive)}
                  >
                    <Icon size={17} strokeWidth={1.8} aria-hidden="true" />

                    {category.name}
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
