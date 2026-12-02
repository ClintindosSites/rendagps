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

export interface VacationInput {
  grossSalary: number;
  vacationDays: number;
  soldDays: number;
  dependents: number;
  alimony: number;
  otherDiscounts: number;
}

export interface VacationResult {
  grossSalary: number;
  vacationDays: number;
  soldDays: number;
  remainingDays: number;

  dailySalary: number;

  vacationPay: number;
  vacationThird: number;

  cashAllowance: number;
  cashAllowanceThird: number;

  constitutionalThird: number;

  grossVacation: number;
  netVacation: number;

  taxableIncome: number;

  inss: INSSResult;
  irrf: IRRFResult;

  alimony: number;
  otherDiscounts: number;
  totalDiscounts: number;

  fgts: number;
}

// ==========================================
// VALIDAÇÕES
// ==========================================

function validateAmount(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
    throw new Error(`Informe um valor válido para ${label}.`);
  }
}

// ==========================================
// CÁLCULO DAS FÉRIAS
// ==========================================

export function calculateVacation(input: VacationInput): VacationResult {
  const {
    grossSalary,
    vacationDays,
    soldDays,
    dependents,
    alimony,
    otherDiscounts,
  } = input;

  validateAmount(grossSalary, "salário bruto");
  validateAmount(alimony, "pensão alimentícia");
  validateAmount(otherDiscounts, "outros descontos");

  if (grossSalary <= 0) {
    throw new Error("O salário bruto deve ser maior que zero.");
  }

  if (
    !Number.isInteger(vacationDays) ||
    vacationDays < 5 ||
    vacationDays > 30
  ) {
    throw new Error("Informe entre 5 e 30 dias de férias.");
  }

  if (soldDays !== 0 && soldDays !== 10) {
    throw new Error("Nesta simulação, selecione 0 ou 10 dias de abono.");
  }

  if (vacationDays + soldDays > 30) {
    throw new Error(
      "A soma dos dias gozados e vendidos não pode ultrapassar 30 dias."
    );
  }

  if (!Number.isInteger(dependents) || dependents < 0 || dependents > 100) {
    throw new Error("Informe uma quantidade válida de dependentes.");
  }

  // ========================================
  // SALÁRIO DIÁRIO
  // ========================================

  const dailySalary = grossSalary / 30;

  // ========================================
  // FÉRIAS GOZADAS
  // ========================================

  const vacationPay = roundMoney(dailySalary * vacationDays);

  const vacationThird = roundMoney(vacationPay / 3);

  // ========================================
  // ABONO PECUNIÁRIO
  // ========================================

  const cashAllowance = roundMoney(dailySalary * soldDays);

  const cashAllowanceThird = roundMoney(cashAllowance / 3);

  // ========================================
  // ADICIONAL CONSTITUCIONAL
  // ========================================

  const constitutionalThird = roundMoney(vacationThird + cashAllowanceThird);

  // ========================================
  // TOTAL BRUTO
  // ========================================

  const grossVacation = roundMoney(
    vacationPay + cashAllowance + constitutionalThird
  );

  if (grossVacation <= 0) {
    throw new Error("O valor calculado deve ser maior que zero.");
  }

  // ========================================
  // BASE TRIBUTÁVEL
  // ========================================

  // O abono pecuniário legal não integra a
  // base de INSS e IRRF.
  //
  // O terço constitucional integral integra
  // a base conforme entendimento da RFB.

  const taxableIncome = roundMoney(vacationPay + constitutionalThird);

  // ========================================
  // INSS ESTIMADO
  // ========================================

  // Estimativa isolada das férias.
  // A apuração definitiva é por competência.

  const inss = calculateINSS(taxableIncome);

  // ========================================
  // IRRF
  // ========================================

  const irrf = calculateIRRF(
    taxableIncome,
    inss.total,
    dependents,
    alimony,
    true
  );

  // ========================================
  // DESCONTOS
  // ========================================

  const totalDiscounts = roundMoney(
    inss.total + irrf.total + alimony + otherDiscounts
  );

  // ========================================
  // TOTAL LÍQUIDO
  // ========================================

  const netVacation = roundMoney(grossVacation - totalDiscounts);

  // ========================================
  // FGTS ESTIMADO
  // ========================================

  const fgts = calculateFGTS(vacationPay + vacationThird);

  const remainingDays = 30 - vacationDays - soldDays;

  return {
    grossSalary,
    vacationDays,
    soldDays,
    remainingDays,

    dailySalary,

    vacationPay,
    vacationThird,

    cashAllowance,
    cashAllowanceThird,

    constitutionalThird,

    grossVacation,
    netVacation,

    taxableIncome,

    inss,
    irrf,

    alimony,
    otherDiscounts,
    totalDiscounts,

    fgts,
  };
}
