import Link from "next/link";

import { BookOpen, ArrowUpRight, ShieldCheck } from "lucide-react";

import { getAllCategories, type Category } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryAboutProps {
  category: Category;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function CategoryAbout({ category }: CategoryAboutProps) {
  const paragraphs = category.about.filter(
    paragraph => paragraph.trim().length > 0
  );

  const relatedCategories = getAllCategories().filter(
    item => item.slug !== category.slug
  );

  // Não renderizar a seção sem conteúdo editorial.
  if (paragraphs.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="category-about-title"
      className="border-t border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        <div className="rounded-2xl border border-border bg-surface p-6 shadow-sm sm:p-10 lg:p-12">
          {/* Identificação */}
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <BookOpen size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Conhecimento que transforma
            </span>
          </div>

          {/* Título da seção */}
          <h2
            id="category-about-title"
            className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl lg:text-4xl"
          >
            Sobre {category.name.toLocaleLowerCase("pt-BR")}
          </h2>

          {/* Conteúdo editorial */}
          <div className="mt-6 max-w-4xl space-y-5">
            {paragraphs.map((paragraph, index) => (
              <p
                key={index}
                className="text-base leading-relaxed text-muted lg:text-lg"
              >
                {paragraph}
              </p>
            ))}
          </div>

          {/* Outras categorias */}
          {relatedCategories.length > 0 && (
            <div className="mt-10 border-t border-border pt-8">
              <h3 className="text-lg font-bold text-foreground sm:text-xl">
                Explore também outras categorias
              </h3>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Amplie seus conhecimentos com outros conteúdos disponíveis no
                Renda GPS.
              </p>

              <nav aria-label="Outras categorias do Renda GPS" className="mt-5">
                <ul className="flex flex-wrap gap-3">
                  {relatedCategories.map(item => (
                    <li key={item.slug}>
                      <Link
                        href={`/categorias/${item.slug}`}
                        className="group inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-sm font-semibold text-primary transition-colors hover:border-secondary hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
                      >
                        {item.name}

                        <ArrowUpRight
                          size={15}
                          className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 motion-reduce:transform-none"
                          aria-hidden="true"
                        />
                      </Link>
                    </li>
                  ))}
                </ul>
              </nav>
            </div>
          )}

          {/* Compromisso editorial */}
          <div className="mt-10 flex items-start gap-4 rounded-xl border border-border bg-background p-5 sm:p-6">
            <ShieldCheck
              size={26}
              className="mt-1 shrink-0 text-secondary"
              strokeWidth={1.8}
              aria-hidden="true"
            />

            <div>
              <h3 className="text-sm font-bold text-primary sm:text-base">
                Nosso compromisso com a educação financeira
              </h3>

              <p className="mt-2 text-sm leading-relaxed text-muted">
                O Renda GPS oferece conteúdos educativos e ferramentas para
                ajudar você a compreender suas finanças e tomar decisões mais
                conscientes.
              </p>

              <p className="mt-3 text-xs leading-relaxed text-muted">
                As informações disponibilizadas possuem finalidade educativa e
                não substituem orientações financeiras, contábeis ou jurídicas
                individualizadas.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
