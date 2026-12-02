import { payroll } from "@/data/payroll";

// ==========================================
// TIPAGENS
// ==========================================

export interface INSSBracketResult {
  base: number;
  rate: number;
  contribution: number;
}

export interface INSSResult {
  total: number;
  base: number;
  brackets: INSSBracketResult[];
}

export interface IRRFResult {
  taxableIncome: number;
  base: number;
  legalDeduction: number;
  simplifiedDeduction: number;
  appliedDeduction: number;
  deductionMethod: "legal" | "simplified";
  rate: number;
  taxBeforeReduction: number;
  reduction: number;
  total: number;
}

export interface NetSalaryInput {
  grossSalary: number;
  dependents: number;
  useTransport: boolean;
  transportCost: number;
  alimony: number;
  otherDiscounts: number;
}

export interface NetSalaryResult {
  grossSalary: number;
  netSalary: number;
  totalDiscounts: number;
  inss: INSSResult;
  irrf: IRRFResult;
  transport: number;
  alimony: number;
  otherDiscounts: number;
  fgts: number;
}

// ==========================================
// FORMATAÇÃO E VALIDAÇÃO
// ==========================================

export function roundMoney(value: number): number {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatCurrency(value: number): string {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

function validateAmount(value: number, label: string) {
  if (!Number.isFinite(value) || value < 0 || value > 1_000_000_000) {
    throw new Error(`Informe um valor válido para ${label}.`);
  }
}

function validateDependents(dependents: number) {
  if (!Number.isInteger(dependents) || dependents < 0 || dependents > 100) {
    throw new Error("Informe uma quantidade válida de dependentes.");
  }
}

// ==========================================
// CÁLCULO PROGRESSIVO DO INSS
// ==========================================

export function calculateINSS(grossSalary: number): INSSResult {
  validateAmount(grossSalary, "salário bruto");

  const base = Math.min(grossSalary, payroll.inssCeiling);

  let previousLimit = 0;
  let total = 0;

  const brackets: INSSBracketResult[] = [];

  for (const bracket of payroll.inssBrackets) {
    const taxableAmount = Math.max(
      0,
      Math.min(base, bracket.limit) - previousLimit
    );

    const contribution = taxableAmount * bracket.rate;

    total += contribution;

    if (taxableAmount > 0) {
      brackets.push({
        base: taxableAmount,
        rate: bracket.rate,
        contribution,
      });
    }

    previousLimit = bracket.limit;
  }

  return {
    total: roundMoney(total),
    base,
    brackets,
  };
}

// ==========================================
// CÁLCULO DO IRRF
// ==========================================

export function calculateIRRF(
  taxableIncome: number,
  inss: number,
  dependents = 0,
  alimony = 0,
  allowSimplified = true
): IRRFResult {
  validateAmount(taxableIncome, "renda tributável");
  validateAmount(inss, "INSS");
  validateAmount(alimony, "pensão alimentícia");
  validateDependents(dependents);

  const legalDeduction = roundMoney(
    inss + dependents * payroll.dependentDeduction + alimony
  );

  const simplifiedDeduction = allowSimplified ? payroll.simplifiedDeduction : 0;

  const useSimplified = allowSimplified && simplifiedDeduction > legalDeduction;

  const appliedDeduction = useSimplified ? simplifiedDeduction : legalDeduction;

  const deductionMethod = useSimplified ? "simplified" : "legal";

  const base = roundMoney(Math.max(0, taxableIncome - appliedDeduction));

  const bracket = payroll.irrfBrackets.find(item => base <= item.limit)!;

  const taxBeforeReduction = roundMoney(
    Math.max(0, base * bracket.rate - bracket.deduction)
  );

  // Redução do IRRF instituída para 2026.
  const rules = payroll.irrfReduction;

  let reduction = 0;

  if (taxableIncome <= rules.fullExemptionLimit) {
    reduction = rules.maximumReduction;
  } else if (taxableIncome <= rules.partialReductionLimit) {
    reduction = Math.max(
      0,
      rules.fixedReduction - rules.coefficient * taxableIncome
    );
  }

  // O benefício não pode superar o imposto.
  reduction = roundMoney(Math.min(reduction, taxBeforeReduction));

  const total = roundMoney(Math.max(0, taxBeforeReduction - reduction));

  return {
    taxableIncome,
    base,
    legalDeduction,
    simplifiedDeduction,
    appliedDeduction,
    deductionMethod,
    rate: bracket.rate,
    taxBeforeReduction,
    reduction,
    total,
  };
}

// ==========================================
// CÁLCULO DO FGTS
// ==========================================

export function calculateFGTS(grossSalary: number): number {
  validateAmount(grossSalary, "salário bruto");

  return roundMoney(grossSalary * payroll.fgtsRate);
}

// ==========================================
// CÁLCULO DO VALE-TRANSPORTE
// ==========================================

export function calculateTransport(
  basicSalary: number,
  monthlyCost: number
): number {
  validateAmount(basicSalary, "salário básico");
  validateAmount(monthlyCost, "vale-transporte");

  return roundMoney(Math.min(basicSalary * payroll.transportRate, monthlyCost));
}

// ==========================================
// CÁLCULO DO SALÁRIO LÍQUIDO
// ==========================================

export function calculateNetSalary(input: NetSalaryInput): NetSalaryResult {
  const {
    grossSalary,
    dependents,
    useTransport,
    transportCost,
    alimony,
    otherDiscounts,
  } = input;

  validateAmount(grossSalary, "salário bruto");
  validateAmount(alimony, "pensão alimentícia");
  validateAmount(otherDiscounts, "outros descontos");
  validateDependents(dependents);

  if (grossSalary <= 0) {
    throw new Error("O salário bruto deve ser maior que zero.");
  }

  const inss = calculateINSS(grossSalary);

  const irrf = calculateIRRF(grossSalary, inss.total, dependents, alimony);

  const transport = useTransport
    ? calculateTransport(grossSalary, transportCost)
    : 0;

  const fgts = calculateFGTS(grossSalary);

  const totalDiscounts = roundMoney(
    inss.total + irrf.total + transport + alimony + otherDiscounts
  );

  const netSalary = roundMoney(grossSalary - totalDiscounts);

  return {
    grossSalary,
    netSalary,
    totalDiscounts,
    inss,
    irrf,
    transport,
    alimony,
    otherDiscounts,
    fgts,
  };
}
