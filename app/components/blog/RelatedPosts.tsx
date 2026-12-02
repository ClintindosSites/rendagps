import Link from "next/link";

import { BookOpen, ArrowRight } from "lucide-react";

import { getRelatedPosts } from "@/lib/blog";

import PostCard from "@/app/components/blog/PostCard";

interface RelatedPostsProps {
  currentSlug: string;
  limit?: number;
}

export default function RelatedPosts({
  currentSlug,
  limit = 3,
}: RelatedPostsProps) {
  const relatedPosts = getRelatedPosts(currentSlug, limit);

  // Não renderizar a seção quando não
  // existirem artigos relacionados.
  if (relatedPosts.length === 0) {
    return null;
  }

  return (
    <section
      aria-labelledby="related-posts-title"
      className="mt-16 border-t border-border pt-12 lg:mt-20 lg:pt-16"
    >
      {/* Cabeçalho da seção */}
      <div className="mb-8">
        <div className="mb-4 flex items-center gap-3">
          <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-primary">
            <BookOpen size={24} aria-hidden="true" />
          </div>

          <span className="text-xs font-bold uppercase tracking-widest text-secondary">
            Continue aprendendo
          </span>
        </div>

        <h2
          id="related-posts-title"
          className="text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl"
        >
          Artigos relacionados
        </h2>

        <p className="mt-3 max-w-2xl text-sm leading-relaxed text-muted sm:text-base">
          Confira outros conteúdos que podem ajudar você a organizar suas
          finanças, ampliar seus conhecimentos e continuar evoluindo
          financeiramente.
        </p>
      </div>

      {/* Artigos relacionados */}
      <div className="grid items-stretch gap-6 sm:grid-cols-2 lg:grid-cols-3">
        {relatedPosts.map(post => (
          <PostCard key={post.slug} post={post} variant="default" />
        ))}
      </div>

      {/* CTA para o blog */}
      <div className="mt-10 flex justify-center">
        <Link
          href="/blog"
          className="group inline-flex items-center justify-center gap-2 rounded-xl border border-primary px-6 py-3 text-sm font-semibold text-primary transition-colors hover:bg-primary hover:text-white"
        >
          Ver todos os artigos
          <ArrowRight
            size={18}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
