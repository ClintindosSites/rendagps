import Link from "next/link";

import {
  Calculator,
  TrendingUp,
  Wallet,
  Banknote,
  CalendarDays,
  ShoppingCart,
  ShieldCheck,
  CheckCircle2,
  LockKeyhole,
  ArrowDown,
  type LucideIcon,
} from "lucide-react";

import { getCategoryBySlug } from "@/data/categories";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolHeroProps {
  tool: FinancialTool;
}

// ==========================================
// ÍCONES DAS FERRAMENTAS
// ==========================================

const toolIcons: Record<string, LucideIcon> = {
  "calculadora-de-juros-compostos": TrendingUp,
  "calculadora-de-salario-liquido": Wallet,
  "calculadora-de-decimo-terceiro": Banknote,
  "calculadora-de-ferias": CalendarDays,
  "calculadora-de-preco-de-venda": ShoppingCart,
  "calculadora-de-reserva-de-emergencia": ShieldCheck,
};

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolHero({ tool }: ToolHeroProps) {
  const category = getCategoryBySlug(tool.category);

  const Icon = toolIcons[tool.slug] ?? Calculator;

  return (
    <section className="relative isolate overflow-hidden bg-primary text-white">
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 overflow-hidden"
      >
        <div className="absolute -right-32 -top-32 size-96 rounded-full bg-emerald-400/10 blur-3xl" />

        <div className="absolute -bottom-40 -left-32 size-96 rounded-full bg-emerald-300/10 blur-3xl" />

        <div className="absolute right-1/4 top-1/2 size-64 rounded-full bg-secondary/20 blur-3xl" />
      </div>

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-14">
        <div className="grid items-center gap-10 lg:grid-cols-[minmax(0,1fr)_280px]">
          {/* Conteúdo principal */}
          <div className="max-w-4xl">
            {/* Identificação da ferramenta */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                <Icon
                  size={27}
                  strokeWidth={1.8}
                  className="text-emerald-200"
                  aria-hidden="true"
                />
              </div>

              {category ? (
                <Link
                  href={`/ferramentas?categoria=${encodeURIComponent(category.slug)}`}
                  className="text-xs font-bold uppercase tracking-widest text-emerald-200 transition-colors hover:text-white"
                >
                  {category.name}
                </Link>
              ) : (
                <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                  Ferramentas financeiras
                </span>
              )}
            </div>

            {/* Título principal */}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl">
              {tool.name}
            </h1>

            {/* Descrição */}
            <p className="mt-5 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
              {tool.description}
            </p>

            {/* Benefícios */}
            <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                100% gratuita
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <LockKeyhole
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                Sem cadastro
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <Calculator
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                Simulação online
              </div>
            </div>

            {/* Chamada para ação */}
            <div className="mt-8">
              <a
                href="#calculadora"
                className="group inline-flex min-h-12 items-center justify-center gap-3 rounded-xl bg-secondary px-7 py-4 text-sm font-bold text-white shadow-lg transition-colors hover:bg-emerald-700 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-white"
              >
                Utilizar calculadora
                <ArrowDown
                  size={18}
                  className="transition-transform group-hover:translate-y-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
            </div>
          </div>

          {/* Ilustração decorativa */}
          <div
            aria-hidden="true"
            className="relative hidden min-h-64 items-center justify-center lg:flex"
          >
            <div className="absolute size-64 rounded-full border border-white/10 bg-white/5" />

            <div className="absolute size-52 rounded-full border border-white/10" />

            {/* Ícone principal */}
            <div className="relative flex size-40 rotate-6 items-center justify-center rounded-4xl border border-white/20 bg-emerald-800/80 shadow-2xl backdrop-blur-sm">
              <Icon size={88} strokeWidth={1.3} className="text-emerald-100" />
            </div>

            {/* Ícone secundário */}
            <div className="absolute right-2 top-2 flex size-16 -rotate-6 items-center justify-center rounded-2xl border border-white/20 bg-emerald-700 shadow-xl">
              <Calculator
                size={32}
                strokeWidth={1.7}
                className="text-emerald-100"
              />
            </div>

            {/* Indicador decorativo */}
            <div className="absolute bottom-2 left-2 flex size-16 -rotate-6 items-center justify-center rounded-2xl border border-white/20 bg-emerald-700 shadow-xl">
              <CheckCircle2
                size={32}
                strokeWidth={1.7}
                className="text-emerald-100"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
