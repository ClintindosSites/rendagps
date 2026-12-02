import Link from "next/link";

import { Calculator, ArrowRight } from "lucide-react";

import ToolCard from "@/app/components/tools/ToolCard";

import { getToolsByCategory } from "@/data/tools";

import type { Category } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryToolsProps {
  category: Category;
  limit?: number;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function CategoryTools({
  category,
  limit = 4,
}: CategoryToolsProps) {
  const tools = getToolsByCategory(category.slug).slice(0, Math.max(0, limit));

  // Não renderizar a seção caso não existam
  // ferramentas relacionadas à categoria.
  if (tools.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="category-tools-title"
      className="border-y border-emerald-100 bg-emerald-50/50"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        {/* Cabeçalho da seção */}
        <div className="mb-10 max-w-3xl">
          {/* Identificação */}
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <Calculator size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Planeje suas finanças
            </span>
          </div>

          {/* Título */}
          <h2
            id="category-tools-title"
            className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl"
          >
            Ferramentas financeiras relacionadas
          </h2>

          {/* Descrição */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Coloque seus conhecimentos sobre{" "}
            {category.name.toLocaleLowerCase("pt-BR")} em prática com nossas
            calculadoras e ferramentas financeiras gratuitas.
          </p>
        </div>

        {/* Grid de ferramentas */}
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {tools.map(tool => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* Chamada para ação */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/ferramentas"
            className="group inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            Ver todas as ferramentas
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
