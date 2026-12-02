import Image from "next/image";

import { ShoppingBag, ArrowUpRight, CheckCircle2, Info } from "lucide-react";

import { getRelatedProducts } from "@/data/product";

import type { Product } from "@/types/product";

interface RelatedProductsProps {
  slugs?: string[];
  limit?: number;
}

// ==========================================
// TIPOS DE PRODUTOS
// ==========================================

const productTypes: Record<Product["type"], string> = {
  curso: "Curso online",
  ebook: "E-book",
  planilha: "Planilha",
  software: "Software",
  template: "Template",
  kit: "Kit digital",
};

// ==========================================
// FORMATAÇÃO DE PREÇO
// ==========================================

function formatPrice(price: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(price);
}

// ==========================================
// COMPONENTE
// ==========================================

export default function RelatedProducts({
  slugs = [],
  limit = 3,
}: RelatedProductsProps) {
  const relatedProducts = getRelatedProducts(slugs, limit);

  // Não renderizar caso não existam produtos disponíveis
  if (relatedProducts.length === 0) {
    return null;
  }

  const hasAffiliateProducts = relatedProducts.some(
    product => product.affiliate
  );

  return (
    <section
      aria-labelledby="related-products-title"
      className="mt-10 rounded-2xl border border-border bg-background p-6 sm:p-8"
    >
      {/* Cabeçalho da seção */}
      <div className="mb-6">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
            <ShoppingBag size={24} aria-hidden="true" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Invista no seu desenvolvimento
          </span>
        </div>

        <h2
          id="related-products-title"
          className="text-2xl font-extrabold tracking-tight text-foreground"
        >
          Produtos recomendados
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
          Conheça cursos, materiais e recursos que podem ajudar você a colocar
          em prática os conhecimentos deste artigo.
        </p>
      </div>

      {/* Transparência sobre afiliados */}
      {hasAffiliateProducts && (
        <div className="mb-6 flex items-start gap-3 rounded-xl border border-border bg-surface p-4">
          <Info
            size={18}
            className="mt-0.5 shrink-0 text-secondary"
            aria-hidden="true"
          />

          <p className="text-xs leading-relaxed text-muted">
            Alguns produtos desta seção possuem links de afiliados. Podemos
            receber uma comissão caso você realize uma compra através desses
            links.
          </p>
        </div>
      )}

      {/* Produtos */}
      <div className="space-y-5">
        {relatedProducts.map(product => (
          <article
            key={product.slug}
            className="group overflow-hidden rounded-xl border border-border bg-surface transition-all hover:border-secondary hover:shadow-md"
          >
            <div className="flex flex-col sm:flex-row">
              {/* Imagem */}
              <div className="relative aspect-video w-full shrink-0 overflow-hidden bg-emerald-50 sm:aspect-auto sm:min-h-48 sm:w-44">
                <Image
                  src={product.image}
                  alt={product.imageAlt}
                  fill
                  sizes="(max-width: 639px) 100vw, 176px"
                  className="object-contain p-3 transition-transform duration-300 group-hover:scale-105"
                />
              </div>

              {/* Informações */}
              <div className="min-w-0 flex-1 p-5">
                {/* Tipo do produto */}
                <div className="mb-3 flex flex-wrap items-center gap-2">
                  <span className="rounded-full bg-emerald-100 px-3 py-1 text-xs font-bold uppercase tracking-wide text-primary">
                    {productTypes[product.type]}
                  </span>

                  {product.affiliate && (
                    <span className="text-xs text-muted">Link de afiliado</span>
                  )}
                </div>

                {/* Nome */}
                <h3 className="text-lg font-bold leading-snug text-foreground">
                  {product.name}
                </h3>

                {/* Descrição */}
                <p className="mt-3 text-sm leading-relaxed text-muted">
                  {product.description}
                </p>

                {/* Benefícios */}
                {product.benefits.length > 0 && (
                  <ul className="mt-4 space-y-2">
                    {product.benefits.slice(0, 3).map((benefit, index) => (
                      <li
                        key={`${product.slug}-${index}`}
                        className="flex items-start gap-2 text-sm text-muted"
                      >
                        <CheckCircle2
                          size={16}
                          aria-hidden="true"
                          className="mt-0.5 shrink-0 text-secondary"
                        />

                        <span>{benefit}</span>
                      </li>
                    ))}
                  </ul>
                )}

                {/* Preço */}
                <div className="mt-5">
                  {typeof product.price === "number" ? (
                    <>
                      {typeof product.originalPrice === "number" &&
                        product.originalPrice > product.price && (
                          <p className="text-sm text-muted line-through">
                            {formatPrice(product.originalPrice)}
                          </p>
                        )}

                      <p className="text-2xl font-extrabold text-primary">
                        {formatPrice(product.price)}
                      </p>
                    </>
                  ) : (
                    <p className="text-sm font-medium text-muted">
                      Consulte o preço na página do produto.
                    </p>
                  )}
                </div>

                {/* CTA */}
                <a
                  href={product.checkoutUrl}
                  target="_blank"
                  rel={
                    product.affiliate
                      ? "sponsored noopener noreferrer"
                      : "noopener noreferrer"
                  }
                  className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-secondary px-5 py-3 text-sm font-bold text-white transition-colors hover:bg-primary sm:w-auto"
                >
                  {product.type === "curso"
                    ? "Conhecer curso"
                    : "Conhecer produto"}

                  <ArrowUpRight size={17} aria-hidden="true" />
                </a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
