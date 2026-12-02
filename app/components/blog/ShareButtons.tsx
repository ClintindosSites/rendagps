"use client";

import { useState } from "react";

import {
  FaWhatsapp,
  FaFacebookF,
  FaXTwitter,
  FaThreads,
  FaInstagram,
  FaPinterestP,
  FaTelegram,
} from "react-icons/fa6";

import { Link2, Check, Share2 } from "lucide-react";

interface ShareButtonsProps {
  title: string;
  url: string;
  image?: string;
  description?: string;
  variant?: "horizontal" | "vertical";
}

export default function ShareButtons({
  title,
  url,
  image,
  description,
  variant = "horizontal",
}: ShareButtonsProps) {
  const [copied, setCopied] = useState(false);
  const [feedback, setFeedback] = useState("");

  const encodedUrl = encodeURIComponent(url);
  const encodedTitle = encodeURIComponent(title);

  const encodedText = encodeURIComponent(`${title}\n\n${url}`);

  const isVertical = variant === "vertical";

  const socialLinks = [
    {
      name: "WhatsApp",
      icon: FaWhatsapp,
      color: "bg-[#25D366]",
      href: `https://api.whatsapp.com/send?text=${encodedText}`,
    },
    {
      name: "Facebook",
      icon: FaFacebookF,
      color: "bg-[#1877F2]",
      href: `https://www.facebook.com/sharer/sharer.php?u=${encodedUrl}`,
    },
    {
      name: "X",
      icon: FaXTwitter,
      color: "bg-black",
      href: `https://twitter.com/intent/tweet?text=${encodedTitle}&url=${encodedUrl}`,
    },
    {
      name: "Threads",
      icon: FaThreads,
      color: "bg-[#101010]",
      href: `https://www.threads.net/intent/post?text=${encodedText}`,
    },
    {
      name: "Pinterest",
      icon: FaPinterestP,
      color: "bg-[#E60023]",
      href:
        `https://pinterest.com/pin/create/button/?url=${encodedUrl}` +
        `&media=${encodeURIComponent(image ?? "")}` +
        `&description=${encodeURIComponent(description ?? title)}`,
    },
    {
      name: "Telegram",
      icon: FaTelegram,
      color: "bg-[#229ED9]",
      href: `https://t.me/share/url?url=${encodedUrl}&text=${encodedTitle}`,
    },
  ];

  const buttonClassName =
    "flex size-10 shrink-0 items-center justify-center rounded-full text-white transition-all duration-200 hover:-translate-y-1 hover:opacity-90 hover:shadow-md focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-secondary motion-reduce:transform-none";

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(url);

      setCopied(true);
      setFeedback("Link copiado com sucesso!");

      window.setTimeout(() => {
        setCopied(false);
        setFeedback("");
      }, 2500);
    } catch {
      setFeedback(
        "Não foi possível copiar. Copie o endereço pela barra do navegador."
      );
    }
  }

  async function handleNativeShare() {
    if (typeof navigator.share === "function") {
      try {
        await navigator.share({
          title,
          text: description ?? title,
          url,
        });

        return;
      } catch (error) {
        if (error instanceof Error && error.name === "AbortError") {
          return;
        }
      }
    }

    await copyLink();
  }

  return (
    <div
      role="group"
      aria-label="Compartilhar artigo"
      className={
        isVertical
          ? "flex flex-col items-center gap-3"
          : "flex flex-wrap items-center gap-3"
      }
    >
      {!isVertical && (
        <span className="mr-1 text-sm font-semibold text-foreground">
          Compartilhar:
        </span>
      )}

      {/* Redes sociais */}
      {socialLinks.map(social => {
        const Icon = social.icon;

        return (
          <a
            key={social.name}
            href={social.href}
            target="_blank"
            rel="noopener noreferrer"
            title={`Compartilhar no ${social.name}`}
            aria-label={`Compartilhar no ${social.name}`}
            className={`${buttonClassName} ${social.color}`}
          >
            <Icon size={18} aria-hidden="true" />
          </a>
        );
      })}

      {/* Instagram: menu nativo ou copiar link */}
      <button
        type="button"
        onClick={handleNativeShare}
        title="Compartilhar via Instagram ou copiar link"
        aria-label="Abrir opções de compartilhamento para Instagram"
        className={`${buttonClassName} bg-linear-to-tr from-[#FEDA75] via-[#D62976] to-[#4F5BD5]`}
      >
        <FaInstagram size={19} aria-hidden="true" />
      </button>

      {/* Compartilhamento nativo */}
      <button
        type="button"
        onClick={handleNativeShare}
        title="Mais opções de compartilhamento"
        aria-label="Mais opções de compartilhamento"
        className={`${buttonClassName} bg-primary`}
      >
        <Share2 size={18} aria-hidden="true" />
      </button>

      {/* Copiar link */}
      <button
        type="button"
        onClick={copyLink}
        title={copied ? "Link copiado!" : "Copiar link"}
        aria-label={copied ? "Link copiado!" : "Copiar link"}
        className={`${buttonClassName} ${
          copied ? "bg-secondary" : "bg-slate-600"
        }`}
      >
        {copied ? (
          <Check size={18} aria-hidden="true" />
        ) : (
          <Link2 size={18} aria-hidden="true" />
        )}
      </button>

      {/* Feedback acessível */}
      <span
        role="status"
        aria-live="polite"
        className={
          isVertical ? "sr-only" : "text-xs font-medium text-secondary"
        }
      >
        {feedback}
      </span>
    </div>
  );
}
