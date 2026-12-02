import Link from "next/link";

import { ShoppingBag, ArrowRight, Info } from "lucide-react";

import ProductCard from "@/app/components/products/ProductCard";

import { getProductsByCategory, isProductAvailable } from "@/data/product";

import type { Category } from "@/data/categories";

// ==========================================
// PROPRIEDADES
// ==========================================

interface CategoryProductsProps {
  category: Category;
  limit?: number;
}

// ==========================================
// COMPONENTE
// ==========================================

export default function CategoryProducts({
  category,
  limit = 3,
}: CategoryProductsProps) {
  const products = getProductsByCategory(category.slug)
    .filter(isProductAvailable)
    .slice(0, Math.max(0, limit));

  // Não exibir a seção quando não existirem
  // produtos disponíveis.
  if (products.length === 0) {
    return null;
  }

  // Identificar produtos de afiliados.
  const hasAffiliateProducts = products.some(product => product.affiliate);

  return (
    <section
      aria-labelledby="category-products-title"
      className="border-b border-border bg-background"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        {/* Cabeçalho da seção */}
        <div className="mb-10 max-w-3xl">
          {/* Identificação */}
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <ShoppingBag size={26} strokeWidth={1.8} aria-hidden="true" />
            </div>

            <span className="text-xs font-bold uppercase tracking-widest text-secondary">
              Invista no seu conhecimento
            </span>
          </div>

          {/* Título */}
          <h2
            id="category-products-title"
            className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            Produtos recomendados
          </h2>

          {/* Descrição */}
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
            Conheça cursos, planilhas, materiais educativos e produtos digitais
            relacionados a {category.name.toLocaleLowerCase("pt-BR")} que podem
            ajudar você a desenvolver seus conhecimentos e alcançar seus
            objetivos.
          </p>
        </div>

        {/* Transparência sobre afiliados */}
        {hasAffiliateProducts && (
          <div className="mb-8 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4">
            <Info
              size={20}
              className="mt-0.5 shrink-0 text-secondary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-primary sm:text-sm">
              Alguns produtos apresentados nesta seção possuem links de
              afiliados. O Renda GPS poderá receber uma comissão caso você
              realize uma compra por meio desses links.
            </p>
          </div>
        )}

        {/* Grid de produtos */}
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(product => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {/* Chamada para ação */}
        <div className="mt-10 flex justify-center">
          <Link
            href="/produtos"
            className="group inline-flex items-center justify-center gap-3 rounded-xl border border-secondary px-7 py-4 text-sm font-bold text-secondary transition-colors hover:bg-secondary hover:text-white focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            Ver todos os produtos
            <ArrowRight
              size={19}
              className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </section>
  );
}
