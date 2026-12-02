import Link from "next/link";

import { CalendarDays, Clock, UserRound } from "lucide-react";

import type { PostMetadata } from "@/types/post";

import { getAuthorBySlug } from "@/data/authors";
import { getCategoryBySlug } from "@/data/categories";
import { site } from "@/data/site";

import ShareButtons from "@/app/components/blog/ShareButtons";

interface PostHeaderProps {
  post: PostMetadata;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("pt-BR", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(new Date(date));
}

export default function PostHeader({ post }: PostHeaderProps) {
  const author = getAuthorBySlug(post.author);
  const category = getCategoryBySlug(post.category);

  const postUrl = new URL(`/blog/${post.slug}`, site.url).href;

  const postImage = new URL(post.image, site.url).href;

  return (
    <header className="p-6 sm:p-8 xl:p-10">
      {/* Categoria */}
      {category && (
        <Link
          href={`/categorias/${category.slug}`}
          className="mb-5 inline-flex rounded-full bg-emerald-100 px-4 py-2 text-xs font-bold uppercase tracking-wider text-primary transition-colors hover:bg-emerald-200"
        >
          {category.name}
        </Link>
      )}

      {/* Título do artigo */}
      <h1 className="text-3xl font-extrabold leading-tight tracking-tight text-foreground sm:text-4xl xl:text-5xl">
        {post.title}
      </h1>

      {/* Descrição */}
      <p className="mt-5 text-lg leading-relaxed text-muted">
        {post.description}
      </p>

      {/* Informações do artigo */}
      <div className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 border-t border-border pt-6 text-sm text-muted">
        {/* Autor */}
        <div className="flex items-center gap-2">
          <UserRound size={17} aria-hidden="true" className="shrink-0" />

          <span>{author?.name ?? site.name}</span>
        </div>

        {/* Data de publicação */}
        <div className="flex items-center gap-2">
          <CalendarDays size={17} aria-hidden="true" className="shrink-0" />

          <time dateTime={post.date}>{formatDate(post.date)}</time>
        </div>

        {/* Tempo de leitura */}
        <div className="flex items-center gap-2">
          <Clock size={17} aria-hidden="true" className="shrink-0" />

          <span>{post.readingTime}</span>
        </div>
      </div>

      {/* Última atualização */}
      {post.updatedAt && (
        <p className="mt-4 text-xs text-muted">
          Atualizado em{" "}
          <time dateTime={post.updatedAt}>{formatDate(post.updatedAt)}</time>
        </p>
      )}

      {/* Compartilhamento social */}
      <div className="mt-6 border-t border-border pt-6">
        <ShareButtons
          title={post.title}
          url={postUrl}
          image={postImage}
          description={post.description}
        />
      </div>
    </header>
  );
}
