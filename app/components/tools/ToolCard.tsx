import Link from "next/link";

import {
  TrendingUp,
  Wallet,
  CalendarDays,
  Palmtree,
  Calculator,
  ShieldCheck,
  ArrowRight,
  type LucideIcon,
} from "lucide-react";

import type { FinancialTool } from "@/types/tool";

const toolIcons: Record<string, LucideIcon> = {
  "trending-up": TrendingUp,
  wallet: Wallet,
  "calendar-days": CalendarDays,
  palmtree: Palmtree,
  calculator: Calculator,
  "shield-check": ShieldCheck,
};

interface ToolCardProps {
  tool: FinancialTool;
}

export default function ToolCard({ tool }: ToolCardProps) {
  const Icon = toolIcons[tool.icon] ?? Calculator;

  return (
    <Link
      href={`/ferramentas/${tool.slug}`}
      className="group flex h-full flex-col rounded-2xl border border-border bg-surface p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-emerald-400 hover:shadow-xl motion-reduce:transform-none motion-reduce:transition-none lg:p-8"
    >
      {/* Ícone da ferramenta */}
      <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-xl bg-emerald-100 text-primary transition-colors group-hover:bg-primary group-hover:text-white">
        <Icon size={28} strokeWidth={1.8} aria-hidden="true" />
      </div>

      {/* Identificação */}
      <span className="mb-3 text-xs font-semibold uppercase tracking-wider text-secondary">
        Ferramenta gratuita
      </span>

      {/* Título */}
      <h3 className="text-xl font-bold leading-snug text-foreground transition-colors group-hover:text-primary">
        {tool.name}
      </h3>

      {/* Descrição */}
      <p className="mt-3 flex-1 text-sm leading-relaxed text-muted">
        {tool.description}
      </p>

      {/* Chamada para ação */}
      <div className="mt-6 flex items-center gap-2 text-sm font-semibold text-secondary">
        Utilizar ferramenta
        <ArrowRight
          size={17}
          aria-hidden="true"
          className="transition-transform group-hover:translate-x-1 motion-reduce:transform-none"
        />
      </div>
    </Link>
  );
}
