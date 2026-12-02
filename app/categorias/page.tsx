import type { Metadata } from "next";
import Link from "next/link";
import {
  Home,
  ChevronRight,
  LayoutGrid,
  BookOpen,
  GraduationCap,
  ArrowRight,
} from "lucide-react";

import CategoryCard from "@/app/components/categories/CategoryCard";
import CategoryNavigation from "@/app/components/categories/CategoryNavigation";
import Newsletter from "@/app/components/home/Newsletter";
import { getAllCategories } from "@/data/categories";
import { getAllPosts } from "@/lib/blog";
import { site } from "@/data/site";

const title = "Categorias de educação financeira";
const description =
  "Explore conteúdos gratuitos sobre finanças pessoais, renda extra, investimentos, empreendedorismo, dívidas, crédito e MEI no Renda GPS.";
const url = new URL("/categorias", site.url).href;

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: url },
  openGraph: {
    type: "website",
    title,
    description,
    url,
    siteName: site.name,
    locale: "pt_BR",
  },
  twitter: { card: "summary", title, description },
  robots: { index: true, follow: true },
};

export default function CategoriesPage() {
  const categories = getAllCategories();
  const posts = getAllPosts();
  const counts = new Map<string, number>();

  for (const post of posts) {
    counts.set(post.category, (counts.get(post.category) ?? 0) + 1);
  }

  const totalPosts = categories.reduce(
    (total, category) => total + (counts.get(category.slug) ?? 0),
    0
  );

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${url}#webpage`,
        url,
        name: title,
        description,
        inLanguage: "pt-BR",
        breadcrumb: { "@id": `${url}#breadcrumb` },
        mainEntity: {
          "@type": "ItemList",
          itemListElement: categories.map((category, index) => ({
            "@type": "ListItem",
            position: index + 1,
            name: category.name,
            url: new URL(`/categorias/${category.slug}`, site.url).href,
          })),
        },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${url}#breadcrumb`,
        itemListElement: [
          {
            "@type": "ListItem",
            position: 1,
            name: "Início",
            item: new URL("/", site.url).href,
          },
          { "@type": "ListItem", position: 2, name: "Categorias", item: url },
        ],
      },
    ],
  };

  return (
    <main className="bg-background">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-primary text-white">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 -top-32 -z-10 size-96 rounded-full bg-emerald-400/20 blur-3xl"
        />
        <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-16">
          <nav
            aria-label="Breadcrumb"
            className="mb-8 text-sm text-emerald-100"
          >
            <ol className="flex flex-wrap items-center gap-2">
              <li>
                <Link
                  href="/"
                  className="inline-flex items-center gap-2 hover:text-white"
                >
                  <Home size={16} aria-hidden="true" /> Início
                </Link>
              </li>
              <li aria-hidden="true">
                <ChevronRight size={16} />
              </li>
              <li aria-current="page" className="font-semibold text-white">
                Categorias
              </li>
            </ol>
          </nav>
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-14 items-center justify-center rounded-xl bg-white/10">
              <LayoutGrid size={28} aria-hidden="true" />
            </div>
            <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
              Educação financeira
            </span>
          </div>
          <h1 className="max-w-3xl text-3xl font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
            Explore nossas categorias
          </h1>
          <p className="mt-5 max-w-2xl text-base leading-relaxed text-emerald-100 lg:text-lg">
            Encontre conteúdos para organizar suas finanças, ampliar seus
            conhecimentos e tomar decisões mais conscientes sobre seu dinheiro.
          </p>
          <div className="mt-7 flex flex-wrap gap-x-6 gap-y-3 text-sm font-medium text-emerald-100">
            <span className="inline-flex items-center gap-2">
              <LayoutGrid size={18} aria-hidden="true" /> {categories.length}{" "}
              categorias
            </span>
            <span className="inline-flex items-center gap-2">
              <BookOpen size={18} aria-hidden="true" /> {totalPosts}{" "}
              {totalPosts === 1 ? "artigo publicado" : "artigos publicados"}
            </span>
            <span className="inline-flex items-center gap-2">
              <GraduationCap size={20} aria-hidden="true" /> Conteúdo gratuito
            </span>
          </div>
        </div>
      </section>

      <CategoryNavigation />

      {/* Categorias */}
      <section
        aria-labelledby="categories-title"
        className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20"
      >
        <div className="mb-10 max-w-3xl">
          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Encontre seu caminho
          </span>
          <h2
            id="categories-title"
            className="mt-3 text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl lg:text-4xl"
          >
            O que você deseja aprender?
          </h2>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Escolha uma categoria e explore artigos, guias e conteúdos
            educativos de acordo com seus interesses.
          </p>
        </div>
        <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {categories.map(category => (
            <CategoryCard
              key={category.slug}
              category={category}
              totalPosts={counts.get(category.slug) ?? 0}
            />
          ))}
        </div>
      </section>

      {/* Conteúdo editorial */}
      <section
        aria-labelledby="journey-title"
        className="border-y border-emerald-100 bg-emerald-50/50"
      >
        <div className="mx-auto max-w-4xl px-5 py-14 text-center md:px-8 lg:py-20">
          <div className="mx-auto mb-5 flex size-16 items-center justify-center rounded-2xl bg-emerald-100 text-secondary">
            <GraduationCap size={32} aria-hidden="true" />
          </div>
          <h2
            id="journey-title"
            className="text-2xl font-extrabold tracking-tight text-primary sm:text-3xl"
          >
            Sua jornada financeira começa aqui
          </h2>
          <p className="mt-5 text-base leading-relaxed text-muted">
            A educação financeira envolve compreender como o dinheiro entra e
            sai do orçamento, avaliar riscos e estabelecer objetivos realistas.
            Seja para organizar despesas, lidar com dívidas ou aprender sobre
            negócios e investimentos, você pode começar pelo assunto mais
            relevante para sua realidade.
          </p>
          <p className="mt-4 text-base leading-relaxed text-muted">
            Os conteúdos do Renda GPS possuem finalidade educativa e não
            substituem orientações profissionais individualizadas.
          </p>
          <Link
            href="/blog"
            className="mt-8 inline-flex items-center justify-center gap-3 rounded-xl bg-primary px-7 py-4 text-sm font-bold text-white transition-colors hover:bg-secondary focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary"
          >
            Explorar todos os artigos{" "}
            <ArrowRight size={19} aria-hidden="true" />
          </Link>
        </div>
      </section>

      <Newsletter />
    </main>
  );
}
