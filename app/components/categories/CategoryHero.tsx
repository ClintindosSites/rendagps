import Link from "next/link";

import {
  Home,
  ChevronRight,
  Wallet,
  Banknote,
  TrendingUp,
  Rocket,
  CreditCard,
  BriefcaseBusiness,
  BookOpen,
  GraduationCap,
  Search,
  type LucideIcon,
} from "lucide-react";

import type { Category } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryHeroProps {
  category: Category;
  totalPosts: number;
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
// COMPONENTE
// ==========================================

export default function CategoryHero({
  category,
  totalPosts,
  query = "",
}: CategoryHeroProps) {
  const Icon = categoryIcons[category.slug] ?? BookOpen;

  return (
    <section
      aria-labelledby="category-title"
      className="relative isolate overflow-hidden bg-primary text-white"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="absolute -bottom-40 left-1/3 size-96 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="absolute -right-24 top-10 size-96 rounded-full border border-white/5" />

        <div className="absolute -right-12 top-24 size-72 rounded-full border border-white/5" />

        <div className="absolute right-0 top-36 size-48 rounded-full border border-white/5" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Navegação estrutural" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-sm text-emerald-100">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Home size={15} aria-hidden="true" />
                Início
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={14} className="text-emerald-300" />
            </li>

            <li>
              <Link
                href="/categorias"
                className="transition-colors hover:text-white"
              >
                Categorias
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={14} className="text-emerald-300" />
            </li>

            <li aria-current="page" className="font-semibold text-white">
              {category.name}
            </li>
          </ol>
        </nav>

        {/* Conteúdo principal */}
        <div className="relative max-w-4xl">
          {/* Ícone e identificação */}
          <div className="mb-6 flex items-center gap-4">
            <div className="flex size-16 shrink-0 items-center justify-center rounded-2xl border border-white/20 bg-white/10 backdrop-blur-sm">
              <Icon size={32} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-[0.2em] text-emerald-200">
              Educação financeira
            </span>
          </div>

          {/* Título principal */}
          <h1
            id="category-title"
            className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
          >
            {category.heading}
          </h1>

          {/* Descrição */}
          <p className="mt-6 max-w-3xl text-base leading-relaxed text-emerald-50/90 sm:text-lg lg:text-xl">
            {category.intro}
          </p>

          {/* Informações da categoria */}
          <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
            <div className="flex items-center gap-2 text-sm font-medium">
              <BookOpen
                size={19}
                className="text-emerald-300"
                aria-hidden="true"
              />

              <span>
                {totalPosts === 1
                  ? "1 artigo publicado"
                  : `${totalPosts} artigos publicados`}
              </span>
            </div>

            <div className="flex items-center gap-2 text-sm font-medium">
              <GraduationCap
                size={21}
                className="text-emerald-300"
                aria-hidden="true"
              />

              <span>Conteúdo gratuito</span>
            </div>
          </div>

          {/* Pesquisa na categoria */}
          <form
            action={`/categorias/${category.slug}`}
            method="GET"
            role="search"
            aria-label={`Pesquisar em ${category.name}`}
            className="mt-10 max-w-2xl"
          >
            <label htmlFor="category-search" className="sr-only">
              Buscar artigos nesta categoria
            </label>

            <div className="flex flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row sm:items-center">
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <Search
                  size={21}
                  className="shrink-0 text-muted"
                  aria-hidden="true"
                />

                <input
                  id="category-search"
                  type="search"
                  name="q"
                  defaultValue={query}
                  placeholder="Buscar nesta categoria..."
                  maxLength={120}
                  className="min-w-0 w-full bg-transparent py-3 text-sm text-foreground outline-none placeholder:text-muted sm:text-base"
                />
              </div>

              <button
                type="submit"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-secondary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                <Search size={18} aria-hidden="true" />
                Pesquisar
              </button>
            </div>
          </form>
        </div>
      </div>
    </section>
  );
}
