import type { Metadata } from "next";
import { notFound } from "next/navigation";
import Link from "next/link";

import { BookOpen, ArrowRight } from "lucide-react";

// ==========================================
// COMPONENTES
// ==========================================

import ToolBreadcrumb from "@/app/components/tools/ToolBreacrumb";
import ToolHero from "@/app/components/tools/ToolHero";

import ToolCalculator, {
  isCalculatorAvailable,
} from "@/app/components/tools/ToolCalculator";

import ToolInstructions from "@/app/components/tools/ToolInstructions";
import ToolFAQ from "@/app/components/tools/ToolFAQ";
import ToolDisclaimer from "@/app/components/tools/ToolDisclaimer";
import RelatedTools from "@/app/components/tools/RelatedTools";

import PostCard from "@/app/components/blog/PostCard";
import AdSlot from "@/app/components/blog/AdSlot";
import Newsletter from "@/app/components/home/Newsletter";

// ==========================================
// DADOS
// ==========================================

import { site } from "@/data/site";

import { tools, getToolBySlug } from "@/data/tools";

import { getCategoryBySlug } from "@/data/categories";
import { getToolContentBySlug } from "@/data/tool-content";

import { getAllPosts } from "@/lib/blog";

import type { FinancialTool } from "@/types/tool";
import type { PostMetadata } from "@/types/post";

// ==========================================
// TIPAGENS
// ==========================================

interface ToolPageProps {
  params: Promise<{
    slug: string;
  }>;
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

export const dynamicParams = false;

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

function getPublishedTool(slug: string) {
  const tool = getToolBySlug(slug);

  if (!tool || !isCalculatorAvailable(tool.slug)) {
    return undefined;
  }

  return tool;
}

function getToolUrl(slug: string) {
  return new URL(`/ferramentas/${slug}`, site.url).href;
}

// ==========================================
// GERAÇÃO ESTÁTICA DAS PÁGINAS
// ==========================================

export function generateStaticParams() {
  return tools
    .filter(tool => isCalculatorAvailable(tool.slug))
    .map(tool => ({
      slug: tool.slug,
    }));
}

// ==========================================
// METADADOS E SEO
// ==========================================

export async function generateMetadata({
  params,
}: ToolPageProps): Promise<Metadata> {
  const { slug } = await params;

  const tool = getPublishedTool(slug);

  if (!tool) {
    return {
      title: "Ferramenta não encontrada",

      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const content = getToolContentBySlug(tool.slug);

  const canonical = getToolUrl(tool.slug);

  const title = tool.seoTitle || tool.name;

  const description = tool.seoDescription || tool.description;

  return {
    title,

    description,

    alternates: {
      canonical,
    },

    robots: {
      index: Boolean(content),
      follow: true,

      googleBot: {
        index: Boolean(content),
        follow: true,
        "max-image-preview": "large",
        "max-snippet": -1,
        "max-video-preview": -1,
      },
    },

    openGraph: {
      type: "website",

      locale: "pt_BR",

      url: canonical,

      siteName: site.name,

      title,

      description,
    },

    twitter: {
      card: "summary",

      title,

      description,
    },
  };
}

// ==========================================
// ARTIGOS RELACIONADOS
// ==========================================

function getToolRelatedPosts(tool: FinancialTool, limit = 3): PostMetadata[] {
  const content = getToolContentBySlug(tool.slug);

  const allPosts = getAllPosts();

  const selectedPosts: PostMetadata[] = [];

  const selectedSlugs = new Set<string>();

  // Prioriza os artigos definidos
  // manualmente em tool-content.ts.

  for (const slug of content?.relatedPosts ?? []) {
    if (selectedPosts.length >= limit) {
      break;
    }

    const post = allPosts.find(item => item.slug === slug);

    if (post && !selectedSlugs.has(post.slug)) {
      selectedPosts.push(post);

      selectedSlugs.add(post.slug);
    }
  }

  // Completa com artigos que possuem
  // relação direta com a calculadora.

  for (const post of allPosts) {
    if (selectedPosts.length >= limit) {
      break;
    }

    if (
      post.relatedTools?.includes(tool.slug) &&
      !selectedSlugs.has(post.slug)
    ) {
      selectedPosts.push(post);

      selectedSlugs.add(post.slug);
    }
  }

  // Caso ainda existam vagas, utiliza
  // artigos da mesma categoria.

  for (const post of allPosts) {
    if (selectedPosts.length >= limit) {
      break;
    }

    if (post.category === tool.category && !selectedSlugs.has(post.slug)) {
      selectedPosts.push(post);

      selectedSlugs.add(post.slug);
    }
  }

  return selectedPosts;
}

// ==========================================
// COMPONENTE DE ARTIGOS RELACIONADOS
// ==========================================

interface ToolRelatedPostsProps {
  posts: PostMetadata[];
}

function ToolRelatedPosts({ posts }: ToolRelatedPostsProps) {
  if (posts.length === 0) {
    return null;
  }

  return (
    <section
      id="artigos-recomendados"
      aria-labelledby="tool-related-posts-title"
      className="scroll-mt-28 border-t border-border bg-surface"
    >
      <div className="mx-auto max-w-7xl px-5 py-14 md:px-8 lg:py-20">
        {/* CABEÇALHO */}

        <div className="mb-10 flex flex-col gap-6 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="mb-4 inline-flex items-center gap-2 text-sm font-bold text-secondary">
              <BookOpen size={19} aria-hidden="true" />
              Continue aprendendo
            </div>

            <h2
              id="tool-related-posts-title"
              className="text-2xl font-extrabold text-foreground sm:text-3xl"
            >
              Artigos recomendados para você
            </h2>

            <p className="mt-3 text-sm leading-relaxed text-muted sm:text-base">
              Amplie seus conhecimentos com conteúdos sobre educação financeira,
              planejamento e organização das suas finanças.
            </p>
          </div>

          <Link
            href="/blog"
            className="hidden shrink-0 items-center gap-2 text-sm font-bold text-secondary transition-colors hover:text-primary sm:inline-flex"
          >
            Ver todos os artigos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* ARTIGOS */}

        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {posts.map(post => (
            <PostCard key={post.slug} post={post} />
          ))}
        </div>

        {/* BOTÃO MOBILE */}

        <div className="mt-8 flex justify-center sm:hidden">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-2 rounded-xl border border-secondary px-6 py-3 text-sm font-bold text-secondary transition-colors hover:bg-secondary hover:text-white"
          >
            Ver todos os artigos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}

// ==========================================
// PÁGINA PRINCIPAL
// ==========================================

export default async function ToolPage({ params }: ToolPageProps) {
  const { slug } = await params;

  const tool = getPublishedTool(slug);

  if (!tool) {
    notFound();
  }

  const category = getCategoryBySlug(tool.category);

  const content = getToolContentBySlug(tool.slug);

  const relatedPosts = getToolRelatedPosts(tool, 3);

  const canonical = getToolUrl(tool.slug);

  // ========================================
  // DADOS ESTRUTURADOS — JSON-LD
  // ========================================

  const jsonLd = {
    "@context": "https://schema.org",

    "@graph": [
      {
        "@type": "WebPage",

        "@id": `${canonical}#webpage`,

        url: canonical,

        name: tool.name,

        description: tool.description,

        inLanguage: "pt-BR",

        isPartOf: {
          "@type": "WebSite",

          "@id": `${site.url.replace(/\/$/, "")}/#website`,

          name: site.name,

          url: site.url,
        },

        mainEntity: {
          "@id": `${canonical}#application`,
        },
      },

      {
        "@type": "WebApplication",

        "@id": `${canonical}#application`,

        name: tool.name,

        description: tool.description,

        url: canonical,

        applicationCategory: "FinanceApplication",

        operatingSystem: "Any",

        browserRequirements: "Requires JavaScript",

        isAccessibleForFree: true,

        inLanguage: "pt-BR",

        offers: {
          "@type": "Offer",

          price: 0,

          priceCurrency: "BRL",
        },

        provider: {
          "@type": "Organization",

          name: site.name,

          url: site.url,
        },

        ...(category
          ? {
              about: {
                "@type": "Thing",

                name: category.name,
              },
            }
          : {}),
      },
    ],
  };

  // ========================================
  // RENDERIZAÇÃO
  // ========================================

  return (
    <main className="min-w-0 flex-1 bg-background">
      {/* DADOS ESTRUTURADOS */}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      {/* NAVEGAÇÃO */}

      <ToolBreadcrumb tool={tool} />

      {/* APRESENTAÇÃO */}

      <ToolHero tool={tool} />

      {/* CALCULADORA FINANCEIRA */}

      <ToolCalculator tool={tool} />

      {/* PUBLICIDADE */}

      {content && (
        <div className="mx-auto max-w-7xl px-5 md:px-8">
          <AdSlot placement="tools" enabled={tool.adsense} />
        </div>
      )}

      {/* CONTEÚDO EDUCATIVO */}

      <ToolInstructions tool={tool} />

      {/* PERGUNTAS FREQUENTES */}

      <ToolFAQ tool={tool} />

      {/* TRANSPARÊNCIA */}

      <ToolDisclaimer tool={tool} />

      {/* FERRAMENTAS RELACIONADAS */}

      <RelatedTools tool={tool} limit={4} />

      {/* ARTIGOS RECOMENDADOS */}

      <ToolRelatedPosts posts={relatedPosts} />

      {/* NEWSLETTER */}

      <Newsletter />
    </main>
  );
}
