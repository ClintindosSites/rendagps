import Image from "next/image";
import Link from "next/link";

import { UserRound, ArrowRight, Globe } from "lucide-react";

import { FaLinkedinIn } from "react-icons/fa6";

import { getAuthorBySlug } from "@/data/authors";

interface AuthorBoxProps {
  authorSlug: string;
}

export default function AuthorBox({ authorSlug }: AuthorBoxProps) {
  const author = getAuthorBySlug(authorSlug);

  if (!author) {
    return null;
  }

  return (
    <section
      aria-labelledby="author-box-title"
      className="mt-10 rounded-2xl border border-border bg-background p-6 sm:p-8"
    >
      {/* Identificação da seção */}
      <h2
        id="author-box-title"
        className="mb-6 text-xs font-bold uppercase tracking-widest text-secondary"
      >
        Sobre o autor
      </h2>

      <div className="flex flex-col items-start gap-5 sm:flex-row sm:gap-6">
        {/* Foto ou logo do autor */}
        <div className="relative flex size-20 shrink-0 items-center justify-center overflow-hidden rounded-full border border-border bg-surface sm:size-24">
          {author.image ? (
            <Image
              src={author.image}
              alt={author.name}
              fill
              sizes="96px"
              className="object-cover"
            />
          ) : (
            <UserRound
              size={36}
              className="text-secondary"
              aria-hidden="true"
            />
          )}
        </div>

        {/* Informações do autor */}
        <div className="min-w-0 flex-1">
          <h3 className="text-xl font-bold text-foreground">{author.name}</h3>

          <p className="mt-1 text-sm font-semibold text-secondary">
            {author.role}
          </p>

          <p className="mt-4 text-sm leading-relaxed text-muted sm:text-base">
            {author.bio}
          </p>

          {/* Links profissionais */}
          {(author.website || author.linkedin) && (
            <div className="mt-5 flex flex-wrap items-center gap-3">
              {author.website && (
                <a
                  href={author.website}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-secondary hover:text-secondary"
                >
                  <Globe size={16} aria-hidden="true" />
                  Website
                </a>
              )}

              {author.linkedin && (
                <a
                  href={author.linkedin}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-2 rounded-lg border border-border bg-surface px-3 py-2 text-sm font-medium text-muted transition-colors hover:border-secondary hover:text-secondary"
                >
                  <FaLinkedinIn size={16} aria-hidden="true" />
                  LinkedIn
                </a>
              )}
            </div>
          )}
        </div>
      </div>

      {/* Navegação para outros conteúdos */}
      <div className="mt-6 border-t border-border pt-5">
        <Link
          href="/blog"
          className="group inline-flex items-center gap-2 text-sm font-semibold text-secondary transition-colors hover:text-primary"
        >
          Conheça outros conteúdos do Renda GPS
          <ArrowRight
            size={17}
            aria-hidden="true"
            className="transition-transform group-hover:translate-x-1"
          />
        </Link>
      </div>
    </section>
  );
}
