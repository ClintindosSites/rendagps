export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  background: string;
}

export const categories: Category[] = [
  {
    slug: "financas-pessoais",
    name: "Finanças Pessoais",
    description:
      "Organize suas contas, economize dinheiro e tenha mais controle sobre sua vida financeira.",
    icon: "wallet",
    color: "text-green-700",
    background: "bg-green-100",
  },
  {
    slug: "renda-extra",
    name: "Renda Extra",
    description:
      "Descubra oportunidades e estratégias para aumentar sua renda dentro e fora da internet.",
    icon: "banknote",
    color: "text-blue-700",
    background: "bg-blue-100",
  },
  {
    slug: "investimentos",
    name: "Investimentos",
    description:
      "Aprenda sobre investimentos, seus riscos e como construir seu patrimônio financeiro.",
    icon: "trending-up",
    color: "text-purple-700",
    background: "bg-purple-100",
  },
  {
    slug: "empreendedorismo",
    name: "Empreendedorismo",
    description:
      "Transforme suas ideias em negócios e descubra novas oportunidades de crescimento.",
    icon: "briefcase-business",
    color: "text-orange-700",
    background: "bg-orange-100",
  },
  {
    slug: "dividas-e-credito",
    name: "Dívidas e Crédito",
    description:
      "Aprenda a negociar dívidas, recuperar sua saúde financeira e utilizar o crédito com responsabilidade.",
    icon: "credit-card",
    color: "text-rose-700",
    background: "bg-rose-100",
  },
  {
    slug: "mei-e-negocios",
    name: "MEI e Negócios",
    description:
      "Entenda como formalizar, administrar e desenvolver seu próprio negócio.",
    icon: "building-2",
    color: "text-teal-700",
    background: "bg-teal-100",
  },
];

export function getCategoryBySlug(slug: string) {
  return categories.find(category => category.slug === slug);
}
