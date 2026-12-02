import { MessageCircleQuestion, Plus, Minus } from "lucide-react";

import { getToolContentBySlug } from "@/data/tool-content";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolFAQProps {
  tool: FinancialTool;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolFAQ({ tool }: ToolFAQProps) {
  const content = getToolContentBySlug(tool.slug);

  const faqs = content?.faqs ?? [];

  // Não renderizar caso não existam perguntas.
  if (faqs.length === 0) {
    return null;
  }

  return (
    <section
      id="perguntas-frequentes"
      aria-labelledby="tool-faq-title"
      className="scroll-mt-28 border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        <div className="mx-auto max-w-4xl">
          {/* Cabeçalho da seção */}
          <div className="mb-10">
            {/* Identificação */}
            <div className="mb-5 flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <MessageCircleQuestion
                  size={26}
                  strokeWidth={1.8}
                  aria-hidden="true"
                />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Esclareça suas dúvidas
              </span>
            </div>

            {/* Título */}
            <h2
              id="tool-faq-title"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Perguntas frequentes
            </h2>

            {/* Descrição */}
            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              Confira as principais dúvidas sobre a ferramenta{" "}
              {tool.name.toLocaleLowerCase("pt-BR")} e entenda melhor como
              utilizar esta calculadora financeira.
            </p>
          </div>

          {/* Perguntas e respostas */}
          <div className="space-y-4">
            {faqs.map((faq, index) => (
              <details
                key={`${tool.slug}-faq-${index}`}
                open={index === 0}
                className="group overflow-hidden rounded-xl border border-border bg-surface shadow-sm transition-colors hover:border-secondary/50 open:border-secondary"
              >
                {/* Pergunta */}
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 rounded-xl px-5 py-5 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-secondary sm:px-6 sm:py-6 [&::-webkit-details-marker]:hidden">
                  <span className="text-sm font-bold leading-relaxed text-foreground transition-colors group-open:text-primary sm:text-base">
                    {faq.question}
                  </span>

                  {/* Indicador de abertura */}
                  <span
                    aria-hidden="true"
                    className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-50 text-secondary transition-colors group-open:bg-emerald-100"
                  >
                    <Plus
                      size={19}
                      strokeWidth={2}
                      className="group-open:hidden"
                    />

                    <Minus
                      size={19}
                      strokeWidth={2}
                      className="hidden group-open:block"
                    />
                  </span>
                </summary>

                {/* Resposta */}
                <div className="px-5 pb-6 sm:px-6">
                  <div className="border-t border-border pt-5">
                    <p className="whitespace-pre-line text-sm leading-relaxed text-muted sm:text-base">
                      {faq.answer}
                    </p>
                  </div>
                </div>
              </details>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
