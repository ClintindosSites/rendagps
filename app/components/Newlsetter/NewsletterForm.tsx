"use client";

import { useState, type FormEvent } from "react";
import Link from "next/link";

import {
  ArrowRight,
  LoaderCircle,
  CheckCircle2,
  AlertCircle,
  LockKeyhole,
} from "lucide-react";

type Status = "idle" | "loading" | "success" | "error";

export default function NewsletterForm() {
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [consent, setConsent] = useState(false);
  const [website, setWebsite] = useState("");

  const [status, setStatus] = useState<Status>("idle");

  const [message, setMessage] = useState("");

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    if (!consent || status === "loading") return;

    setStatus("loading");
    setMessage("");

    try {
      const response = await fetch("/api/newsletter", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          name,
          email,
          consent,
          website,
        }),
      });

      const data = await response.json();

      if (!response.ok) {
        throw new Error(
          data.message || "Não foi possível realizar sua inscrição."
        );
      }

      setStatus("success");
      setMessage(data.message);

      setName("");
      setEmail("");
      setConsent(false);
    } catch (error) {
      setStatus("error");

      setMessage(
        error instanceof Error
          ? error.message
          : "Ocorreu um erro. Tente novamente."
      );
    }
  }

  if (status === "success") {
    return (
      <div
        role="status"
        className="flex min-h-80 flex-col items-center justify-center text-center"
      >
        <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-emerald-100 text-secondary">
          <CheckCircle2 size={34} />
        </div>

        <h3 className="text-2xl font-bold text-primary">
          Solicitação recebida!
        </h3>

        <p className="mt-3 text-sm leading-relaxed text-muted">{message}</p>

        <Link
          href="/blog"
          className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-secondary"
        >
          Explorar nossos conteúdos
          <ArrowRight size={17} />
        </Link>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      {/* Nome */}
      <div>
        <label
          htmlFor="newsletter-name"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Seu nome
        </label>

        <input
          id="newsletter-name"
          type="text"
          name="name"
          autoComplete="given-name"
          placeholder="Como podemos chamar você?"
          value={name}
          onChange={event => setName(event.target.value)}
          maxLength={100}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
        />
      </div>

      {/* E-mail */}
      <div>
        <label
          htmlFor="newsletter-email"
          className="mb-2 block text-sm font-semibold text-foreground"
        >
          Seu melhor e-mail
        </label>

        <input
          id="newsletter-email"
          type="email"
          name="email"
          autoComplete="email"
          placeholder="seuemail@exemplo.com"
          value={email}
          onChange={event => setEmail(event.target.value)}
          maxLength={254}
          required
          className="w-full rounded-lg border border-border bg-background px-4 py-3 text-sm text-foreground outline-none transition focus:border-secondary focus:ring-2 focus:ring-secondary/20"
        />
      </div>

      {/* Honeypot contra bots */}
      <div aria-hidden="true" className="hidden">
        <input
          type="text"
          name="website"
          tabIndex={-1}
          autoComplete="off"
          value={website}
          onChange={event => setWebsite(event.target.value)}
        />
      </div>

      {/* Consentimento */}
      <div className="flex items-start gap-3">
        <input
          id="newsletter-consent"
          type="checkbox"
          checked={consent}
          onChange={event => setConsent(event.target.checked)}
          required
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer accent-secondary"
        />

        <label
          htmlFor="newsletter-consent"
          className="text-xs leading-relaxed text-muted"
        >
          Aceito receber conteúdos, novidades e ofertas do Renda GPS por e-mail,
          conforme nossa{" "}
          <Link
            href="/politica-de-privacidade"
            className="font-semibold text-secondary underline"
          >
            Política de Privacidade
          </Link>
          .
        </label>
      </div>

      {/* Mensagem de erro */}
      {status === "error" && (
        <div
          role="alert"
          className="flex items-start gap-2 rounded-lg border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          <AlertCircle size={18} className="shrink-0" />

          <span>{message}</span>
        </div>
      )}

      {/* Botão */}
      <button
        type="submit"
        disabled={status === "loading" || !consent}
        className="inline-flex w-full cursor-pointer items-center justify-center gap-3 rounded-lg bg-secondary px-5 py-4 text-sm font-bold text-white transition-colors hover:bg-primary disabled:cursor-not-allowed disabled:opacity-60"
      >
        {status === "loading" ? (
          <>
            <LoaderCircle size={18} className="animate-spin" />
            Enviando...
          </>
        ) : (
          <>
            Quero me inscrever
            <ArrowRight size={18} />
          </>
        )}
      </button>

      {/* Privacidade */}
      <div className="flex items-center justify-center gap-2 text-xs text-muted">
        <LockKeyhole size={14} />

        <span>Respeitamos sua privacidade.</span>
      </div>
    </form>
  );
}
