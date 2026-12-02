import {
  calculateINSS,
  calculateIRRF,
  calculateFGTS,
  roundMoney,
} from "@/lib/payroll";

import type { INSSResult, IRRFResult } from "@/lib/payroll";

// ==========================================
// TIPAGENS
// ==========================================

export interface ThirteenthSalaryInput {
  grossSalary: number;
  monthsWorked: number;
  dependents: number;
  alimony: number;
  advancePaid?: number;
}

export interface ThirteenthSalaryResult {
  grossSalary: number;
  monthsWorked: number;

  grossThirteenth: number;
  netThirteenth: number;

  firstInstallment: number;
  secondInstallmentGross: number;
  secondInstallmentNet: number;

  inss: INSSResult;
  irrf: IRRFResult;

  alimony: number;
  totalDiscounts: number;

  fgts: number;
  customAdvance: boolean;
}

// ==========================================
// VALIDAÇÃO
// ==========================================

function validateAmount(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
    throw new Error(`Informe um valor válido para ${label}.`);
  }
}

// ==========================================
// CÁLCULO DO DÉCIMO TERCEIRO
// ==========================================

export function calculateThirteenthSalary(
  input: ThirteenthSalaryInput
): ThirteenthSalaryResult {
  const { grossSalary, monthsWorked, dependents, alimony, advancePaid } = input;

  validateAmount(grossSalary, "salário bruto");

  validateAmount(alimony, "pensão alimentícia");

  if (grossSalary <= 0) {
    throw new Error("O salário bruto deve ser maior que zero.");
  }

  if (
    !Number.isInteger(monthsWorked) ||
    monthsWorked < 1 ||
    monthsWorked > 12
  ) {
    throw new Error("Informe entre 1 e 12 meses trabalhados.");
  }

  if (!Number.isInteger(dependents) || dependents < 0 || dependents > 100) {
    throw new Error("Informe uma quantidade válida de dependentes.");
  }

  if (advancePaid !== undefined) {
    validateAmount(advancePaid, "adiantamento recebido");
  }

  // ========================================
  // DÉCIMO TERCEIRO BRUTO
  // ========================================

  const grossThirteenth = roundMoney((grossSalary / 12) * monthsWorked);

  if (grossThirteenth <= 0) {
    throw new Error("O décimo terceiro calculado deve ser maior que zero.");
  }

  if (alimony > grossThirteenth) {
    throw new Error("A pensão não pode superar o décimo terceiro bruto.");
  }

  // ========================================
  // INSS E IRRF
  // ========================================

  // O INSS do décimo terceiro é calculado
  // separadamente do salário mensal.

  const inss = calculateINSS(grossThirteenth);

  // O IRRF também é calculado separadamente.
  // A redução de 2026 é aplicada pela
  // biblioteca payroll.

  const irrf = calculateIRRF(
    grossThirteenth,
    inss.total,
    dependents,
    alimony,
    true
  );

  // ========================================
  // DESCONTOS
  // ========================================

  const totalDiscounts = roundMoney(inss.total + irrf.total + alimony);

  const netThirteenth = roundMoney(grossThirteenth - totalDiscounts);

  // ========================================
  // PRIMEIRA PARCELA
  // ========================================

  // Quando não há adiantamento informado,
  // estimamos 50% do décimo terceiro bruto.

  const firstInstallment =
    advancePaid !== undefined
      ? roundMoney(advancePaid)
      : roundMoney(grossThirteenth / 2);

  // ========================================
  // SEGUNDA PARCELA
  // ========================================

  const secondInstallmentGross = roundMoney(grossThirteenth - firstInstallment);

  const secondInstallmentNet = roundMoney(
    secondInstallmentGross - totalDiscounts
  );

  // ========================================
  // FGTS
  // ========================================

  const fgts = calculateFGTS(grossThirteenth);

  return {
    grossSalary,
    monthsWorked,

    grossThirteenth,
    netThirteenth,

    firstInstallment,
    secondInstallmentGross,
    secondInstallmentNet,

    inss,
    irrf,

    alimony,
    totalDiscounts,

    fgts,

    customAdvance: advancePaid !== undefined,
  };
}
