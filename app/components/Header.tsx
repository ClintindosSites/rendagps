"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";

import {
  Menu,
  X,
  Search,
  Home,
  Wallet,
  Banknote,
  TrendingUp,
  BriefcaseBusiness,
  Calculator,
  GraduationCap,
  ChevronRight,
} from "lucide-react";

const navigation = [
  {
    label: "Início",
    href: "/",
    icon: Home,
  },
  {
    label: "Finanças Pessoais",
    href: "/categorias/financas-pessoais",
    icon: Wallet,
  },
  {
    label: "Renda Extra",
    href: "/categorias/renda-extra",
    icon: Banknote,
  },
  {
    label: "Investimentos",
    href: "/categorias/investimentos",
    icon: TrendingUp,
  },
  {
    label: "Empreendedorismo",
    href: "/categorias/empreendedorismo",
    icon: BriefcaseBusiness,
  },
  {
    label: "Ferramentas",
    href: "/ferramentas",
    icon: Calculator,
  },
  {
    label: "Cursos",
    href: "/cursos",
    icon: GraduationCap,
  },
];

export default function Header() {
  const pathname = usePathname();

  const [open, setOpen] = useState(false);
  const [searchOpen, setSearchOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === "/";
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  useEffect(() => {
    if (!open) return;

    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [open]);

  useEffect(() => {
    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
        setSearchOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  return (
    <>
      {/* Barra institucional */}
      <div className="bg-primary text-white">
        <div className="mx-auto flex max-w-7xl items-center justify-center px-5 py-2 text-xs lg:justify-between lg:px-8">
          <p>O caminho para sua evolução financeira</p>

          <div className="hidden items-center gap-6 lg:flex">
            <Link href="/sobre" className="transition hover:text-emerald-300">
              Sobre nós
            </Link>

            <Link href="/contato" className="transition hover:text-emerald-300">
              Contato
            </Link>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-white shadow-sm">
        {/* Logo e pesquisa */}
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-6 px-5 py-4 lg:px-8">
          <Link
            href="/"
            aria-label="Renda GPS - Página inicial"
            className="shrink-0"
            onClick={() => {
              setOpen(false);
              setSearchOpen(false);
            }}
          >
            <Image
              src="/logo.webp"
              alt="Renda GPS"
              width={180}
              height={60}
              className="h-12 w-auto object-contain lg:h-14"
            />
          </Link>

          {/* Pesquisa desktop */}
          <form
            action="/blog"
            method="GET"
            role="search"
            className="hidden w-full max-w-md items-center gap-3 rounded-lg border border-border bg-background px-4 transition focus-within:border-secondary lg:flex"
          >
            <Search
              size={20}
              className="shrink-0 text-muted"
              aria-hidden="true"
            />

            <input
              type="search"
              name="q"
              aria-label="Pesquisar artigos"
              placeholder="O que você procura?"
              className="min-w-0 flex-1 bg-transparent py-3 text-sm text-foreground outline-none placeholder:text-muted"
              required
            />

            <button
              type="submit"
              className="cursor-pointer text-sm font-semibold text-primary hover:text-secondary"
            >
              Buscar
            </button>
          </form>

          {/* Botões mobile */}
          <div className="flex items-center gap-2 lg:hidden">
            <button
              type="button"
              aria-label="Abrir pesquisa"
              aria-expanded={searchOpen}
              aria-controls="mobile-search"
              onClick={() => setSearchOpen(!searchOpen)}
              className="cursor-pointer rounded-lg p-2 text-primary transition hover:bg-emerald-50"
            >
              {searchOpen ? <X size={23} /> : <Search size={23} />}
            </button>

            <button
              type="button"
              aria-label="Abrir menu"
              aria-expanded={open}
              aria-controls="mobile-menu"
              onClick={() => {
                setSearchOpen(false);
                setOpen(true);
              }}
              className="cursor-pointer rounded-lg p-2 text-primary transition hover:bg-emerald-50"
            >
              <Menu size={27} />
            </button>
          </div>
        </div>

        {/* Navegação desktop */}
        <div className="hidden border-t border-border lg:block">
          <nav
            aria-label="Navegação principal"
            className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-8"
          >
            {navigation.map(item => (
              <Link
                key={item.href}
                href={item.href}
                aria-current={isActive(item.href) ? "page" : undefined}
                className={`whitespace-nowrap border-b-2 py-4 text-sm font-semibold transition-colors ${
                  isActive(item.href)
                    ? "border-secondary text-secondary"
                    : "border-transparent text-foreground hover:border-secondary hover:text-secondary"
                }`}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>

        {/* Pesquisa mobile */}
        {searchOpen && (
          <div
            id="mobile-search"
            className="border-t border-border px-5 py-4 lg:hidden"
          >
            <form
              action="/blog"
              method="GET"
              role="search"
              onSubmit={() => setSearchOpen(false)}
              className="flex items-center gap-3 rounded-lg border border-border bg-background px-3"
            >
              <Search size={19} className="shrink-0 text-muted" />

              <input
                type="search"
                name="q"
                aria-label="Pesquisar artigos"
                placeholder="Pesquisar no Renda GPS..."
                className="min-w-0 flex-1 bg-transparent py-3 text-sm outline-none"
                autoFocus
                required
              />

              <button
                type="submit"
                className="cursor-pointer text-sm font-semibold text-secondary"
              >
                Buscar
              </button>
            </form>
          </div>
        )}
      </header>

      {/* Overlay do menu mobile */}
      {open && (
        <div
          className="fixed inset-0 z-50 bg-slate-950/50 backdrop-blur-sm lg:hidden"
          onClick={() => setOpen(false)}
          aria-hidden="true"
        />
      )}

      {/* Menu lateral mobile */}
      <aside
        id="mobile-menu"
        aria-label="Menu mobile"
        inert={!open}
        className={`fixed inset-y-0 right-0 z-60 flex w-[85%] max-w-sm flex-col bg-white shadow-2xl transition-transform duration-300 lg:hidden ${
          open ? "translate-x-0" : "translate-x-full"
        }`}
      >
        {/* Cabeçalho do menu */}
        <div className="flex items-center justify-between border-b border-border p-5">
          <Link href="/" onClick={() => setOpen(false)}>
            <Image
              src="/logo.webp"
              alt="Renda GPS"
              width={150}
              height={50}
              className="h-11 w-auto object-contain"
            />
          </Link>

          <button
            type="button"
            aria-label="Fechar menu"
            onClick={() => setOpen(false)}
            className="cursor-pointer rounded-lg p-2 text-muted transition hover:bg-background hover:text-primary"
          >
            <X size={25} />
          </button>
        </div>

        {/* Links mobile */}
        <div className="flex-1 overflow-y-auto p-5">
          <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted">
            Explore o Renda GPS
          </p>

          <nav aria-label="Navegação mobile" className="flex flex-col gap-1">
            {navigation.map(item => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={() => setOpen(false)}
                  aria-current={active ? "page" : undefined}
                  className={`flex items-center gap-3 rounded-lg px-3 py-4 text-sm font-medium transition ${
                    active
                      ? "bg-emerald-50 text-secondary"
                      : "text-foreground hover:bg-background hover:text-secondary"
                  }`}
                >
                  <Icon size={21} />

                  <span className="flex-1">{item.label}</span>

                  <ChevronRight size={16} className="opacity-50" />
                </Link>
              );
            })}
          </nav>

          <div className="mt-6 border-t border-border pt-6">
            <p className="mb-4 text-xs font-bold uppercase tracking-widest text-muted">
              Institucional
            </p>

            <div className="flex flex-col gap-4 px-3 text-sm text-muted">
              <Link
                href="/sobre"
                onClick={() => setOpen(false)}
                className="hover:text-secondary"
              >
                Sobre nós
              </Link>

              <Link
                href="/contato"
                onClick={() => setOpen(false)}
                className="hover:text-secondary"
              >
                Contato
              </Link>

              <Link
                href="/politica-de-privacidade"
                onClick={() => setOpen(false)}
                className="hover:text-secondary"
              >
                Política de Privacidade
              </Link>
            </div>
          </div>
        </div>

        {/* Rodapé do menu */}
        <div className="border-t border-border bg-background p-5">
          <p className="text-sm font-semibold text-primary">Renda GPS</p>

          <p className="mt-1 text-xs leading-relaxed text-muted">
            Conhecimento para transformar sua vida financeira.
          </p>
        </div>
      </aside>
    </>
  );
}
