import Link from "next/link";

import { GraduationCap, ArrowRight } from "lucide-react";

import ProductCard from "@/app/components/products/ProductCard";

import { getFeaturedProducts } from "@/data/product";

export default function RecommendedProducts() {
  const products = getFeaturedProducts(3);

  if (products.length === 0) {
    return null;
  }

  const hasAffiliateProducts = products.some(product => product.affiliate);

  return (
    <section
      aria-labelledby="recommended-products-title"
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho */}
        <div className="mx-auto mb-12 max-w-3xl text-center">
          <div className="mb-4 inline-flex items-center gap-2 rounded-full bg-emerald-100 px-4 py-2 text-primary">
            <GraduationCap size={18} aria-hidden="true" />

            <span className="text-xs font-bold uppercase tracking-wider">
              Invista no seu conhecimento
            </span>
          </div>

          <h2
            id="recommended-products-title"
            className="text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
          >
            Cursos e produtos{" "}
            <span className="text-secondary">recomendados</span>
          </h2>

          <p className="mt-5 text-base leading-relaxed text-muted sm:text-lg">
            Desenvolva novas habilidades, organize suas finanças e descubra
            oportunidades de crescimento com cursos, planilhas e materiais
            digitais.
          </p>
        </div>

        {/* Transparência sobre afiliados */}
        {hasAffiliateProducts && (
          <p className="mx-auto mb-8 max-w-3xl text-center text-xs leading-relaxed text-muted">
            Alguns produtos possuem links de afiliados. Podemos receber uma
            comissão pelas compras realizadas através desses links.
          </p>
        )}

        {/* Grid de produtos */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {products.map(product => (
            <ProductCard key={product.slug} product={product} />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/cursos"
            className="inline-flex items-center justify-center gap-3 rounded-lg border border-primary px-7 py-4 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
          >
            Ver todos os cursos e produtos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
