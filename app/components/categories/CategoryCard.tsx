import Link from "next/link";

import {
  Wallet,
  Banknote,
  TrendingUp,
  Rocket,
  CreditCard,
  BriefcaseBusiness,
  BookOpen,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import type { Category } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryCardProps {
  category: Category;
  totalPosts?: number;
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
// COMPONENTE
// ==========================================

export default function CategoryCard({
  category,
  totalPosts,
}: CategoryCardProps) {
  const Icon = categoryIcons[category.slug] ?? BookOpen;

  return (
    <Link
      href={`/categorias/${category.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/50 hover:shadow-lg focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transform-none sm:p-8"
    >
      {/* Ícone da categoria */}
      <div
        className={`mb-6 flex size-14 shrink-0 items-center justify-center rounded-2xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${category.background} ${category.color}`}
      >
        <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {/* Nome da categoria */}
      <h3 className="text-xl font-extrabold tracking-tight text-foreground transition-colors group-hover:text-primary">
        {category.name}
      </h3>

      {/* Descrição */}
      <p className="mb-6 mt-3 flex-1 text-sm leading-relaxed text-muted sm:text-base">
        {category.description}
      </p>

      {/* Quantidade de artigos */}
      {typeof totalPosts === "number" && (
        <div className="mb-5 flex items-center gap-2 text-xs font-medium text-muted">
          <BookOpen size={16} className="shrink-0" aria-hidden="true" />

          <span>
            {totalPosts === 0
              ? "Conteúdos em breve"
              : totalPosts === 1
                ? "1 artigo publicado"
                : `${totalPosts} artigos publicados`}
          </span>
        </div>
      )}

      {/* Chamada para ação */}
      <div className="flex items-center justify-between gap-3 border-t border-border pt-5">
        <span className="text-sm font-bold text-secondary transition-colors group-hover:text-primary">
          Explorar categoria
        </span>

        <ArrowRight
          size={19}
          className="shrink-0 text-secondary transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
          aria-hidden="true"
        />
      </div>
    </Link>
  );
}
