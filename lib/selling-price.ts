export interface SellingPriceInput {
  productCost: number;
  monthlyFixedCosts: number;
  monthlySales: number;
  variableCosts: number;
  taxRate: number;
  cardRate: number;
  commissionRate: number;
  profitMargin: number;
}

export interface SellingPriceResult extends SellingPriceInput {
  fixedCostPerUnit: number;
  totalCost: number;

  totalFeeRate: number;

  minimumPrice: number;
  sellingPrice: number;

  taxAmount: number;
  cardAmount: number;
  commissionAmount: number;
  totalFees: number;

  netProfit: number;
  actualMargin: number;

  markup: number;
  markupPercentage: number;

  monthlyRevenue: number;
  monthlyProfit: number;
  monthlyTotalCosts: number;
  monthlyFees: number;

  breakEvenUnits: number | null;
}

export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function roundPriceUp(value: number) {
  return Math.ceil(value * 100 - 1e-8) / 100;
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function formatPercentage(value: number) {
  return `${value.toLocaleString("pt-BR", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  })}%`;
}

// ==========================================
// VALIDAÇÃO
// ==========================================

function validateAmount(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
    throw new Error(`Informe um valor válido para ${label}.`);
  }
}

function validatePercentage(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0 || value >= 100) {
    throw new Error(`Informe uma porcentagem válida para ${label}.`);
  }
}

// ==========================================
// CÁLCULO DO PREÇO DE VENDA
// ==========================================

export function calculateSellingPrice(
  input: SellingPriceInput
): SellingPriceResult {
  const {
    productCost,
    monthlyFixedCosts,
    monthlySales,
    variableCosts,
    taxRate,
    cardRate,
    commissionRate,
    profitMargin,
  } = input;

  validateAmount(productCost, "custo do produto");

  validateAmount(monthlyFixedCosts, "custos fixos mensais");

  validateAmount(variableCosts, "custos variáveis");

  validatePercentage(taxRate, "impostos");
  validatePercentage(cardRate, "taxas de cartão");
  validatePercentage(commissionRate, "comissões");
  validatePercentage(profitMargin, "margem de lucro");

  if (
    !Number.isInteger(monthlySales) ||
    monthlySales <= 0 ||
    monthlySales > 1_000_000_000
  ) {
    throw new Error("Informe uma quantidade válida de vendas mensais.");
  }

  // ========================================
  // CUSTOS POR UNIDADE
  // ========================================

  const fixedCostPerUnit = monthlyFixedCosts / monthlySales;

  const totalCost = productCost + fixedCostPerUnit + variableCosts;

  if (totalCost <= 0) {
    throw new Error("O custo total deve ser maior que zero.");
  }

  // ========================================
  // TAXAS PERCENTUAIS
  // ========================================

  const totalFeeRate = taxRate + cardRate + commissionRate;

  const totalPercentage = totalFeeRate + profitMargin;

  if (totalPercentage >= 100) {
    throw new Error(
      "A soma das taxas e da margem de lucro deve ser inferior a 100%."
    );
  }

  // ========================================
  // PREÇO MÍNIMO SEM LUCRO
  // ========================================

  const minimumPrice = roundPriceUp(totalCost / (1 - totalFeeRate / 100));

  // ========================================
  // PREÇO DE VENDA SUGERIDO
  // ========================================

  const sellingPrice = roundPriceUp(totalCost / (1 - totalPercentage / 100));

  if (!Number.isFinite(sellingPrice) || sellingPrice > 1_000_000_000_000) {
    throw new Error(
      "O preço calculado é muito elevado. Revise os valores informados."
    );
  }

  // ========================================
  // TAXAS SOBRE O PREÇO DE VENDA
  // ========================================

  const taxAmount = (sellingPrice * taxRate) / 100;

  const cardAmount = (sellingPrice * cardRate) / 100;

  const commissionAmount = (sellingPrice * commissionRate) / 100;

  const totalFees = taxAmount + cardAmount + commissionAmount;

  // ========================================
  // LUCRO E MARGEM
  // ========================================

  const netProfit = sellingPrice - totalCost - totalFees;

  const actualMargin = (netProfit / sellingPrice) * 100;

  // ========================================
  // MARKUP
  // ========================================

  const markup = sellingPrice / totalCost;

  const markupPercentage = (markup - 1) * 100;

  // ========================================
  // PROJEÇÃO MENSAL
  // ========================================

  const monthlyRevenue = sellingPrice * monthlySales;

  const monthlyTotalCosts =
    (productCost + variableCosts) * monthlySales + monthlyFixedCosts;

  const monthlyFees = totalFees * monthlySales;

  const monthlyProfit = monthlyRevenue - monthlyTotalCosts - monthlyFees;

  // ========================================
  // PONTO DE EQUILÍBRIO
  // ========================================

  const contributionMargin =
    sellingPrice - productCost - variableCosts - totalFees;

  const breakEvenUnits =
    monthlyFixedCosts === 0
      ? 0
      : contributionMargin > 0
        ? Math.ceil(monthlyFixedCosts / contributionMargin)
        : null;

  return {
    ...input,

    fixedCostPerUnit,
    totalCost,

    totalFeeRate,

    minimumPrice,
    sellingPrice,

    taxAmount,
    cardAmount,
    commissionAmount,
    totalFees,

    netProfit,
    actualMargin,

    markup,
    markupPercentage,

    monthlyRevenue,
    monthlyProfit,
    monthlyTotalCosts,
    monthlyFees,

    breakEvenUnits,
  };
}
