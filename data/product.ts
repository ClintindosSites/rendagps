import type { Product } from "@/types/product";

export const products: Product[] = [
  {
    slug: "planilha-de-controle-financeiro",

    name: "Planilha de Controle Financeiro",

    description:
      "Organize suas receitas, despesas, dívidas e metas financeiras em um único lugar.",

    type: "planilha",
    category: "financas-pessoais",
    platform: "propria",

    image: "/images/products/planilha-controle-financeiro.webp",

    imageAlt: "Planilha digital de controle financeiro pessoal",

    price: 29.9,

    affiliate: false,
    checkoutUrl: "",
    featured: true,
    active: false,

    benefits: [
      "Controle de receitas e despesas",
      "Planejamento financeiro mensal",
      "Acompanhamento de metas",
      "Organização de dívidas",
    ],

    seoTitle: "Planilha de Controle Financeiro Pessoal",

    seoDescription:
      "Organize suas finanças pessoais com uma planilha de controle de receitas, despesas e planejamento financeiro.",
  },

  {
    slug: "curso-de-excel",

    name: "Excel do Básico ao Avançado",

    description:
      "Desenvolva habilidades profissionais em Excel e aprenda a trabalhar com planilhas, fórmulas e relatórios.",

    type: "curso",
    category: "renda-extra",
    platform: "outra",

    image: "/images/products/curso-excel.webp",

    imageAlt: "Curso online de Microsoft Excel do básico ao avançado",

    affiliate: true,
    checkoutUrl: "",
    featured: true,
    active: false,

    benefits: [
      "Desenvolvimento profissional",
      "Criação de planilhas",
      "Fórmulas e funções",
      "Organização e análise de dados",
    ],

    seoTitle: "Curso de Excel do Básico ao Avançado",

    seoDescription:
      "Aprenda Excel e desenvolva habilidades para aumentar sua produtividade e suas oportunidades profissionais.",
  },

  {
    slug: "guia-de-organizacao-financeira",

    name: "Guia de Organização Financeira",

    description:
      "Aprenda a organizar suas contas, controlar seus gastos e desenvolver hábitos financeiros mais saudáveis.",

    type: "ebook",
    category: "financas-pessoais",
    platform: "propria",

    image: "/images/products/guia-organizacao-financeira.webp",

    imageAlt: "E-book digital sobre organização e planejamento financeiro",

    price: 19.9,

    affiliate: false,
    checkoutUrl: "",
    featured: true,
    active: false,

    benefits: [
      "Planejamento financeiro pessoal",
      "Controle de gastos",
      "Organização do orçamento",
      "Construção de hábitos financeiros",
    ],

    seoTitle: "Guia de Organização Financeira Pessoal",

    seoDescription:
      "Aprenda a organizar suas finanças pessoais e desenvolver hábitos para controlar melhor seu dinheiro.",
  },
];

// ==========================================
// VALIDAR DISPONIBILIDADE DO PRODUTO
// ==========================================

export function isProductAvailable(
  product: Product | undefined | null
): product is Product & { checkoutUrl: string } {
  if (!product?.active || !product.checkoutUrl) {
    return false;
  }

  try {
    const url = new URL(product.checkoutUrl);

    return url.protocol === "https:";
  } catch {
    return false;
  }
}

// ==========================================
// BUSCAR TODOS OS PRODUTOS DISPONÍVEIS
// ==========================================

export function getAllProducts() {
  return products.filter(isProductAvailable);
}

// ==========================================
// BUSCAR PRODUTO PELO SLUG
// ==========================================

export function getProductBySlug(slug: string) {
  return getAllProducts().find(product => product.slug === slug);
}

// ==========================================
// BUSCAR PRODUTOS EM DESTAQUE
// ==========================================

export function getFeaturedProducts(limit = 3) {
  return getAllProducts()
    .filter(product => product.featured)
    .slice(0, limit);
}

// ==========================================
// BUSCAR PRODUTOS POR CATEGORIA
// ==========================================

export function getProductsByCategory(category: string) {
  return getAllProducts().filter(product => product.category === category);
}

// ==========================================
// BUSCAR PRODUTOS RELACIONADOS
// ==========================================

export function getRelatedProducts(slugs: string[] = [], limit = 3) {
  return [...new Set(slugs)]
    .map(slug => getProductBySlug(slug))
    .filter(isProductAvailable)
    .slice(0, limit);
}

// ==========================================
// BUSCAR PRODUTOS PRÓPRIOS
// ==========================================

export function getOwnProducts() {
  return getAllProducts().filter(product => !product.affiliate);
}

// ==========================================
// BUSCAR PRODUTOS DE AFILIADOS
// ==========================================

export function getAffiliateProducts() {
  return getAllProducts().filter(product => product.affiliate);
}
