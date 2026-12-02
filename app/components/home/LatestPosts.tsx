import Link from "next/link";

import { ArrowRight, Newspaper } from "lucide-react";

import PostCard from "@/app/components/blog/PostCard";
import type { PostMetadata } from "@/types/post";

interface LatestPostsProps {
  posts: PostMetadata[];
  limit?: number;
  excludeSlugs?: string[];
}

export default function LatestPosts({
  posts,
  limit = 6,
  excludeSlugs = [],
}: LatestPostsProps) {
  const latestPosts = [...posts]
    .filter(post => !excludeSlugs.includes(post.slug))
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime())
    .slice(0, limit);

  if (latestPosts.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="latest-posts-title"
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        {/* Cabeçalho da seção */}
        <div className="mb-10 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
          <div className="max-w-2xl">
            <div className="flex items-center gap-2 text-secondary">
              <Newspaper size={18} aria-hidden="true" />

              <span className="text-xs font-bold uppercase tracking-widest">
                Mantenha-se informado
              </span>
            </div>

            <h2
              id="latest-posts-title"
              className="mt-3 text-3xl font-extrabold tracking-tight text-foreground sm:text-4xl"
            >
              Últimos artigos publicados
            </h2>

            <p className="mt-4 text-base leading-relaxed text-muted">
              Confira nossos conteúdos mais recentes sobre finanças pessoais,
              renda extra, investimentos e empreendedorismo.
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

        {/* Grid de artigos */}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {latestPosts.map(post => (
            <PostCard key={post.slug} post={post} variant="default" />
          ))}
        </div>

        {/* CTA */}
        <div className="mt-12 text-center">
          <Link
            href="/blog"
            className="inline-flex items-center justify-center gap-3 rounded-lg bg-primary px-7 py-4 text-sm font-semibold text-white transition-colors hover:bg-emerald-800"
          >
            Explorar todos os artigos
            <ArrowRight size={18} aria-hidden="true" />
          </Link>
        </div>
      </div>
    </section>
  );
}
