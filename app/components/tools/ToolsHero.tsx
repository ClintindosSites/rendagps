import Link from "next/link";

import {
  Home,
  ChevronRight,
  Calculator,
  Search,
  CheckCircle2,
  LockKeyhole,
  TrendingUp,
  Wallet,
} from "lucide-react";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolsHeroProps {
  totalTools: number;
  query?: string;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolsHero({ totalTools, query = "" }: ToolsHeroProps) {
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

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-16">
        {/* Breadcrumb */}
        <nav aria-label="Breadcrumb" className="mb-10">
          <ol className="flex flex-wrap items-center gap-2 text-xs text-emerald-100 sm:text-sm">
            <li>
              <Link
                href="/"
                className="inline-flex items-center gap-2 transition-colors hover:text-white"
              >
                <Home size={16} aria-hidden="true" />
                Início
              </Link>
            </li>

            <li aria-hidden="true">
              <ChevronRight size={15} />
            </li>

            <li aria-current="page" className="font-semibold text-white">
              Ferramentas financeiras
            </li>
          </ol>
        </nav>

        {/* Conteúdo principal */}
        <div className="grid items-center gap-12 lg:grid-cols-[minmax(0,1fr)_320px]">
          <div className="max-w-4xl">
            {/* Identificação */}
            <div className="mb-6 flex items-center gap-3">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/10">
                <Calculator
                  size={27}
                  strokeWidth={1.8}
                  className="text-emerald-200"
                  aria-hidden="true"
                />
              </div>

              <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                Simplifique suas finanças
              </span>
            </div>

            {/* Título principal */}
            <h1 className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl xl:text-6xl">
              Calculadoras e ferramentas
              <span className="block text-emerald-300">
                financeiras gratuitas
              </span>
            </h1>

            {/* Descrição */}
            <p className="mt-6 max-w-3xl text-base leading-relaxed text-emerald-50/85 sm:text-lg">
              Simule investimentos, calcule seu salário, organize suas finanças
              e planeje suas decisões financeiras de maneira simples e prática
              com as ferramentas gratuitas do Renda GPS.
            </p>

            {/* Benefícios */}
            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-4">
              <div className="flex items-center gap-2 text-sm font-medium">
                <Calculator
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />

                {totalTools === 1
                  ? "1 ferramenta"
                  : `${totalTools} ferramentas`}
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <CheckCircle2
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                100% gratuitas
              </div>

              <div className="flex items-center gap-2 text-sm font-medium">
                <LockKeyhole
                  size={19}
                  className="text-emerald-300"
                  aria-hidden="true"
                />
                Sem cadastro
              </div>
            </div>

            {/* Formulário de pesquisa */}
            <form
              action="/ferramentas"
              method="GET"
              role="search"
              aria-label="Pesquisar ferramentas financeiras"
              className="mt-10 flex max-w-2xl flex-col gap-2 rounded-2xl bg-white p-2 shadow-xl sm:flex-row"
            >
              <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
                <Search
                  size={22}
                  className="shrink-0 text-muted"
                  aria-hidden="true"
                />

                <input
                  type="search"
                  name="q"
                  defaultValue={query}
                  maxLength={120}
                  aria-label="Pesquisar calculadora"
                  placeholder="Qual calculadora você procura?"
                  className="min-h-12 w-full min-w-0 bg-transparent text-sm text-foreground outline-none placeholder:text-muted focus-visible:ring-2 focus-visible:ring-secondary"
                />
              </div>

              <button
                type="submit"
                className="inline-flex min-h-12 items-center justify-center gap-2 rounded-xl bg-secondary px-7 py-3 text-sm font-bold text-white transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
              >
                Buscar
                <Search size={17} aria-hidden="true" />
              </button>
            </form>
          </div>

          {/* Ilustração decorativa */}
          <div
            aria-hidden="true"
            className="relative hidden min-h-80 items-center justify-center lg:flex"
          >
            <div className="absolute size-72 rounded-full border border-white/10 bg-white/5" />

            <div className="absolute size-60 rounded-full border border-white/10" />

            {/* Calculadora principal */}
            <div className="relative flex size-48 rotate-6 items-center justify-center rounded-4xl border border-white/20 bg-emerald-800/80 shadow-2xl backdrop-blur-sm">
              <Calculator
                size={112}
                strokeWidth={1.3}
                className="text-emerald-100"
              />
            </div>

            {/* Ícone de investimentos */}
            <div className="absolute right-2 top-5 flex size-20 -rotate-6 items-center justify-center rounded-2xl border border-white/20 bg-emerald-700 shadow-xl">
              <TrendingUp
                size={38}
                strokeWidth={1.7}
                className="text-emerald-100"
              />
            </div>

            {/* Ícone financeiro */}
            <div className="absolute bottom-5 left-2 flex size-20 -rotate-6 items-center justify-center rounded-2xl border border-white/20 bg-emerald-700 shadow-xl">
              <Wallet
                size={38}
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
