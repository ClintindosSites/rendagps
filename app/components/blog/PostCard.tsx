import Image from "next/image";
import Link from "next/link";

import { ArrowRight, CalendarDays, Clock } from "lucide-react";

import type { PostMetadata } from "@/types/post";

import { getCategoryBySlug } from "@/data/categories";
import { getAuthorBySlug } from "@/data/authors";

interface PostCardProps {
  post: PostMetadata;
  variant?: "default" | "featured" | "horizontal";
}

export default function PostCard({ post, variant = "default" }: PostCardProps) {
  const category = getCategoryBySlug(post.category);
  const author = getAuthorBySlug(post.author);

  const isHorizontal = variant === "horizontal";
  const isFeatured = variant === "featured";

  const formattedDate = new Intl.DateTimeFormat("pt-BR", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(post.date));

  const postUrl = `/blog/${post.slug}`;

  return (
    <article
      className={`group flex h-full ${
        isHorizontal
          ? "flex-col gap-4 border-b border-border pb-5 last:border-b-0 last:pb-0 sm:flex-row"
          : "flex-col overflow-hidden rounded-2xl border border-border bg-surface shadow-sm transition duration-300 hover:shadow-lg"
      }`}
    >
      {/* Imagem do artigo */}
      <Link
        href={postUrl}
        aria-label={post.title}
        className={`relative block shrink-0 overflow-hidden bg-slate-100 ${
          isHorizontal
            ? "aspect-video w-full rounded-xl sm:aspect-square sm:w-36"
            : isFeatured
              ? "aspect-16/10 w-full"
              : "aspect-video w-full"
        }`}
      >
        <Image
          src={post.image}
          alt={post.imageAlt}
          fill
          sizes={
            isHorizontal
              ? "(max-width: 639px) 100vw, 144px"
              : "(max-width: 639px) 100vw, 50vw"
          }
          className="object-cover transition-transform duration-500 group-hover:scale-105 motion-reduce:transform-none"
        />
      </Link>

      {/* Conteúdo do artigo */}
      <div
        className={`flex min-w-0 flex-1 flex-col ${
          isHorizontal
            ? "justify-center"
            : isFeatured
              ? "p-6 lg:p-8"
              : "p-5 sm:p-6"
        }`}
      >
        {/* Categoria */}
        {category && (
          <Link
            href={`/categorias/${category.slug}`}
            className={`mb-3 self-start text-xs font-bold uppercase tracking-wider text-secondary transition-colors hover:text-primary ${
              !isHorizontal
                ? "rounded-full bg-emerald-50 px-3 py-1.5 hover:bg-emerald-100"
                : ""
            }`}
          >
            {category.name}
          </Link>
        )}

        {/* Título */}
        <h3
          className={`font-bold leading-snug tracking-tight text-foreground ${
            isFeatured
              ? "text-2xl lg:text-3xl"
              : isHorizontal
                ? "text-lg"
                : "text-xl"
          }`}
        >
          <Link
            href={postUrl}
            className="transition-colors hover:text-secondary"
          >
            {post.title}
          </Link>
        </h3>

        {/* Descrição */}
        {!isHorizontal && (
          <p
            className={`mt-3 flex-1 text-sm leading-relaxed text-muted ${
              isFeatured ? "" : "line-clamp-3"
            }`}
          >
            {post.description}
          </p>
        )}

        {/* Informações do artigo */}
        <div className="mt-4 flex flex-wrap items-center gap-x-4 gap-y-2 text-xs text-muted">
          {!isHorizontal && (
            <span className="inline-flex items-center gap-1.5">
              <CalendarDays size={14} aria-hidden="true" />

              <time dateTime={post.date}>{formattedDate}</time>
            </span>
          )}

          <span className="inline-flex items-center gap-1.5">
            <Clock size={14} aria-hidden="true" />

            {post.readingTime}
          </span>
        </div>

        {/* Autor */}
        {!isHorizontal && (
          <p className="mt-3 text-xs text-muted">
            Por{" "}
            <span className="font-medium text-foreground">
              {author?.name ?? "Renda GPS"}
            </span>
          </p>
        )}

        {/* Chamada para ação */}
        {!isHorizontal && (
          <div className="mt-auto pt-5">
            <Link
              href={postUrl}
              aria-label={`Continuar lendo: ${post.title}`}
              className="inline-flex w-full items-center justify-between gap-2 border-t border-border pt-4 text-sm font-bold text-secondary transition-colors hover:text-primary"
            >
              Continuar lendo
              <ArrowRight
                size={18}
                aria-hidden="true"
                className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
              />
            </Link>
          </div>
        )}
      </div>
    </article>
  );
}
