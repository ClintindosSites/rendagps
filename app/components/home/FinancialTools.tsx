import Link from "next/link";

import { Calculator, ArrowRight, CheckCircle2 } from "lucide-react";

import ToolCard from "@/app/components/tools/ToolCard";

import { getFeaturedTools } from "@/data/tools";

const benefits = [
  "100% gratuitas",
  "Sem necessidade de cadastro",
  "Simulações instantâneas",
];

export default function FinancialTools() {
  const tools = getFeaturedTools(6);

  if (tools.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="financial-tools-title"
      className="relative overflow-hidden bg-primary py-16 text-white lg:py-24"
    >
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-40 -top-40 h-125 w-125 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 -left-40 h-100 w-100 rounded-full bg-emerald-500/10 blur-3xl"
      />

      <div className="relative mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-emerald-400/10 px-4 py-2">
            <Calculator
              size={17}
              className="text-emerald-300"
              aria-hidden="true"
            />

            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Simplifique sua vida financeira
            </span>
          </div>

          <h2
            id="financial-tools-title"
            className="text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl"
          >
            Ferramentas financeiras{" "}
            <span className="text-emerald-300">gratuitas</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
            Faça cálculos, simule investimentos, organize suas finanças e
            planeje seus próximos passos com nossas ferramentas financeiras
            online.
          </p>
        </div>

        {/* Benefícios */}
        <div className="mb-12 flex flex-wrap items-center justify-center gap-x-8 gap-y-4">
          {benefits.map(benefit => (
            <div key={benefit} className="flex items-center gap-2">
              <CheckCircle2
                size={18}
                className="text-emerald-300"
                aria-hidden="true"
              />

              <span className="text-sm font-medium text-emerald-50">
                {benefit}
              </span>
            </div>
          ))}
        </div>

        {/* Grid de ferramentas */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {tools.map(tool => (
            <ToolCard key={tool.slug} tool={tool} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/ferramentas"
            className="inline-flex items-center justify-center gap-3 rounded-lg border border-emerald-300/40 bg-white/5 px-7 py-4 text-sm font-semibold text-white transition-colors hover:border-emerald-300 hover:bg-white/10"
          >
            Ver todas as ferramentas
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        <p className="mx-auto mt-6 max-w-2xl text-center text-xs leading-relaxed text-emerald-100/70">
          Nossas ferramentas possuem finalidade educativa e fornecem estimativas
          que não substituem orientações profissionais.
        </p>
      </div>
    </section>
  );
}
