import { Mail, CheckCircle2, Send } from "lucide-react";

import NewsletterForm from "../Newlsetter/NewsletterForm";
const benefits = [
  "Dicas práticas de educação financeira",
  "Novas oportunidades de renda extra",
  "Ferramentas e materiais gratuitos",
  "Cursos e ofertas selecionadas",
];

export default function Newsletter() {
  return (
    <section
      aria-labelledby="newsletter-title"
      className="bg-background py-16 lg:py-24"
    >
      <div className="mx-auto max-w-7xl px-5 md:px-8">
        <div className="relative overflow-hidden rounded-3xl bg-primary text-white">
          {/* Elementos decorativos */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -left-40 -top-40 h-125 w-125 rounded-full bg-emerald-400/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-40 -right-40 h-125 w-125 rounded-full bg-emerald-400/10 blur-3xl"
          />

          <Send
            size={300}
            strokeWidth={0.5}
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 left-20 hidden -rotate-12 text-white/5 lg:block"
          />

          <div className="relative grid items-center gap-10 p-6 sm:p-10 lg:grid-cols-[1.15fr_1fr] lg:gap-16 lg:p-16">
            {/* Conteúdo */}
            <div>
              <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-emerald-300/20 bg-white/10 px-4 py-2">
                <Mail
                  size={17}
                  className="text-emerald-300"
                  aria-hidden="true"
                />

                <span className="text-xs font-bold uppercase tracking-widest text-emerald-200">
                  Newsletter Renda GPS
                </span>
              </div>

              <h2
                id="newsletter-title"
                className="text-3xl font-extrabold leading-tight tracking-tight sm:text-4xl lg:text-5xl"
              >
                Sua evolução financeira começa na sua{" "}
                <span className="text-emerald-300">caixa de entrada.</span>
              </h2>

              <p className="mt-6 max-w-xl text-base leading-relaxed text-emerald-50/80 sm:text-lg">
                Receba conteúdos, estratégias e oportunidades para organizar
                suas finanças, desenvolver novas habilidades e construir um
                futuro financeiro mais seguro.
              </p>

              {/* Benefícios */}
              <div className="mt-8 space-y-4">
                {benefits.map(benefit => (
                  <div key={benefit} className="flex items-center gap-3">
                    <CheckCircle2
                      size={20}
                      className="shrink-0 text-emerald-300"
                      aria-hidden="true"
                    />

                    <span className="text-sm font-medium text-emerald-50">
                      {benefit}
                    </span>
                  </div>
                ))}
              </div>

              <p className="mt-8 text-xs leading-relaxed text-emerald-100/70">
                Inscrição gratuita. Sem compromisso. Cancele quando quiser.
              </p>
            </div>

            {/* Formulário */}
            <div className="rounded-2xl bg-surface p-6 text-foreground shadow-2xl sm:p-8 lg:p-10">
              <div className="mb-7">
                <h3 className="text-2xl font-bold tracking-tight text-primary">
                  Faça parte da nossa comunidade
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Preencha seus dados e receba nossos próximos conteúdos
                  gratuitamente.
                </p>
              </div>

              <NewsletterForm />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
