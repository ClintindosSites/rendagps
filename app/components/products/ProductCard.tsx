import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  GraduationCap,
  BookOpen,
  FileSpreadsheet,
  Monitor,
  LayoutTemplate,
  Package,
  type LucideIcon,
} from "lucide-react";

import type { Product, ProductType } from "@/types/product";

const productTypes: Record<
  ProductType,
  {
    label: string;
    icon: LucideIcon;
  }
> = {
  curso: {
    label: "Curso online",
    icon: GraduationCap,
  },
  ebook: {
    label: "E-book digital",
    icon: BookOpen,
  },
  planilha: {
    label: "Planilha digital",
    icon: FileSpreadsheet,
  },
  software: {
    label: "Software",
    icon: Monitor,
  },
  template: {
    label: "Template digital",
    icon: LayoutTemplate,
  },
  kit: {
    label: "Kit digital",
    icon: Package,
  },
};

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

interface ProductCardProps {
  product: Product;
}

export default function ProductCard({ product }: ProductCardProps) {
  const type = productTypes[product.type];
  const Icon = type.icon;

  const hasDiscount =
    product.originalPrice !== undefined &&
    product.price !== undefined &&
    product.originalPrice > product.price;

  const discount = hasDiscount
    ? Math.round((1 - product.price! / product.originalPrice!) * 100)
    : 0;

  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl motion-reduce:transform-none">
      {/* Imagem */}
      <div className="relative aspect-4/3 overflow-hidden bg-slate-100">
        <Image
          src={product.image}
          alt={product.imageAlt}
          fill
          sizes="(max-width: 639px) 100vw, (max-width: 1023px) 50vw, 33vw"
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />

        {hasDiscount && (
          <span className="absolute right-4 top-4 rounded-lg bg-primary px-3 py-2 text-xs font-bold text-white">
            -{discount}%
          </span>
        )}
      </div>

      {/* Conteúdo */}
      <div className="flex flex-1 flex-col p-6">
        {/* Tipo de produto */}
        <div className="mb-4 flex items-center gap-2 text-secondary">
          <Icon size={17} aria-hidden="true" />

          <span className="text-xs font-bold uppercase tracking-wider">
            {type.label}
          </span>
        </div>

        {/* Título */}
        <h3 className="text-xl font-bold leading-snug text-foreground">
          {product.name}
        </h3>

        {/* Descrição */}
        <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
          {product.description}
        </p>

        {/* Preço */}
        <div className="mt-6 border-t border-border pt-5">
          {product.price !== undefined ? (
            <>
              {hasDiscount && (
                <p className="mb-1 text-sm text-muted line-through">
                  {currencyFormatter.format(product.originalPrice!)}
                </p>
              )}

              <p className="text-3xl font-extrabold tracking-tight text-primary">
                {currencyFormatter.format(product.price)}
              </p>
            </>
          ) : (
            <p className="text-lg font-semibold text-primary">
              Consultar oferta
            </p>
          )}
        </div>

        {/* CTA */}
        <Link
          href={`/cursos/${product.slug}`}
          className="mt-5 inline-flex w-full items-center justify-center gap-2 rounded-lg bg-primary px-5 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
        >
          {product.type === "curso" ? "Conhecer curso" : "Conhecer produto"}

          <ArrowRight size={18} aria-hidden="true" />
        </Link>

        {/* Transparência comercial */}
        {product.affiliate && (
          <p className="mt-3 text-center text-xs text-muted">
            Produto de parceiro comercial
          </p>
        )}
      </div>
    </article>
  );
}
