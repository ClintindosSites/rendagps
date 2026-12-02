import Link from "next/link";

import { BookOpen, Search, ChevronRight } from "lucide-react";

interface BlogHeroProps {
  query?: string;
  category?: string;
}

export default function BlogHero({ query = "", category = "" }: BlogHeroProps) {
  return (
    <section className="relative overflow-hidden bg-primary text-white">
      {/* Elementos decorativos */}
      <div
        aria-hidden="true"
        className="absolute -right-32 -top-32 h-96 w-96 rounded-full bg-emerald-400/10 blur-3xl"
      />

      <BookOpen
        size={340}
        strokeWidth={0.5}
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 right-10 hidden -rotate-12 text-white/5 lg:block"
      />

      <div className="relative mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-20">
        {/* Breadcrumb */}
        <nav
          aria-label="Breadcrumb"
          className="mb-8 flex items-center gap-2 text-sm text-emerald-100/70"
        >
          <Link href="/" className="transition hover:text-white">
            Início
          </Link>

          <ChevronRight size={15} />

          <span aria-current="page" className="font-medium text-white">
            Blog
          </span>
        </nav>

        <div className="max-w-3xl">
          <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2">
            <BookOpen size={16} className="text-emerald-300" />

            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Blog Renda GPS
            </span>
          </div>

          <h1 className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl">
            Conhecimento para transformar sua{" "}
            <span className="text-emerald-300">vida financeira.</span>
          </h1>

          <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
            Aprenda sobre finanças pessoais, renda extra, investimentos e
            empreendedorismo com conteúdos práticos para todas as etapas da sua
            vida financeira.
          </p>

          {/* Pesquisa */}
          <form
            action="/blog"
            method="GET"
            role="search"
            className="mt-8 flex max-w-2xl items-center gap-3 rounded-xl bg-white p-2 shadow-xl"
          >
            {category && (
              <input type="hidden" name="categoria" value={category} />
            )}

            <Search
              size={22}
              className="ml-2 shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              type="search"
              name="q"
              defaultValue={query}
              maxLength={120}
              aria-label="Pesquisar artigos"
              placeholder="O que você deseja aprender?"
              className="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground outline-none sm:text-base"
            />

            <button
              type="submit"
              className="cursor-pointer rounded-lg bg-secondary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary sm:px-6"
            >
              Pesquisar
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
