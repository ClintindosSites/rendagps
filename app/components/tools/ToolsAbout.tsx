import Link from "next/link";

import {
  BookOpen,
  Calculator,
  Target,
  ChartNoAxesCombined,
  GraduationCap,
  ShieldCheck,
  LockKeyhole,
  ArrowUpRight,
  ArrowRight,
} from "lucide-react";

import { getAllCategories } from "@/data/categories";

// ==========================================
// BENEFÍCIOS DAS FERRAMENTAS
// ==========================================

const benefits = [
  {
    title: "Praticidade",
    description:
      "Realize cálculos financeiros de maneira simples, sem precisar desenvolver fórmulas ou planilhas complexas.",
    icon: Calculator,
  },
  {
    title: "Planejamento financeiro",
    description:
      "Organize suas metas, estime valores e desenvolva estratégias para alcançar seus objetivos financeiros.",
    icon: Target,
  },
  {
    title: "Simulação de cenários",
    description:
      "Compare diferentes valores, prazos, taxas e possibilidades antes de tomar uma decisão financeira.",
    icon: ChartNoAxesCombined,
  },
  {
    title: "Educação financeira",
    description:
      "Compreenda melhor os conceitos financeiros e desenvolva mais autonomia na administração do seu dinheiro.",
    icon: GraduationCap,
  },
];

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolsAbout() {
  const categories = getAllCategories();

  return (
    <section
      aria-labelledby="tools-about-title"
      className="border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        <div className="rounded-2xl border border-border bg-background p-6 shadow-sm sm:p-8 lg:p-12">
          {/* Identificação */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <BookOpen size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Educação e planejamento financeiro
            </span>
          </div>

          {/* Introdução */}
          <div className="max-w-4xl">
            <h2
              id="tools-about-title"
              className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
            >
              Como as ferramentas financeiras podem ajudar você?
            </h2>

            <div className="mt-6 space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Organizar suas finanças, administrar seu dinheiro e planejar o
                futuro pode se tornar mais fácil quando você consegue visualizar
                os números e compreender diferentes cenários. As ferramentas
                financeiras ajudam a transformar informações complexas em
                resultados mais fáceis de interpretar.
              </p>

              <p>
                O Renda GPS disponibiliza calculadoras financeiras gratuitas
                para auxiliar trabalhadores, empreendedores, investidores e
                pessoas que desejam desenvolver uma relação mais organizada e
                consciente com o dinheiro.
              </p>

              <p>
                Com nossas ferramentas, você pode simular a evolução de
                investimentos, estimar valores trabalhistas, calcular preços de
                venda e planejar sua reserva de emergência de acordo com sua
                realidade financeira.
              </p>
            </div>
          </div>

          {/* O que são calculadoras financeiras */}
          <div className="mt-10 border-t border-border pt-10">
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              O que são calculadoras financeiras?
            </h3>

            <div className="mt-4 max-w-4xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                Calculadoras financeiras são ferramentas que utilizam fórmulas
                matemáticas e critérios específicos para estimar valores
                relacionados ao dinheiro, investimentos, rendimentos, despesas e
                planejamento financeiro.
              </p>

              <p>
                Elas permitem realizar simulações a partir das informações
                fornecidas pelo usuário, facilitando a comparação de
                possibilidades e a compreensão dos fatores que influenciam cada
                resultado.
              </p>
            </div>
          </div>

          {/* Benefícios */}
          <div className="mt-10 border-t border-border pt-10">
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Por que utilizar nossas calculadoras?
            </h3>

            <p className="mt-4 max-w-3xl text-sm leading-relaxed text-muted sm:text-base">
              Nossas ferramentas são desenvolvidas com foco na simplicidade, na
              educação financeira e na aplicação prática dos conhecimentos
              apresentados no portal.
            </p>

            <div className="mt-8 grid gap-5 sm:grid-cols-2">
              {benefits.map(benefit => {
                const Icon = benefit.icon;

                return (
                  <div
                    key={benefit.title}
                    className="flex flex-col rounded-xl border border-border bg-surface p-6 transition-colors hover:border-secondary/40"
                  >
                    <div className="mb-4 flex size-12 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                      <Icon size={25} strokeWidth={1.8} aria-hidden="true" />
                    </div>

                    <h4 className="text-base font-bold text-foreground">
                      {benefit.title}
                    </h4>

                    <p className="mt-3 text-sm leading-relaxed text-muted">
                      {benefit.description}
                    </p>
                  </div>
                );
              })}
            </div>
          </div>

          {/* Como utilizar */}
          <div className="mt-10 border-t border-border pt-10">
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Como utilizar as ferramentas financeiras?
            </h3>

            <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
              Para realizar uma simulação, escolha a calculadora relacionada ao
              seu objetivo e siga as instruções apresentadas na página.
            </p>

            <ol className="mt-6 max-w-4xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              {[
                "Escolha a ferramenta financeira adequada ao cálculo que deseja realizar.",
                "Preencha os campos solicitados com os valores correspondentes à sua realidade.",
                "Realize a simulação e analise os resultados apresentados.",
                "Altere os valores para comparar diferentes cenários e possibilidades.",
                "Consulte as explicações, fórmulas e conteúdos educativos disponíveis na página.",
              ].map((step, index) => (
                <li key={step} className="flex items-start gap-4">
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-emerald-100 text-sm font-bold text-primary">
                    {index + 1}
                  </span>

                  <span className="pt-1">{step}</span>
                </li>
              ))}
            </ol>
          </div>

          {/* Privacidade */}
          <div className="mt-10 border-t border-border pt-10">
            <div className="flex items-center gap-3">
              <LockKeyhole
                size={24}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                Segurança e privacidade
              </h3>
            </div>

            <div className="mt-4 max-w-4xl space-y-4 text-sm leading-relaxed text-muted sm:text-base">
              <p>
                As calculadoras do Renda GPS são destinadas a simulações
                financeiras e não exigem a identificação pessoal do visitante
                para realizar os cálculos.
              </p>

              <p>
                Para sua segurança, não informe senhas, documentos pessoais,
                dados bancários ou outras informações confidenciais nos campos
                das ferramentas financeiras.
              </p>
            </div>
          </div>

          {/* Categorias relacionadas */}
          {categories.length > 0 && (
            <div className="mt-10 border-t border-border pt-10">
              <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
                Amplie seus conhecimentos financeiros
              </h3>

              <p className="mt-4 max-w-4xl text-sm leading-relaxed text-muted sm:text-base">
                Além das calculadoras financeiras, o Renda GPS reúne conteúdos
                educativos para ajudar você a compreender diferentes aspectos da
                vida financeira. Explore nossas categorias e continue
                desenvolvendo seus conhecimentos.
              </p>

              <div className="mt-6 flex flex-wrap gap-3">
                {categories.map(category => (
                  <Link
                    key={category.slug}
                    href={`/categorias/${category.slug}`}
                    className="inline-flex items-center gap-2 rounded-full border border-border bg-surface px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-secondary hover:bg-emerald-50 hover:text-secondary"
                  >
                    {category.name}

                    <ArrowUpRight size={15} aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <Link
                href="/blog"
                className="group mt-8 inline-flex items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-primary"
              >
                Explorar todos os artigos
                <ArrowRight
                  size={17}
                  className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </Link>
            </div>
          )}

          {/* Transparência e responsabilidade */}
          <aside className="mt-10 rounded-xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
            <div className="flex items-start gap-4">
              <ShieldCheck
                size={28}
                strokeWidth={1.8}
                className="shrink-0 text-secondary"
                aria-hidden="true"
              />

              <div>
                <h3 className="text-base font-bold text-primary">
                  Transparência e responsabilidade
                </h3>

                <div className="mt-3 space-y-3 text-sm leading-relaxed text-slate-600">
                  <p>
                    As ferramentas financeiras do Renda GPS possuem finalidade
                    exclusivamente educativa, informativa e estimativa. Os
                    resultados apresentados dependem dos valores informados, das
                    fórmulas utilizadas e dos critérios de cada cálculo.
                  </p>

                  <p>
                    As simulações podem não contemplar todos os impostos, taxas,
                    descontos, alterações legislativas ou condições específicas
                    aplicáveis à sua situação.
                  </p>

                  <p>
                    Nenhuma simulação representa garantia de rentabilidade ou
                    substitui a orientação individualizada de profissionais
                    qualificados nas áreas financeira, contábil ou jurídica.
                  </p>
                </div>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </section>
  );
}
