import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  TrendingUp,
  Wallet,
  BookOpen,
  Calculator,
} from "lucide-react";

const benefits = [
  {
    icon: Wallet,
    title: "Educação financeira",
  },
  {
    icon: BookOpen,
    title: "Conteúdos gratuitos",
  },
  {
    icon: Calculator,
    title: "Ferramentas práticas",
  },
];

export default function Hero() {
  return (
    <section
      aria-labelledby="hero-title"
      className="relative overflow-hidden bg-primary text-white"
    >
      <div className="relative flex min-h-145 items-center lg:min-h-155">
        {/* Imagem de fundo */}
        <Image
          src="/images/home/hero.webp"
          alt=""
          fill
          preload
          sizes="100vw"
          className="object-cover object-[70%_center] lg:object-center"
        />

        {/* Overlay desktop */}
        <div
          aria-hidden="true"
          className="absolute inset-0 hidden bg-linear-to-r from-[#032e23] via-[#064e3b]/90 to-[#064e3b]/10 lg:block"
        />

        {/* Overlay mobile */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-[#032e23]/85 lg:hidden"
        />

        {/* Conteúdo principal */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-5 py-16 md:px-8 lg:py-24">
          <div className="max-w-2xl">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-400/30 bg-emerald-400/10 px-4 py-2">
              <TrendingUp
                size={16}
                className="text-emerald-300"
                aria-hidden="true"
              />

              <span className="text-xs font-semibold uppercase tracking-wider text-emerald-200">
                Seu futuro começa aqui
              </span>
            </div>

            <h1
              id="hero-title"
              className="text-4xl font-extrabold leading-tight tracking-tight sm:text-5xl lg:text-6xl"
            >
              Aprenda a ganhar, organizar e{" "}
              <span className="text-emerald-300">
                multiplicar seu dinheiro.
              </span>
            </h1>

            <p className="mt-6 max-w-xl text-base leading-relaxed text-emerald-50/90 sm:text-lg">
              Descubra estratégias de finanças pessoais, renda extra,
              investimentos e empreendedorismo para tomar melhores decisões e
              construir um futuro financeiro mais seguro.
            </p>

            {/* Chamadas para ação */}
            <div className="mt-8 flex flex-col gap-4 sm:flex-row sm:flex-wrap">
              <Link
                href="/blog"
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-white px-6 py-4 text-sm font-bold text-primary transition hover:bg-emerald-50"
              >
                Explorar conteúdos
                <ArrowRight size={18} aria-hidden="true" />
              </Link>

              <Link
                href="/ferramentas"
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-emerald-300/50 bg-white/5 px-6 py-4 text-sm font-semibold text-white backdrop-blur-sm transition hover:bg-white/15"
              >
                <Calculator size={18} aria-hidden="true" />
                Ferramentas gratuitas
              </Link>
            </div>

            <p className="mt-6 text-xs text-emerald-200/80">
              Conhecimento acessível para todas as etapas da sua vida
              financeira.
            </p>
          </div>
        </div>
      </div>

      {/* Barra de benefícios */}
      <div className="relative border-t border-white/10 bg-[#032e23]">
        <div className="mx-auto grid max-w-7xl gap-5 px-5 py-6 sm:grid-cols-3 md:px-8">
          {benefits.map(benefit => {
            const Icon = benefit.icon;

            return (
              <div
                key={benefit.title}
                className="flex items-center justify-center gap-3"
              >
                <Icon
                  size={22}
                  className="shrink-0 text-emerald-300"
                  aria-hidden="true"
                />

                <span className="text-sm font-medium text-emerald-50">
                  {benefit.title}
                </span>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
