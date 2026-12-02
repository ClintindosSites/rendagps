export interface Category {
  slug: string;
  name: string;
  description: string;
  icon: string;
  color: string;
  background: string;

  seoTitle: string;
  seoDescription: string;
  heading: string;
  intro: string;
  about: string[];
}

export const categories: Category[] = [
  {
    slug: "financas-pessoais",

    name: "Finanças pessoais",

    description:
      "Organize seu dinheiro, economize e desenvolva hábitos financeiros mais saudáveis.",

    icon: "Wallet",
    color: "text-emerald-600",
    background: "bg-emerald-100",

    seoTitle: "Finanças Pessoais: Organização, Economia e Planejamento",

    seoDescription:
      "Aprenda a organizar suas finanças pessoais, economizar dinheiro, controlar gastos e construir um planejamento financeiro eficiente.",

    heading: "Finanças pessoais",

    intro:
      "Aprenda a organizar seu dinheiro, controlar seus gastos e construir uma vida financeira mais equilibrada com guias, dicas e ferramentas gratuitas.",

    about: [
      "Organizar as finanças pessoais é um passo importante para conquistar mais segurança financeira e tomar decisões conscientes sobre o dinheiro.",

      "Nesta categoria, você encontrará conteúdos sobre orçamento familiar, controle de despesas, planejamento financeiro, economia doméstica e construção de uma reserva de emergência.",

      "Nosso objetivo é ajudar você a compreender suas finanças e desenvolver hábitos sustentáveis, independentemente da sua renda atual.",
    ],
  },

  {
    slug: "renda-extra",

    name: "Renda extra",

    description:
      "Descubra oportunidades para complementar sua renda e desenvolver novas habilidades.",

    icon: "Banknote",
    color: "text-blue-600",
    background: "bg-blue-100",

    seoTitle: "Renda Extra: Ideias para Ganhar Dinheiro e Aumentar sua Renda",

    seoDescription:
      "Conheça formas de conseguir renda extra, trabalhar pela internet, prestar serviços e desenvolver novas fontes de receita.",

    heading: "Renda extra",

    intro:
      "Descubra oportunidades para complementar sua renda, aproveitar suas habilidades e desenvolver novas fontes de receita.",

    about: [
      "Construir fontes complementares de renda pode ajudar a melhorar o orçamento, alcançar objetivos financeiros e reduzir a dependência de uma única atividade profissional.",

      "Aqui você encontrará ideias de trabalhos freelancers, serviços, negócios digitais, vendas pela internet e desenvolvimento profissional.",

      "As oportunidades apresentadas devem ser avaliadas considerando seus conhecimentos, disponibilidade, custos e riscos envolvidos.",
    ],
  },

  {
    slug: "investimentos",

    name: "Investimentos",

    description:
      "Entenda como funcionam os investimentos e aprenda sobre planejamento de longo prazo.",

    icon: "TrendingUp",
    color: "text-violet-600",
    background: "bg-violet-100",

    seoTitle: "Investimentos: Educação Financeira para Iniciantes",

    seoDescription:
      "Aprenda conceitos de investimentos, renda fixa, renda variável, juros compostos, diversificação e planejamento financeiro.",

    heading: "Investimentos",

    intro:
      "Entenda os principais conceitos do mercado financeiro e aprenda a avaliar diferentes alternativas de investimento.",

    about: [
      "Investir envolve direcionar recursos para ativos e aplicações financeiras considerando objetivos, prazos, liquidez e riscos.",

      "Nesta categoria, abordamos conceitos de renda fixa, renda variável, juros compostos, diversificação e planejamento de longo prazo.",

      "Os conteúdos possuem finalidade educativa e não representam recomendações individualizadas de investimento.",
    ],
  },

  {
    slug: "empreendedorismo",

    name: "Empreendedorismo",

    description:
      "Aprenda a transformar ideias em negócios e desenvolver estratégias de crescimento.",

    icon: "Rocket",
    color: "text-orange-600",
    background: "bg-orange-100",

    seoTitle: "Empreendedorismo: Como Criar e Desenvolver um Negócio",

    seoDescription:
      "Aprenda sobre empreendedorismo, ideias de negócios, vendas, marketing, precificação e planejamento empresarial.",

    heading: "Empreendedorismo",

    intro:
      "Encontre conhecimentos e ferramentas para transformar ideias em negócios, conquistar clientes e melhorar sua gestão empresarial.",

    about: [
      "Empreender exige planejamento, conhecimento do mercado, organização financeira e capacidade de adaptação.",

      "Nesta categoria, você encontrará conteúdos sobre modelos de negócios, vendas, marketing, precificação, produtividade e gestão empresarial.",

      "Nosso objetivo é apresentar conhecimentos práticos que ajudem empreendedores a tomar decisões mais conscientes durante o desenvolvimento de seus negócios.",
    ],
  },

  {
    slug: "dividas-e-credito",

    name: "Dívidas e crédito",

    description:
      "Entenda o crédito, organize suas dívidas e melhore seu planejamento financeiro.",

    icon: "CreditCard",
    color: "text-rose-600",
    background: "bg-rose-100",

    seoTitle: "Dívidas e Crédito: Organização Financeira e Renegociação",

    seoDescription:
      "Aprenda a organizar dívidas, entender juros, avaliar opções de crédito e planejar a recuperação da sua saúde financeira.",

    heading: "Dívidas e crédito",

    intro:
      "Aprenda a compreender suas dívidas, avaliar alternativas de crédito e desenvolver estratégias para recuperar o equilíbrio financeiro.",

    about: [
      "Compreender os custos do crédito e organizar as obrigações financeiras é fundamental para evitar o crescimento descontrolado das dívidas.",

      "Nesta categoria, abordamos empréstimos, cartões de crédito, juros, renegociação de dívidas e planejamento para recuperação financeira.",

      "Os conteúdos ajudam você a avaliar alternativas e compreender os impactos de cada decisão sobre seu orçamento.",
    ],
  },

  {
    slug: "mei-e-negocios",

    name: "MEI e negócios",

    description:
      "Conheça as responsabilidades do MEI e aprenda a administrar seu pequeno negócio.",

    icon: "BriefcaseBusiness",
    color: "text-cyan-600",
    background: "bg-cyan-100",

    seoTitle: "MEI e Pequenos Negócios: Gestão, Finanças e Formalização",

    seoDescription:
      "Aprenda sobre MEI, formalização, obrigações, controle financeiro, precificação e gestão de pequenos negócios.",

    heading: "MEI e negócios",

    intro:
      "Encontre informações e ferramentas para formalizar, organizar e administrar seu pequeno negócio com mais conhecimento.",

    about: [
      "A formalização e a organização financeira são importantes para o desenvolvimento sustentável de pequenos negócios.",

      "Nesta categoria, você encontrará conteúdos sobre microempreendedor individual, obrigações empresariais, controle de caixa, precificação e gestão.",

      "As regras tributárias e legais podem sofrer alterações. Por isso, informações específicas devem ser confirmadas nos canais oficiais e, quando necessário, com profissionais qualificados.",
    ],
  },
];

// ==========================================
// BUSCAR TODAS AS CATEGORIAS
// ==========================================

export function getAllCategories() {
  return categories;
}

// ==========================================
// BUSCAR CATEGORIA PELO SLUG
// ==========================================

export function getCategoryBySlug(slug: string) {
  return categories.find(category => category.slug === slug);
}

// ==========================================
// BUSCAR SLUGS DAS CATEGORIAS
// ==========================================

export function getAllCategorySlugs() {
  return categories.map(category => category.slug);
}
