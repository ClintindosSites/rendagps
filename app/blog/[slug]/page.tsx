import type { Metadata } from "next";

import Image from "next/image";
import Link from "next/link";

import { notFound } from "next/navigation";
import PostBreadcrumb from "@/app/components/blog/PostBreadcrumb";

import PostHeader from "@/app/components/blog/PostHeader";
import AuthorBox from "@/app/components/blog/AuthorBox";
import RelatedPosts from "@/app/components/blog/RelatedPosts";
import RelatedTools from "@/app/components/blog/RelatedTools";
import RelatedProducts from "@/app/components/blog/RelatedProducts";
import AdSlot from "@/app/components/blog/AdSlot";

// Biblioteca de artigos
import { getPostBySlug, getAllPostSlugs, getTableOfContents } from "@/lib/blog";

// Dados
import { getAuthorBySlug } from "@/data/authors";
import { categories } from "@/data/categories";
import { site } from "@/data/site";

// Componentes
import PostContent from "@/app/components/blog/PostContent";
import ShareButtons from "@/app/components/blog/ShareButtons";
import TableOfContents from "@/app/components/blog/TableOfContents";
import BlogSidebar from "@/app/components/blog/BlogSidebar";

interface PageProps {
  params: Promise<{
    slug: string;
  }>;
}

export const dynamicParams = false;

// ==========================================
// ROTAS ESTÁTICAS
// ==========================================

export function generateStaticParams() {
  return getAllPostSlugs().map(slug => ({
    slug,
  }));
}

// ==========================================
// METADATA E SEO
// ==========================================

export async function generateMetadata({
  params,
}: PageProps): Promise<Metadata> {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    return {
      title: "Artigo não encontrado",
      robots: {
        index: false,
        follow: false,
      },
    };
  }

  const author = getAuthorBySlug(post.author);

  const title = post.seoTitle ?? post.title;
  const description = post.seoDescription ?? post.description;

  const url = new URL(`/blog/${post.slug}`, site.url).href;

  const image = new URL(post.image, site.url).href;

  return {
    title,
    description,

    alternates: {
      canonical: url,
    },

    authors: [
      {
        name: author?.name ?? site.name,
      },
    ],

    keywords: post.tags,

    openGraph: {
      type: "article",

      title,
      description,
      url,

      siteName: site.name,
      locale: "pt_BR",

      publishedTime: post.date,
      modifiedTime: post.updatedAt ?? post.date,

      authors: [author?.name ?? site.name],

      tags: post.tags,

      images: [
        {
          url: image,
          alt: post.imageAlt,
        },
      ],
    },

    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [image],
    },

    robots: {
      index: true,
      follow: true,
    },
  };
}

// ==========================================
// PÁGINA DO ARTIGO
// ==========================================

export default async function BlogPostPage({ params }: PageProps) {
  const { slug } = await params;

  const post = getPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const author = getAuthorBySlug(post.author);

  const category = categories.find(category => category.slug === post.category);

  // URLs absolutas para compartilhamento
  const postUrl = new URL(`/blog/${post.slug}`, site.url).href;

  const postImage = new URL(post.image, site.url).href;

  // Índice automático do conteúdo MDX
  const tableOfContents = getTableOfContents(post.content);

  // Propriedades compartilhadas entre os botões
  const shareProps = {
    title: post.title,
    url: postUrl,
    image: postImage,
    description: post.description,
  };

  // ========================================
  // DADOS ESTRUTURADOS
  // ========================================

  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BlogPosting",

    headline: post.title,
    description: post.description,

    image: postImage,

    datePublished: post.date,
    dateModified: post.updatedAt ?? post.date,

    inLanguage: "pt-BR",

    articleSection: category?.name,

    keywords: post.tags.join(", "),

    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": postUrl,
    },

    author: {
      "@type": "Organization",
      name: author?.name ?? site.name,
    },

    publisher: {
      "@type": "Organization",
      name: site.name,

      logo: {
        "@type": "ImageObject",
        url: new URL(site.logo, site.url).href,
      },
    },
  };

  // ========================================
  // RENDERIZAÇÃO
  // ========================================

  return (
    <main className="bg-background">
      {/* Dados estruturados */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{
          __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
        }}
      />

      <div className="mx-auto max-w-7xl px-5 py-10 md:px-8 lg:py-16">
        {/* =================================
            BREADCRUMBS
        ================================= */}

        <PostBreadcrumb
          title={post.title}
          slug={post.slug}
          category={category}
        />

        {/* =================================
            GRID PRINCIPAL
        ================================= */}

        <div className="grid items-start gap-8 lg:grid-cols-[minmax(0,1fr)_320px]">
          {/* ===============================
              ARTIGO
          =============================== */}

          <article className="min-w-0 overflow-hidden rounded-2xl border border-border bg-surface shadow-sm">
            {/* Cabeçalho do artigo */}
            <PostHeader post={post} />

            {/* =============================
                IMAGEM DE CAPA
            ============================= */}

            <div className="relative aspect-video w-full overflow-hidden">
              <Image
                src={post.image}
                alt={post.imageAlt}
                fill
                preload
                sizes="(max-width: 1023px) 100vw, (max-width: 1280px) 70vw, 900px"
                className="object-cover"
              />
            </div>

            {/* =============================
                CONTEÚDO DO ARTIGO
            ============================= */}

            <div className="p-6 sm:p-8 xl:p-10">
              {/* Índice automático */}
              <TableOfContents items={tableOfContents} />

              <AdSlot placement="articleTop" enabled={post.adsense} />

              {/* Conteúdo MDX */}
              <PostContent content={post.content} />

              <AdSlot placement="articleBottom" enabled={post.adsense} />

              {/* Ferramentas recomendadas */}
              <RelatedTools slugs={post.relatedTools} />

              {/* Produtos recomendados */}
              <RelatedProducts slugs={post.relatedProducts} />

              {/* ===========================
                  TAGS DO ARTIGO
              =========================== */}

              {post.tags.length > 0 && (
                <div className="mt-10 border-t border-border pt-6">
                  <h2 className="mb-4 text-sm font-bold text-foreground">
                    Assuntos relacionados
                  </h2>

                  <div className="flex flex-wrap gap-2">
                    {post.tags.map(tag => (
                      <Link
                        key={tag}
                        href={`/blog?q=${encodeURIComponent(tag)}`}
                        className="rounded-full border border-border bg-background px-3 py-1.5 text-xs font-medium text-muted transition-colors hover:border-secondary hover:text-secondary"
                      >
                        {tag}
                      </Link>
                    ))}
                  </div>
                </div>
              )}

              {/* ===========================
                  COMPARTILHAMENTO FINAL
              =========================== */}

              <section className="mt-10 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-6 sm:p-8">
                <h2 className="text-xl font-bold text-primary">
                  Gostou deste conteúdo?
                </h2>

                <p className="mb-6 mt-3 text-sm leading-relaxed text-muted">
                  Compartilhe este artigo com seus amigos e familiares. Ajude
                  mais pessoas a desenvolverem uma vida financeira mais
                  organizada e consciente.
                </p>

                <ShareButtons {...shareProps} />
              </section>

              {/* Apresentação do autor */}
              <AuthorBox authorSlug={post.author} />
            </div>
          </article>

          {/* ===============================
              SIDEBAR
          =============================== */}

          <div className="min-w-0">
            <BlogSidebar currentSlug={post.slug} />
            <AdSlot placement="sidebar" enabled={post.adsense} />
          </div>
        </div>

        {/* Artigos relacionados */}
        <RelatedPosts currentSlug={post.slug} limit={3} />
      </div>
    </main>
  );
}
