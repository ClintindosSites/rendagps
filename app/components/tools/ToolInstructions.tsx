import {
  BookOpen,
  Calculator,
  Lightbulb,
  CheckCircle2,
  ListOrdered,
} from "lucide-react";

import { getToolContentBySlug } from "@/data/tool-content";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolInstructionsProps {
  tool: FinancialTool;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolInstructions({ tool }: ToolInstructionsProps) {
  const content = getToolContentBySlug(tool.slug);

  if (!content) {
    return null;
  }

  return (
    <section
      id="como-utilizar"
      aria-labelledby="tool-instructions-title"
      className="scroll-mt-28 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8 lg:p-12">
          {/* Identificação */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <BookOpen size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Guia de utilização
            </span>
          </div>

          {/* Título principal */}
          <h2
            id="tool-instructions-title"
            className="max-w-4xl text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            {content.instructionsTitle}
          </h2>

          {/* Introdução */}
          <div className="mt-6 max-w-4xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
            {content.introduction.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>

          {/* Passo a passo */}
          {content.steps.length > 0 && (
            <div className="mt-10 rounded-xl border border-border bg-surface p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <ListOrdered
                  size={24}
                  className="shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <h3 className="text-lg font-extrabold text-foreground sm:text-xl">
                  Passo a passo
                </h3>
              </div>

              <ol className="mt-6 space-y-5">
                {content.steps.map((step, index) => (
                  <li key={index} className="flex items-start gap-4">
                    <span
                      aria-hidden="true"
                      className="flex size-9 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-primary"
                    >
                      {index + 1}
                    </span>

                    <p className="pt-1.5 text-sm leading-relaxed text-muted sm:text-base">
                      {step}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          )}

          {/* Conteúdo educativo */}
          {content.sections.map((section, index) => (
            <div key={index} className="mt-10 border-t border-border pt-10">
              <h3 className="max-w-4xl text-xl font-extrabold tracking-tight text-foreground sm:text-2xl">
                {section.title}
              </h3>

              <div className="mt-5 max-w-4xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
                {section.paragraphs.map((paragraph, paragraphIndex) => (
                  <p key={paragraphIndex}>{paragraph}</p>
                ))}
              </div>

              {/* Lista complementar */}
              {!!section.items?.length && (
                <ul className="mt-6 max-w-4xl space-y-4">
                  {section.items.map((item, itemIndex) => (
                    <li key={itemIndex} className="flex items-start gap-3">
                      <CheckCircle2
                        size={20}
                        strokeWidth={1.8}
                        className="mt-0.5 shrink-0 text-secondary"
                        aria-hidden="true"
                      />

                      <span className="text-sm leading-relaxed text-muted sm:text-base">
                        {item}
                      </span>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          ))}

          {/* Fórmulas matemáticas */}
          {!!content.formulas?.length && (
            <div className="mt-10 border-t border-border pt-10">
              <div className="flex items-center gap-3">
                <Calculator
                  size={25}
                  className="shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  Fórmulas utilizadas
                </h3>
              </div>

              <div className="mt-8 space-y-6">
                {content.formulas.map((formula, index) => (
                  <div
                    key={index}
                    className="rounded-xl border border-border bg-surface p-5 sm:p-8"
                  >
                    <h4 className="text-lg font-bold text-foreground">
                      {formula.title}
                    </h4>

                    {formula.description && (
                      <p className="mt-3 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
                        {formula.description}
                      </p>
                    )}

                    {/* Expressão matemática */}
                    <div className="mt-6 overflow-x-auto rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-8 text-center">
                      <p className="whitespace-nowrap font-mono text-lg font-bold text-primary sm:text-xl lg:text-2xl">
                        {formula.expression}
                      </p>
                    </div>

                    {/* Variáveis */}
                    {formula.variables.length > 0 && (
                      <div className="mt-6">
                        <h5 className="text-sm font-bold text-foreground">
                          Onde:
                        </h5>

                        <dl className="mt-4 space-y-3">
                          {formula.variables.map(variable => (
                            <div
                              key={variable.symbol}
                              className="flex items-start gap-3"
                            >
                              <dt className="flex min-w-9 shrink-0 items-center justify-center rounded-lg bg-emerald-100 px-2 py-1 font-mono text-sm font-bold text-primary">
                                {variable.symbol}
                              </dt>

                              <dd className="pt-1 text-sm leading-relaxed text-muted">
                                {variable.description}
                              </dd>
                            </div>
                          ))}
                        </dl>
                      </div>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Exemplos práticos */}
          {!!content.examples?.length && (
            <div className="mt-10 border-t border-border pt-10">
              <div className="flex items-center gap-3">
                <Lightbulb
                  size={25}
                  className="shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  Exemplos práticos
                </h3>
              </div>

              <div className="mt-8 grid gap-6 lg:grid-cols-2">
                {content.examples.map((example, index) => (
                  <div
                    key={index}
                    className="flex flex-col rounded-xl border border-border bg-surface p-5 sm:p-7"
                  >
                    <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                      Exemplo {index + 1}
                    </span>

                    <h4 className="mt-3 text-lg font-bold leading-snug text-foreground">
                      {example.title}
                    </h4>

                    <p className="mt-4 text-sm leading-relaxed text-muted">
                      {example.description}
                    </p>

                    {/* Dados do exemplo */}
                    <dl className="my-6 flex-1 divide-y divide-border rounded-xl border border-border bg-background px-4">
                      {example.items.map((item, itemIndex) => (
                        <div
                          key={itemIndex}
                          className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 py-3.5"
                        >
                          <dt className="text-sm text-muted">{item.label}</dt>

                          <dd className="text-sm font-bold text-foreground">
                            {item.value}
                          </dd>
                        </div>
                      ))}
                    </dl>

                    {/* Resultado */}
                    <div className="rounded-xl border border-emerald-200 bg-emerald-50 p-5">
                      <span className="text-xs font-bold uppercase tracking-wide text-primary">
                        {example.resultLabel}
                      </span>

                      <p className="mt-2 wrap-break-word text-2xl font-extrabold text-secondary sm:text-3xl">
                        {example.result}
                      </p>
                    </div>

                    {example.explanation && (
                      <p className="mt-5 text-sm leading-relaxed text-muted">
                        {example.explanation}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
