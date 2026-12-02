import Image from "next/image";
import Link from "next/link";

import {
  ArrowRight,
  Calculator,
  ChevronRight,
  LayoutGrid,
  Mail,
  TrendingUp,
} from "lucide-react";

import { categories } from "@/data/categories";

import { getAllPosts, getFeaturedPosts } from "@/lib/blog";

interface BlogSidebarProps {
  currentSlug?: string;
}

export default function BlogSidebar({ currentSlug }: BlogSidebarProps) {
  const posts = getAllPosts();

  const featuredPosts = getFeaturedPosts(6)
    .filter(post => post.slug !== currentSlug)
    .slice(0, 4);

  const categoryCounts = categories.map(category => ({
    ...category,
    count: posts.filter(post => post.category === category.slug).length,
  }));

  return (
    <aside aria-label="Conteúdos complementares" className="space-y-6">
      {/* Categorias */}
      <section className="rounded-2xl border border-border bg-surface p-6">
        <h2 className="mb-5 flex items-center gap-2 text-lg font-bold text-foreground">
          <LayoutGrid size={20} className="text-secondary" />
          Categorias
        </h2>

        <ul className="divide-y divide-border">
          {categoryCounts.map(category => (
            <li key={category.slug}>
              <Link
                href={`/categorias/${category.slug}`}
                className="group flex items-center justify-between gap-3 py-3 text-sm text-muted transition hover:text-secondary"
              >
                <span>{category.name}</span>

                <span className="flex items-center gap-2">
                  <span className="rounded-md bg-background px-2 py-1 text-xs font-medium">
                    {category.count}
                  </span>

                  <ChevronRight
                    size={14}
                    className="transition-transform group-hover:translate-x-1"
                  />
                </span>
              </Link>
            </li>
          ))}
        </ul>
      </section>

      {/* Artigos em destaque */}
      {featuredPosts.length > 0 && (
        <section className="rounded-2xl border border-border bg-surface p-6">
          <h2 className="mb-6 flex items-center gap-2 text-lg font-bold text-foreground">
            <TrendingUp size={21} className="text-secondary" />
            Em destaque
          </h2>

          <div className="space-y-5">
            {featuredPosts.map(post => (
              <Link
                key={post.slug}
                href={`/blog/${post.slug}`}
                className="group flex items-start gap-3"
              >
                <div className="relative h-18 w-20 shrink-0 overflow-hidden rounded-lg">
                  <Image
                    src={post.image}
                    alt=""
                    fill
                    sizes="80px"
                    className="object-cover transition-transform duration-300 group-hover:scale-105"
                  />
                </div>

                <div>
                  <h3 className="line-clamp-3 text-sm font-semibold leading-snug text-foreground transition group-hover:text-secondary">
                    {post.title}
                  </h3>

                  <p className="mt-2 text-xs text-muted">{post.readingTime}</p>
                </div>
              </Link>
            ))}
          </div>
        </section>
      )}

      {/* Futuro espaço para Google AdSense */}

      {/* Ferramentas financeiras */}
      <section className="relative overflow-hidden rounded-2xl bg-primary p-6 text-white">
        <Calculator
          size={160}
          strokeWidth={0.5}
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-8 -right-8 -rotate-12 text-white/5"
        />

        <div className="relative">
          <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-xl bg-white/10">
            <Calculator size={25} className="text-emerald-300" />
          </div>

          <h2 className="text-xl font-bold">
            Ferramentas financeiras gratuitas
          </h2>

          <p className="mt-3 text-sm leading-relaxed text-emerald-100/80">
            Faça simulações, organize seu orçamento e tome decisões financeiras
            mais conscientes.
          </p>

          <Link
            href="/ferramentas"
            className="mt-6 flex items-center justify-between gap-2 rounded-lg bg-white px-4 py-3 text-sm font-bold text-primary transition hover:bg-emerald-50"
          >
            Conhecer ferramentas
            <ArrowRight size={17} />
          </Link>
        </div>
      </section>

      {/* Newsletter */}
      <section className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
        <Mail size={28} className="mb-4 text-secondary" />

        <h2 className="text-lg font-bold text-primary">
          Evolua financeiramente
        </h2>

        <p className="mt-3 text-sm leading-relaxed text-slate-600">
          Receba dicas financeiras, oportunidades de renda extra e novidades do
          Renda GPS diretamente no seu e-mail.
        </p>

        <Link
          href="/#newsletter"
          className="mt-5 flex items-center justify-center gap-2 rounded-lg bg-secondary px-4 py-3 text-sm font-bold text-white transition hover:bg-primary"
        >
          Inscrever-se gratuitamente
        </Link>
      </section>
    </aside>
  );
}
