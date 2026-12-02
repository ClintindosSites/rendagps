import Link from "next/link";
import { ArrowRight, BookOpen } from "lucide-react";

import PostCard from "@/app/components/blog/PostCard";
import type { PostMetadata } from "@/types/post";

interface FeaturedPostsProps {
  posts: PostMetadata[];
}

export default function FeaturedPosts({ posts }: FeaturedPostsProps) {
  const featuredPosts = posts.filter(post => post.featured).slice(0, 4);

  if (featuredPosts.length === 0) {
    return null;
  }

  const [mainPost, ...secondaryPosts] = featuredPosts;

  return (
    <section
      aria-labelledby="featured-posts-title"
      className="border-y border-border bg-surface py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho da seção */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-secondary">
              <BookOpen size={17} aria-hidden="true" />

              <span className="text-xs font-bold uppercase tracking-widest">
                Conhecimento que transforma
              </span>
            </div>

            <h2
              id="featured-posts-title"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Artigos em destaque
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Conteúdos selecionados para ajudar você a tomar melhores decisões
              e evoluir financeiramente.
            </p>
          </div>

          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary"
          >
            Ver todos os artigos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>

        {/* Grid editorial */}
        <div
          className={`grid gap-8 ${
            secondaryPosts.length > 0 ? "lg:grid-cols-[1.1fr_1fr]" : ""
          }`}
        >
          {/* Artigo principal */}
          <PostCard post={mainPost} variant="featured" />

          {/* Artigos secundários */}
          {secondaryPosts.length > 0 && (
            <div className="flex flex-col justify-between gap-5">
              {secondaryPosts.map(post => (
                <PostCard key={post.slug} post={post} variant="horizontal" />
              ))}
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
