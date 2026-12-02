import { ListTree, ChevronRight } from "lucide-react";

import type { TableOfContentsItem } from "@/types/post";

interface TableOfContentsProps {
  items: TableOfContentsItem[];
}

export default function TableOfContents({ items }: TableOfContentsProps) {
  if (items.length === 0) {
    return null;
  }

  return (
    <nav
      aria-labelledby="table-of-contents-title"
      className="my-8 rounded-2xl border border-emerald-200 bg-emerald-50/60 p-5 sm:p-7"
    >
      {/* Cabeçalho */}
      <div className="mb-5 flex items-center gap-3">
        <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white">
          <ListTree size={22} aria-hidden="true" />
        </div>

        <div>
          <h2
            id="table-of-contents-title"
            className="text-lg font-bold text-primary"
          >
            Neste artigo você encontrará
          </h2>

          <p className="mt-1 text-sm text-muted">
            Navegue pelos principais tópicos.
          </p>
        </div>
      </div>

      {/* Links */}
      <ul className="space-y-1">
        {items.map(item => (
          <li key={item.id} className={item.level === 3 ? "ml-6" : ""}>
            <a
              href={`#${item.id}`}
              className={`group flex items-start gap-2 rounded-lg px-3 py-2 text-sm leading-relaxed transition-colors hover:bg-emerald-100 hover:text-primary ${
                item.level === 2
                  ? "font-semibold text-foreground"
                  : "text-muted"
              }`}
            >
              <ChevronRight
                size={16}
                aria-hidden="true"
                className="mt-0.5 shrink-0 text-secondary transition-transform group-hover:translate-x-0.5"
              />

              <span>{item.title}</span>
            </a>
          </li>
        ))}
      </ul>
    </nav>
  );
}
