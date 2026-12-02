import Link from "next/link";

import { Calculator, ArrowRight } from "lucide-react";

import ToolCard from "@/app/components/tools/ToolCard";

import { isCalculatorAvailable } from "@/app/components/tools/ToolCalculator";

import { tools } from "@/data/tools";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface RelatedToolsProps {
  tool: FinancialTool;
  limit?: number;
}

// ==========================================
// SELECIONAR FERRAMENTAS RELACIONADAS
// ==========================================

function getRelatedTools(
  currentTool: FinancialTool,
  limit: number
): FinancialTool[] {
  if (!Number.isFinite(limit) || limit <= 0) {
    return [];
  }

  return (
    tools

      // Excluir a ferramenta atual e ferramentas
      // que ainda não estão disponíveis.
      .filter(
        item =>
          item.slug !== currentTool.slug && isCalculatorAvailable(item.slug)
      )

      // Calcular a relevância de cada ferramenta.
      .map(item => {
        let score = 0;

        // Prioridade para a mesma categoria.
        if (item.category === currentTool.category) {
          score += 10;
        }

        // Prioridade secundária para destaques.
        if (item.featured) {
          score += 2;
        }

        return {
          tool: item,
          score,
        };
      })

      // Ordenar por relevância.
      .sort((a, b) => b.score - a.score)

      // Limitar a quantidade de ferramentas.
      .slice(0, Math.floor(limit))

      // Retornar somente os dados das ferramentas.
      .map(item => item.tool)
  );
}

// ==========================================
// COMPONENTE
// ==========================================

export default function RelatedTools({ tool, limit = 4 }: RelatedToolsProps) {
  const relatedTools = getRelatedTools(tool, limit);

  // Não renderizar caso não existam
  // outras calculadoras disponíveis.
  if (relatedTools.length === 0) {
    return null;
  }

  return (
    <section
      id="ferramentas-relacionadas"
      aria-labelledby="related-tools-title"
      className="scroll-mt-28 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        {/* Cabeçalho da seção */}
        <div className="mb-10 flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-3xl">
            {/* Identificação */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <Calculator size={26} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Continue explorando
              </span>
            </div>

            {/* Título */}
            <h2
              id="related-tools-title"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Outras ferramentas financeiras
            </h2>

            {/* Descrição */}
            <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
              Conheça outras calculadoras gratuitas que podem ajudar você a
              organizar suas finanças, realizar simulações e planejar seus
              objetivos financeiros.
            </p>
          </div>

          {/* CTA desktop */}
          <Link
            href="/ferramentas"
            className="group hidden shrink-0 items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-primary lg:inline-flex"
          >
            Ver todas as ferramentas
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>

        {/* Grid de ferramentas */}
        <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {relatedTools.map(relatedTool => (
            <ToolCard key={relatedTool.slug} tool={relatedTool} />
          ))}
        </div>

        {/* CTA mobile */}
        <div className="mt-10 flex justify-center lg:hidden">
          <Link
            href="/ferramentas"
            className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-3.5 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
          >
            Ver todas as ferramentas
            <ArrowRight
              size={18}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
