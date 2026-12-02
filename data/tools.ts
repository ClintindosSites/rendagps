import type { FinancialTool } from "@/types/tool";

export const tools: FinancialTool[] = [
  {
    slug: "calculadora-de-juros-compostos",
    name: "Calculadora de Juros Compostos",
    description:
      "Simule a evolução do seu dinheiro considerando aportes mensais, taxas de juros e períodos de investimento.",
    seoTitle: "Calculadora de Juros Compostos Online Grátis",
    seoDescription:
      "Calcule juros compostos gratuitamente e simule a evolução dos seus investimentos com aportes mensais.",
    category: "investimentos",
    icon: "trending-up",
    featured: true,
    adsense: true,
  },
  {
    slug: "calculadora-de-salario-liquido",
    name: "Calculadora de Salário Líquido",
    description:
      "Descubra quanto você poderá receber após os descontos de INSS, IRRF e outras deduções.",
    seoTitle: "Calculadora de Salário Líquido Online",
    seoDescription:
      "Simule seu salário líquido considerando os descontos de INSS, imposto de renda e outras deduções.",
    category: "financas-pessoais",
    icon: "wallet",
    featured: true,
    adsense: true,
  },
  {
    slug: "calculadora-de-decimo-terceiro",
    name: "Calculadora de Décimo Terceiro",
    description:
      "Calcule o valor estimado do seu décimo terceiro salário de acordo com os meses trabalhados.",
    seoTitle: "Calculadora de Décimo Terceiro Salário",
    seoDescription:
      "Calcule o valor estimado do seu 13º salário considerando sua remuneração e os meses trabalhados.",
    category: "financas-pessoais",
    icon: "calendar-days",
    featured: true,
    adsense: true,
  },
  {
    slug: "calculadora-de-ferias",
    name: "Calculadora de Férias",
    description:
      "Simule quanto poderá receber nas férias, considerando salário, adicional constitucional e descontos.",
    seoTitle: "Calculadora de Férias CLT Online",
    seoDescription:
      "Simule o valor das suas férias CLT, incluindo o adicional de um terço e os descontos aplicáveis.",
    category: "financas-pessoais",
    icon: "palmtree",
    featured: true,
    adsense: true,
  },
  {
    slug: "calculadora-de-preco-de-venda",
    name: "Calculadora de Preço de Venda",
    description:
      "Calcule o preço dos seus produtos considerando custos, despesas e margem de lucro desejada.",
    seoTitle: "Calculadora de Preço de Venda e Margem de Lucro",
    seoDescription:
      "Descubra como calcular o preço de venda de um produto considerando custos, despesas e margem de lucro.",
    category: "empreendedorismo",
    icon: "calculator",
    featured: true,
    adsense: true,
  },
  {
    slug: "calculadora-de-reserva-de-emergencia",
    name: "Calculadora de Reserva de Emergência",
    description:
      "Descubra quanto dinheiro precisa guardar para manter suas despesas em situações de emergência.",
    seoTitle: "Calculadora de Reserva de Emergência Online",
    seoDescription:
      "Calcule o valor da sua reserva de emergência de acordo com suas despesas mensais e objetivos financeiros.",
    category: "financas-pessoais",
    icon: "shield-check",
    featured: true,
    adsense: true,
  },
];

export function getToolBySlug(slug: string) {
  return tools.find(tool => tool.slug === slug);
}

export function getFeaturedTools(limit = 6) {
  return tools.filter(tool => tool.featured).slice(0, limit);
}

export function getToolsByCategory(category: string) {
  return tools.filter(tool => tool.category === category);
}
