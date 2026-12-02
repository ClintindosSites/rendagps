import Link from "next/link";

import { Calculator, ArrowRight } from "lucide-react";

import { getToolBySlug } from "@/data/tools";

import type { FinancialTool } from "@/types/tool";

interface RelatedToolsProps {
  slugs?: string[];
  limit?: number;
}

export default function RelatedTools({
  slugs = [],
  limit = 3,
}: RelatedToolsProps) {
  const relatedTools = [...new Set(slugs)]
    .map(slug => getToolBySlug(slug))
    .filter(
      (tool): tool is FinancialTool => tool !== undefined && tool !== null
    )
    .slice(0, limit);

  if (relatedTools.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-tools-title"
      className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8"
    >
      {/* Cabeçalho */}
      <div className="mb-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
            <Calculator size={24} aria-hidden="true" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Coloque em prática
          </span>
        </div>

        <h2
          id="related-tools-title"
          className="text-2xl font-extrabold tracking-tight text-primary"
        >
          Ferramentas recomendadas
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Utilize nossas calculadoras financeiras gratuitas para colocar em
          prática os conhecimentos deste artigo.
        </p>
      </div>

      {/* Ferramentas */}
      <div className="space-y-4">
        {relatedTools.map(tool => (
          <Link
            key={tool.slug}
            href={`/ferramentas/${tool.slug}`}
            className="group flex flex-col gap-4 rounded-xl border border-border bg-surface p-5 transition-all hover:border-secondary hover:shadow-md sm:flex-row sm:items-center"
          >
            {/* Ícone */}
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-primary">
              <Calculator size={24} aria-hidden="true" />
            </div>

            {/* Informações */}
            <div className="min-w-0 flex-1">
              <h3 className="font-bold text-foreground transition-colors group-hover:text-secondary">
                {tool.name}
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                {tool.description}
              </p>

              <span className="mt-3 inline-flex items-center gap-2 text-sm font-semibold text-secondary">
                Utilizar ferramenta gratuita
                <ArrowRight
                  size={16}
                  aria-hidden="true"
                  className="transition-transform group-hover:translate-x-1"
                />
              </span>
            </div>
          </Link>
        ))}
      </div>

      {/* Todas as ferramentas */}
      <div className="mt-6 border-t border-emerald-200 pt-5">
        <Link
          href="/ferramentas"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-primary transition-colors hover:text-secondary"
        >
          Conheça todas as ferramentas
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
