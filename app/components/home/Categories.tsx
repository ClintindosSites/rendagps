import Link from "next/link";

import {
  Wallet,
  Banknote,
  TrendingUp,
  BriefcaseBusiness,
  CreditCard,
  Building2,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import { categories } from "@/data/categories";

const categoryIcons: Record<string, LucideIcon> = {
  wallet: Wallet,
  banknote: Banknote,
  "trending-up": TrendingUp,
  "briefcase-business": BriefcaseBusiness,
  "credit-card": CreditCard,
  "building-2": Building2,
};

export default function Categories() {
  return (
    <section
      aria-labelledby="categories-title"
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho da seção */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Explore por categoria
          </span>

          <h2
            id="categories-title"
            className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Qual é o seu próximo passo financeiro?
          </h2>

          <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
            Encontre conteúdos, estratégias e orientações para cada etapa da sua
            jornada financeira.
          </p>
        </div>

        {/* Grid de categorias */}
        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(category => {
            const Icon = categoryIcons[category.icon] ?? Wallet;

            return (
              <Link
                key={category.slug}
                href={`/categorias/${category.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-secondary/40 hover:shadow-lg motion-reduce:transform-none motion-reduce:transition-none lg:p-8"
              >
                {/* Ícone */}
                <div
                  className={`mb-5 flex h-14 w-14 items-center justify-center rounded-xl transition-transform duration-300 group-hover:scale-110 motion-reduce:transform-none ${category.background} ${category.color}`}
                >
                  <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Título */}
                <h3 className="text-xl font-bold text-foreground transition-colors group-hover:text-primary">
                  {category.name}
                </h3>

                {/* Descrição */}
                <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
                  {category.description}
                </p>

                {/* Chamada para ação */}
                <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-secondary">
                  <span>Explorar conteúdos</span>

                  <ArrowRight
                    size={17}
                    aria-hidden="true"
                    className="transition-transform duration-300 group-hover:translate-x-1 motion-reduce:transform-none"
                  />
                </div>
              </Link>
            );
          })}
        </div>

        {/* CTA secundário */}
        <div className="mt-10 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 rounded-lg border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Ver todos os conteúdos
            <ArrowRight size={17} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
