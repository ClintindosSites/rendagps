export interface EmergencyFundInput {
  monthlyExpenses: number;
  protectionMonths: number;
  currentReserve: number;
  monthlyContribution: number;
}

export interface EmergencyFundProjection {
  month: number;
  balance: number;
  target: number;
  remaining: number;
}

export interface EmergencyFundScenario {
  months: number;
  monthlyContribution: number;
}

export interface EmergencyFundResult extends EmergencyFundInput {
  targetReserve: number;
  remainingAmount: number;
  surplusAmount: number;

  progressPercentage: number;
  currentProtectionMonths: number;

  monthsToGoal: number | null;
  goalReached: boolean;

  projection: EmergencyFundProjection[];
  projectionLimit: number;
  projectionTruncated: boolean;

  scenarios: EmergencyFundScenario[];
}

export function formatCurrency(value: number) {
  return new Intl.NumberFormat("pt-BR", {
    style: "currency",
    currency: "BRL",
  }).format(value);
}

export function roundMoney(value: number) {
  return Math.round((value + Number.EPSILON) * 100) / 100;
}

export function formatMonths(months: number) {
  if (months === 0) return "0 meses";

  const years = Math.floor(months / 12);
  const remainingMonths = months % 12;

  const parts: string[] = [];

  if (years > 0) {
    parts.push(`${years} ${years === 1 ? "ano" : "anos"}`);
  }

  if (remainingMonths > 0) {
    parts.push(`${remainingMonths} ${remainingMonths === 1 ? "mês" : "meses"}`);
  }

  return parts.join(" e ");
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
// CÁLCULO DA RESERVA
// ==========================================

export function calculateEmergencyFund(
  input: EmergencyFundInput
): EmergencyFundResult {
  const {
    monthlyExpenses,
    protectionMonths,
    currentReserve,
    monthlyContribution,
  } = input;

  validateAmount(monthlyExpenses, "despesas mensais");

  validateAmount(currentReserve, "reserva atual");

  validateAmount(monthlyContribution, "aporte mensal");

  if (
    !Number.isInteger(protectionMonths) ||
    protectionMonths < 1 ||
    protectionMonths > 36
  ) {
    throw new Error("Selecione entre 1 e 36 meses de proteção.");
  }

  // Trabalhar com centavos inteiros evita
  // imprecisões no cálculo dos prazos.

  const expensesCents = Math.round(monthlyExpenses * 100);

  const reserveCents = Math.round(currentReserve * 100);

  const contributionCents = Math.round(monthlyContribution * 100);

  if (expensesCents <= 0) {
    throw new Error("As despesas mensais devem ser maiores que zero.");
  }

  // ========================================
  // META FINANCEIRA
  // ========================================

  const targetCents = expensesCents * protectionMonths;

  const remainingCents = Math.max(0, targetCents - reserveCents);

  const surplusCents = Math.max(0, reserveCents - targetCents);

  const targetReserve = targetCents / 100;
  const remainingAmount = remainingCents / 100;
  const surplusAmount = surplusCents / 100;

  // ========================================
  // PROGRESSO
  // ========================================

  const progressPercentage = Math.min(100, (reserveCents / targetCents) * 100);

  const currentProtectionMonths = reserveCents / expensesCents;

  const goalReached = remainingCents === 0;

  // ========================================
  // PRAZO ESTIMADO
  // ========================================

  const monthsToGoal = goalReached
    ? 0
    : contributionCents > 0
      ? Math.ceil(remainingCents / contributionCents)
      : null;

  // ========================================
  // PROJEÇÃO MENSAL
  // ========================================

  // Limita o gráfico a 600 meses para evitar
  // gerar milhares de registros em memória.

  const projectionLimit = Math.min(monthsToGoal ?? 12, 600);

  const projectionTruncated = monthsToGoal !== null && monthsToGoal > 600;

  const projection: EmergencyFundProjection[] = Array.from(
    { length: projectionLimit + 1 },
    (_, month) => {
      const balanceCents = reserveCents + contributionCents * month;

      return {
        month,

        balance: balanceCents / 100,

        target: targetReserve,

        remaining: Math.max(0, targetCents - balanceCents) / 100,
      };
    }
  );

  // ========================================
  // CENÁRIOS ALTERNATIVOS
  // ========================================

  const scenarios: EmergencyFundScenario[] = [3, 6, 12, 18, 24, 36].map(
    months => ({
      months,

      monthlyContribution: Math.ceil(remainingCents / months) / 100,
    })
  );

  return {
    monthlyExpenses: expensesCents / 100,
    protectionMonths,
    currentReserve: reserveCents / 100,
    monthlyContribution: contributionCents / 100,

    targetReserve,
    remainingAmount,
    surplusAmount,

    progressPercentage,
    currentProtectionMonths,

    monthsToGoal,
    goalReached,

    projection,
    projectionLimit,
    projectionTruncated,

    scenarios,
  };
}
