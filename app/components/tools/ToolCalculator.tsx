import Link from "next/link";

import {
  Calculator,
  ShieldCheck,
  LockKeyhole,
  Clock,
  ArrowLeft,
} from "lucide-react";

import type { ComponentType } from "react";
import type { FinancialTool } from "@/types/tool";
import CompoundInterestCalculator from "./calculators/CompoundINterestCalculator";
import NetSalaryCalculator from "./calculators/NetSalaryCalculator";
import ThirteenthSalaryCalculator from "./calculators/ThirteenthSalaryCalculator";
import VacationCalculator from "./calculators/VacationCalculator";
import SellingPriceCalculator from "./calculators/SellingPriceCalculator";
import EmergencyFundCalculator from "./calculators/EmerfencyFundCalculator";
// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolCalculatorProps {
  tool: FinancialTool;
}

// ==========================================
// REGISTRO DAS CALCULADORAS
// ==========================================

const calculatorComponents: Partial<Record<string, ComponentType>> = {
  "calculadora-de-juros-compostos": CompoundInterestCalculator,

  "calculadora-de-salario-liquido": NetSalaryCalculator,

  "calculadora-de-decimo-terceiro": ThirteenthSalaryCalculator,

  "calculadora-de-ferias": VacationCalculator,

  "calculadora-de-preco-de-venda": SellingPriceCalculator,

  "calculadora-de-reserva-de-emergencia": EmergencyFundCalculator,
};
// ==========================================
// VERIFICAR DISPONIBILIDADE
// ==========================================

export function isCalculatorAvailable(slug: string): boolean {
  return Object.prototype.hasOwnProperty.call(calculatorComponents, slug);
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function ToolCalculator({ tool }: ToolCalculatorProps) {
  const CalculatorComponent = isCalculatorAvailable(tool.slug)
    ? calculatorComponents[tool.slug]
    : undefined;

  return (
    <section
      id="calculadora"
      aria-labelledby="calculator-title"
      className="scroll-mt-28 bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-16">
        {/* Container principal */}
        <div className="overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
          {/* Cabeçalho da calculadora */}
          <div className="border-b border-border p-6 sm:p-8">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div className="flex items-center gap-4">
                {/* Ícone */}
                <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                  <Calculator size={30} strokeWidth={1.8} aria-hidden="true" />
                </div>

                {/* Identificação */}
                <div>
                  <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                    Ferramenta financeira
                  </span>

                  <h2
                    id="calculator-title"
                    className="mt-1 text-xl font-extrabold tracking-tight text-foreground sm:text-2xl"
                  >
                    {CalculatorComponent ? "Realize sua simulação" : tool.name}
                  </h2>
                </div>
              </div>

              {/* Disponibilidade */}
              {CalculatorComponent && (
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-primary">
                  <span
                    aria-hidden="true"
                    className="size-2 rounded-full bg-secondary"
                  />
                  Calculadora online
                </div>
              )}
            </div>

            <p className="mt-5 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              {CalculatorComponent
                ? "Preencha os campos abaixo com suas informações para realizar uma simulação e analisar os resultados."
                : tool.description}
            </p>
          </div>

          {/* Área da calculadora */}
          <div className="p-5 sm:p-8 lg:p-10">
            {CalculatorComponent ? (
              <CalculatorComponent />
            ) : (
              /* Ferramenta ainda indisponível */
              <div className="rounded-2xl border border-dashed border-border bg-background px-6 py-14 text-center sm:py-20">
                <div className="mx-auto mb-6 flex size-20 items-center justify-center rounded-2xl bg-emerald-100 text-secondary">
                  <Clock size={38} strokeWidth={1.6} aria-hidden="true" />
                </div>

                <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                  Calculadora em desenvolvimento
                </h3>

                <p className="mx-auto mt-4 max-w-lg text-sm leading-relaxed text-muted sm:text-base">
                  Estamos preparando esta ferramenta para oferecer uma
                  experiência simples e prática de simulação financeira.
                </p>

                <Link
                  href="/ferramentas"
                  className="group mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-3.5 text-sm font-bold text-white transition-colors hover:bg-primary"
                >
                  <ArrowLeft
                    size={18}
                    className="transition-transform group-hover:-translate-x-1 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                  Ver outras ferramentas
                </Link>
              </div>
            )}
          </div>

          {/* Rodapé da calculadora */}
          {CalculatorComponent && (
            <div className="border-t border-border bg-background px-6 py-5 sm:px-8">
              <div className="flex flex-wrap items-center gap-x-8 gap-y-4">
                <div className="flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
                  <LockKeyhole
                    size={17}
                    className="shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  Não é necessário realizar cadastro
                </div>

                <div className="flex items-center gap-2 text-xs font-medium text-muted sm:text-sm">
                  <ShieldCheck
                    size={18}
                    className="shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  Resultados educativos e estimativos
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
