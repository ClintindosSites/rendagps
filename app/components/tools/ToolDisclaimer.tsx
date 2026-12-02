import Link from "next/link";

import { ShieldCheck, CheckCircle2, BookOpen, ArrowRight } from "lucide-react";

import { getToolContentBySlug } from "@/data/tool-content";

import type { FinancialTool } from "@/types/tool";

// ==========================================
// PROPRIEDADES
// ==========================================

interface ToolDisclaimerProps {
  tool: FinancialTool;
}

// ==========================================
// AVISOS PADRÃO
// ==========================================

const defaultDisclaimer = [
  "Os resultados apresentados por esta ferramenta possuem finalidade exclusivamente educativa, informativa e estimativa.",

  "Os valores calculados dependem das informações fornecidas pelo usuário, das fórmulas utilizadas e dos critérios adotados em cada simulação.",

  "Os resultados podem não contemplar todos os impostos, taxas, descontos, alterações legislativas ou condições específicas aplicáveis à sua situação.",

  "Esta ferramenta não substitui a orientação individualizada de profissionais qualificados nas áreas financeira, contábil ou jurídica.",
];

// ==========================================
// COMPONENTE
// ==========================================

export default function ToolDisclaimer({ tool }: ToolDisclaimerProps) {
  const content = getToolContentBySlug(tool.slug);

  // Recuperar avisos específicos da ferramenta.
  const customDisclaimer =
    content?.disclaimer?.filter(paragraph => paragraph.trim().length > 0) ?? [];

  // Utilizar avisos padrão quando necessário.
  const disclaimer =
    customDisclaimer.length > 0 ? customDisclaimer : defaultDisclaimer;

  return (
    <section
      id="transparencia"
      aria-labelledby="tool-disclaimer-title"
      className="scroll-mt-28 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-12 md:px-8 lg:py-16">
        {/* Container principal */}
        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8 lg:p-10">
          {/* Cabeçalho */}
          <div className="flex items-start gap-4">
            {/* Ícone */}
            <div className="flex size-14 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <ShieldCheck size={30} strokeWidth={1.8} aria-hidden="true" />
            </div>

            {/* Identificação */}
            <div className="min-w-0">
              <span className="text-xs font-bold uppercase tracking-widest text-secondary">
                Nosso compromisso com você
              </span>

              <h2
                id="tool-disclaimer-title"
                className="mt-2 text-xl font-extrabold tracking-tight text-primary sm:text-2xl lg:text-3xl"
              >
                Transparência e responsabilidade
              </h2>
            </div>
          </div>

          {/* Introdução */}
          <p className="mt-6 max-w-4xl text-sm leading-relaxed text-slate-600 sm:text-base">
            Conheça as condições e limitações dos resultados apresentados pela{" "}
            {tool.name.toLocaleLowerCase("pt-BR")}. Nosso objetivo é
            disponibilizar informações que auxiliem na compreensão e no
            planejamento financeiro.
          </p>

          {/* Avisos de responsabilidade */}
          <ul className="mt-7 max-w-5xl space-y-5">
            {disclaimer.map((paragraph, index) => (
              <li
                key={`${tool.slug}-disclaimer-${index}`}
                className="flex items-start gap-3"
              >
                <CheckCircle2
                  size={21}
                  strokeWidth={1.8}
                  className="mt-0.5 shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-slate-600 sm:text-base">
                  {paragraph}
                </p>
              </li>
            ))}
          </ul>

          {/* Conteúdo educativo complementar */}
          <div className="mt-8 border-t border-emerald-200 pt-7">
            <div className="flex items-start gap-4">
              <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <BookOpen size={23} strokeWidth={1.8} aria-hidden="true" />
              </div>

              <div className="min-w-0">
                <h3 className="text-base font-bold text-primary sm:text-lg">
                  Conhecimento para melhores decisões
                </h3>

                <p className="mt-3 max-w-3xl text-sm leading-relaxed text-slate-600">
                  Utilize nossas ferramentas como apoio ao seu planejamento
                  financeiro. Continue ampliando seus conhecimentos por meio dos
                  artigos, guias e conteúdos educativos do Renda GPS.
                </p>

                <Link
                  href="/blog"
                  className="group mt-5 inline-flex items-center gap-2 text-sm font-bold text-primary transition-colors hover:text-secondary"
                >
                  Explore nossos conteúdos educativos
                  <ArrowRight
                    size={17}
                    className="shrink-0 transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
                    aria-hidden="true"
                  />
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
