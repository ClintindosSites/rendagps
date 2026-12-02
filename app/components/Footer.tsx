import Image from "next/image";
import Link from "next/link";

import { Mail, ShieldCheck, ArrowUpRight } from "lucide-react";

import {
  FaInstagram,
  FaFacebookF,
  FaYoutube,
  FaLinkedinIn,
} from "react-icons/fa6";

import type { IconType } from "react-icons";
import type { LucideIcon } from "lucide-react";

import { site } from "@/data/site";
import { categories } from "@/data/categories";
import { tools } from "@/data/tools";

const institutionalLinks = [
  {
    label: "Sobre o Renda GPS",
    href: "/sobre",
  },
  {
    label: "Nosso blog",
    href: "/blog",
  },
  {
    label: "Cursos e produtos",
    href: "/cursos",
  },
  {
    label: "Fale conosco",
    href: "/contato",
  },
  {
    label: "Política Editorial",
    href: "/politica-editorial",
  },
  {
    label: "Política de Privacidade",
    href: "/politica-de-privacidade",
  },
  {
    label: "Termos de Uso",
    href: "/termos-de-uso",
  },
  {
    label: "Aviso Legal",
    href: "/aviso-legal",
  },
];

const socialLinks: {
  label: string;
  href: string;
  icon: IconType | LucideIcon;
}[] = [
  {
    label: "Instagram",
    href: site.social.instagram,
    icon: FaInstagram,
  },
  {
    label: "Facebook",
    href: site.social.facebook,
    icon: FaFacebookF,
  },
  {
    label: "YouTube",
    href: site.social.youtube,
    icon: FaYoutube,
  },
  {
    label: "LinkedIn",
    href: site.social.linkedin,
    icon: FaLinkedinIn,
  },
  {
    label: "E-mail",
    href: site.contact.email ? `mailto:${site.contact.email}` : "",
    icon: Mail,
  },
];
const footerLinkClass =
  "inline-flex items-center gap-1 text-sm leading-relaxed text-emerald-50/65 transition-colors hover:text-emerald-300";

export default function Footer() {
  const availableSocialLinks = socialLinks.filter(social => social.href);

  const featuredTools = tools.filter(tool => tool.featured).slice(0, 6);

  return (
    <footer className="bg-[#032e23] text-white">
      {/* Conteúdo principal */}
      <div className="mx-auto max-w-7xl px-5 pb-12 pt-16 md:px-8 lg:pt-20">
        <div className="grid gap-x-10 gap-y-12 sm:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.1fr_1fr]">
          {/* Identidade do portal */}
          <div>
            <Link
              href="/"
              aria-label="Renda GPS - Página inicial"
              className="inline-flex rounded-xl bg-white p-3"
            >
              <Image
                src={site.logo}
                alt={site.name}
                width={180}
                height={60}
                className="h-12 w-auto object-contain"
              />
            </Link>

            <p className="mt-5 text-sm font-semibold text-emerald-300">
              {site.slogan}
            </p>

            <p className="mt-4 max-w-sm text-sm leading-relaxed text-emerald-50/65">
              {site.description}
            </p>

            {/* Redes sociais */}
            {availableSocialLinks.length > 0 && (
              <div className="mt-6 flex flex-wrap items-center gap-3">
                {availableSocialLinks.map(social => {
                  const Icon = social.icon;

                  return (
                    <a
                      key={social.label}
                      href={social.href}
                      target={
                        social.href.startsWith("mailto:") ? undefined : "_blank"
                      }
                      rel={
                        social.href.startsWith("mailto:")
                          ? undefined
                          : "noopener noreferrer"
                      }
                      aria-label={social.label}
                      className="flex h-10 w-10 items-center justify-center rounded-lg border border-white/10 bg-white/5 text-emerald-100 transition-colors hover:border-emerald-400 hover:bg-emerald-400 hover:text-primary"
                    >
                      <Icon size={19} aria-hidden="true" />
                    </a>
                  );
                })}
              </div>
            )}
          </div>

          {/* Categorias */}
          <nav aria-labelledby="footer-categories">
            <h2
              id="footer-categories"
              className="mb-6 text-base font-bold text-white"
            >
              Explore conteúdos
            </h2>

            <ul className="space-y-3">
              {categories.map(category => (
                <li key={category.slug}>
                  <Link
                    href={`/categorias/${category.slug}`}
                    className={footerLinkClass}
                  >
                    {category.name}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          {/* Ferramentas */}
          <nav aria-labelledby="footer-tools">
            <h2
              id="footer-tools"
              className="mb-6 text-base font-bold text-white"
            >
              Ferramentas gratuitas
            </h2>

            <ul className="space-y-3">
              {featuredTools.map(tool => (
                <li key={tool.slug}>
                  <Link
                    href={`/ferramentas/${tool.slug}`}
                    className={footerLinkClass}
                  >
                    {tool.name.replace(/^Calculadora de /, "")}
                  </Link>
                </li>
              ))}

              <li className="pt-2">
                <Link
                  href="/ferramentas"
                  className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-300 transition-colors hover:text-white"
                >
                  Ver todas as ferramentas
                  <ArrowUpRight size={15} aria-hidden="true" />
                </Link>
              </li>
            </ul>
          </nav>

          {/* Institucional */}
          <nav aria-labelledby="footer-institutional">
            <h2
              id="footer-institutional"
              className="mb-6 text-base font-bold text-white"
            >
              Institucional
            </h2>

            <ul className="space-y-3">
              {institutionalLinks.map(link => (
                <li key={link.href}>
                  <Link href={link.href} className={footerLinkClass}>
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>
        </div>

        {/* Transparência editorial e comercial */}
        <div className="mt-12 border-t border-white/10 pt-8">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-emerald-400/20 bg-emerald-400/10">
              <ShieldCheck
                size={23}
                className="text-emerald-300"
                aria-hidden="true"
              />
            </div>

            <div>
              <h2 className="text-sm font-semibold text-white">
                Nosso compromisso com a transparência
              </h2>

              <p className="mt-2 max-w-5xl text-xs leading-relaxed text-emerald-50/60">
                Os conteúdos publicados no Renda GPS possuem finalidade
                educativa e informativa e não constituem recomendações
                individualizadas de investimentos, crédito ou serviços
                financeiros. Algumas páginas podem conter publicidade e links de
                afiliados, pelos quais podemos receber comissões.
              </p>

              <Link
                href="/aviso-legal"
                className="mt-3 inline-flex items-center gap-1 text-xs font-medium text-emerald-300 hover:underline"
              >
                Saiba mais sobre nossa política de transparência
                <ArrowUpRight size={13} aria-hidden="true" />
              </Link>
            </div>
          </div>
        </div>
      </div>

      {/* Barra inferior */}
      <div className="border-t border-white/10 bg-black/10">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-5 py-6 text-center md:flex-row md:px-8 md:text-left">
          <p className="text-xs text-emerald-50/60">
            © {site.foundedYear} {site.name}. Todos os direitos reservados.
          </p>

          <p className="flex flex-wrap items-center justify-center gap-1 text-xs text-emerald-50/60">
            Desenvolvido por
            <a
              href={site.developer.url}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 font-semibold text-emerald-300 transition-colors hover:text-white"
            >
              {site.developer.name}

              <ArrowUpRight size={13} aria-hidden="true" />
            </a>
          </p>
        </div>
      </div>
    </footer>
  );
}
