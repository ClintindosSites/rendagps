"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  Wallet,
  TrendingUp,
  PiggyBank,
  Download,
  Table2,
  ChevronDown,
  Info,
} from "lucide-react";

import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
  ResponsiveContainer,
} from "recharts";

// ==========================================
// TIPAGENS
// ==========================================

type RateUnit = "monthly" | "annual";

type PeriodUnit = "months" | "years";

interface CalculatorInputs {
  initialValue: string;
  monthlyContribution: string;
  interestRate: string;
  rateUnit: RateUnit;
  period: string;
  periodUnit: PeriodUnit;
}

interface MonthlyEvolution {
  month: number;
  contribution: number;
  monthlyInterest: number;
  totalInterest: number;
  totalInvested: number;
  balance: number;
}

interface CalculationResult {
  totalAmount: number;
  totalInvested: number;
  totalInterest: number;
  monthlyRate: number;
  months: number;
  evolution: MonthlyEvolution[];
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const defaultInputs: CalculatorInputs = {
  initialValue: "1000",
  monthlyContribution: "200",
  interestRate: "1",
  rateUnit: "monthly",
  period: "24",
  periodUnit: "months",
};

const inputClassName =
  "min-h-12 w-full min-w-0 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20";

const currencyFormatter = new Intl.NumberFormat("pt-BR", {
  style: "currency",
  currency: "BRL",
});

const compactFormatter = new Intl.NumberFormat("pt-BR", {
  notation: "compact",
  maximumFractionDigits: 1,
});

// ==========================================
// FORMATAÇÃO
// ==========================================

function formatCurrency(value: number): string {
  return currencyFormatter.format(value);
}

function formatPercentage(value: number): string {
  return (
    value.toLocaleString("pt-BR", {
      minimumFractionDigits: 2,
      maximumFractionDigits: 4,
    }) + "%"
  );
}

// ==========================================
// VALIDAÇÃO E CÁLCULO
// ==========================================

function calculateCompoundInterest(
  inputs: CalculatorInputs
): CalculationResult {
  const requiredValues = [
    inputs.initialValue,
    inputs.monthlyContribution,
    inputs.interestRate,
    inputs.period,
  ];

  if (
    requiredValues.some(
      value => value.trim() === "" || !Number.isFinite(Number(value))
    )
  ) {
    throw new Error("Preencha todos os campos com valores válidos.");
  }

  const initialValue = Number(inputs.initialValue);

  const monthlyContribution = Number(inputs.monthlyContribution);

  const interestRate = Number(inputs.interestRate);

  const period = Number(inputs.period);

  if (
    initialValue < 0 ||
    monthlyContribution < 0 ||
    initialValue > 1_000_000_000 ||
    monthlyContribution > 1_000_000_000
  ) {
    throw new Error(
      "Os valores financeiros devem estar entre zero e R$ 1 bilhão."
    );
  }

  if (initialValue === 0 && monthlyContribution === 0) {
    throw new Error(
      "Informe um investimento inicial ou um aporte mensal maior que zero."
    );
  }

  if (interestRate < 0 || interestRate > 100) {
    throw new Error("Informe uma taxa de juros entre 0% e 100%.");
  }

  if (!Number.isInteger(period) || period <= 0) {
    throw new Error("Informe um período inteiro maior que zero.");
  }

  // Converter anos para meses.
  const months = inputs.periodUnit === "years" ? period * 12 : period;

  if (months > 600) {
    throw new Error("O período máximo permitido é de 600 meses ou 50 anos.");
  }

  // Converter a taxa para formato decimal.
  const decimalRate = interestRate / 100;

  // Converter taxa anual efetiva em mensal.
  const monthlyRate =
    inputs.rateUnit === "annual"
      ? Math.expm1(Math.log1p(decimalRate) / 12)
      : decimalRate;

  let balance = initialValue;
  let totalInvested = initialValue;
  let totalInterest = 0;

  const evolution: MonthlyEvolution[] = [
    {
      month: 0,
      contribution: 0,
      monthlyInterest: 0,
      totalInterest: 0,
      totalInvested: initialValue,
      balance: initialValue,
    },
  ];

  // Capitalização mensal.
  // Os aportes são realizados ao final do mês.
  for (let month = 1; month <= months; month++) {
    const monthlyInterest = balance * monthlyRate;

    balance += monthlyInterest;

    balance += monthlyContribution;

    totalInvested += monthlyContribution;

    totalInterest += monthlyInterest;

    if (!Number.isFinite(balance)) {
      throw new Error(
        "O resultado excede o limite suportado pela calculadora."
      );
    }

    evolution.push({
      month,
      contribution: monthlyContribution,
      monthlyInterest,
      totalInterest,
      totalInvested,
      balance,
    });
  }

  return {
    totalAmount: balance,
    totalInvested,
    totalInterest,
    monthlyRate,
    months,
    evolution,
  };
}

// ==========================================
// EXPORTAÇÃO CSV
// ==========================================

function exportResultsToCSV(result: CalculationResult) {
  const formatNumber = (value: number) => value.toFixed(2).replace(".", ",");

  const headers = [
    "Mes",
    "Aporte mensal",
    "Juros do mes",
    "Juros acumulados",
    "Total investido",
    "Saldo acumulado",
  ];

  const rows = result.evolution.map(item => [
    item.month.toString(),
    formatNumber(item.contribution),
    formatNumber(item.monthlyInterest),
    formatNumber(item.totalInterest),
    formatNumber(item.totalInvested),
    formatNumber(item.balance),
  ]);

  const csvContent = [
    headers.join(";"),
    ...rows.map(row => row.join(";")),
  ].join("\r\n");

  const blob = new Blob(["\uFEFF", csvContent], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "simulacao-juros-compostos-renda-gps.csv";

  document.body.appendChild(link);

  link.click();

  link.remove();

  window.setTimeout(() => {
    URL.revokeObjectURL(url);
  }, 1000);
}

// ==========================================
// COMPONENTE PRINCIPAL
// ==========================================

export default function CompoundInterestCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<CalculationResult | null>(() =>
    calculateCompoundInterest(defaultInputs)
  );

  const [error, setError] = useState("");

  const [showTable, setShowTable] = useState(false);

  const [isDirty, setIsDirty] = useState(false);

  // ========================================
  // ATUALIZAR CAMPOS
  // ========================================

  function updateInput<K extends keyof CalculatorInputs>(
    field: K,
    value: CalculatorInputs[K]
  ) {
    setInputs(previous => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setIsDirty(true);
  }

  // ========================================
  // REALIZAR SIMULAÇÃO
  // ========================================

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      const calculation = calculateCompoundInterest(inputs);

      setResult(calculation);
      setError("");
      setIsDirty(false);
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Não foi possível realizar o cálculo."
      );
    }
  }

  // ========================================
  // LIMPAR FORMULÁRIO
  // ========================================

  function handleReset() {
    setInputs({
      initialValue: "",
      monthlyContribution: "",
      interestRate: "",
      rateUnit: "monthly",
      period: "",
      periodUnit: "months",
    });

    setResult(null);
    setError("");
    setShowTable(false);
    setIsDirty(false);
  }

  // ========================================
  // PERCENTUAIS
  // ========================================

  const investedPercentage =
    result && result.totalAmount > 0
      ? (result.totalInvested / result.totalAmount) * 100
      : 0;

  const interestPercentage =
    result && result.totalAmount > 0 ? 100 - investedPercentage : 0;

  return (
    <div className="space-y-10">
      {/* =================================
          FORMULÁRIO
      ================================= */}

      <form onSubmit={handleCalculate} noValidate className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          {/* Investimento inicial */}
          <div className="min-w-0">
            <label
              htmlFor="initial-value"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Valor inicial
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
                R$
              </span>

              <input
                id="initial-value"
                type="number"
                inputMode="decimal"
                min="0"
                max="1000000000"
                step="0.01"
                value={inputs.initialValue}
                onChange={event =>
                  updateInput("initialValue", event.target.value)
                }
                placeholder="0,00"
                className={`${inputClassName} pl-12`}
                aria-describedby="initial-value-help"
              />
            </div>

            <p
              id="initial-value-help"
              className="mt-2 text-xs leading-relaxed text-muted"
            >
              Valor disponível para iniciar o investimento.
            </p>
          </div>

          {/* Aporte mensal */}
          <div className="min-w-0">
            <label
              htmlFor="monthly-contribution"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Aporte mensal
            </label>

            <div className="relative">
              <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
                R$
              </span>

              <input
                id="monthly-contribution"
                type="number"
                inputMode="decimal"
                min="0"
                max="1000000000"
                step="0.01"
                value={inputs.monthlyContribution}
                onChange={event =>
                  updateInput("monthlyContribution", event.target.value)
                }
                placeholder="0,00"
                className={`${inputClassName} pl-12`}
                aria-describedby="contribution-help"
              />
            </div>

            <p
              id="contribution-help"
              className="mt-2 text-xs leading-relaxed text-muted"
            >
              Valor adicional investido ao final de cada mês.
            </p>
          </div>

          {/* Taxa de juros */}
          <div className="min-w-0">
            <label
              htmlFor="interest-rate"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Taxa de juros (%)
            </label>

            <div className="grid grid-cols-[minmax(0,1fr)_110px] gap-2 sm:grid-cols-[minmax(0,1fr)_130px]">
              <input
                id="interest-rate"
                type="number"
                inputMode="decimal"
                min="0"
                max="100"
                step="any"
                value={inputs.interestRate}
                onChange={event =>
                  updateInput("interestRate", event.target.value)
                }
                placeholder="0"
                className={inputClassName}
                aria-describedby="interest-rate-help"
              />

              <select
                aria-label="Periodicidade da taxa de juros"
                value={inputs.rateUnit}
                onChange={event =>
                  updateInput("rateUnit", event.target.value as RateUnit)
                }
                className={inputClassName}
              >
                <option value="monthly">Mensal</option>

                <option value="annual">Anual</option>
              </select>
            </div>

            <p
              id="interest-rate-help"
              className="mt-2 text-xs leading-relaxed text-muted"
            >
              Taxa efetiva de rendimento por período.
            </p>
          </div>

          {/* Período */}
          <div className="min-w-0">
            <label
              htmlFor="investment-period"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Período do investimento
            </label>

            <div className="grid grid-cols-[minmax(0,1fr)_110px] gap-2 sm:grid-cols-[minmax(0,1fr)_130px]">
              <input
                id="investment-period"
                type="number"
                inputMode="numeric"
                min="1"
                max={inputs.periodUnit === "years" ? 50 : 600}
                step="1"
                value={inputs.period}
                onChange={event => updateInput("period", event.target.value)}
                placeholder="12"
                className={inputClassName}
                aria-describedby="period-help"
              />

              <select
                aria-label="Unidade do período"
                value={inputs.periodUnit}
                onChange={event =>
                  updateInput("periodUnit", event.target.value as PeriodUnit)
                }
                className={inputClassName}
              >
                <option value="months">Meses</option>

                <option value="years">Anos</option>
              </select>
            </div>

            <p
              id="period-help"
              className="mt-2 text-xs leading-relaxed text-muted"
            >
              Tempo durante o qual o dinheiro permanecerá investido.
            </p>
          </div>
        </div>

        {/* Mensagem de erro */}
        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {/* Botões */}
        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-secondary"
          >
            <Calculator size={20} aria-hidden="true" />
            Calcular
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-xl border border-border bg-surface px-8 py-4 text-sm font-bold text-foreground transition-colors hover:border-secondary hover:text-secondary"
          >
            <RotateCcw size={18} aria-hidden="true" />
            Limpar
          </button>
        </div>
      </form>

      {/* =================================
          RESULTADOS
      ================================= */}

      {result && (
        <div className="space-y-8 border-t border-border pt-10">
          {/* Aviso de alterações */}
          {isDirty && (
            <p
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
            >
              Os campos foram alterados. Clique em calcular para atualizar os
              resultados.
            </p>
          )}

          {/* Cabeçalho dos resultados */}
          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Resultado da simulação
            </h3>

            <p className="mt-2 text-sm text-muted">
              Período de {result.months} meses com taxa efetiva mensal de{" "}
              {formatPercentage(result.monthlyRate * 100)}.
            </p>
          </div>

          {/* Cards de resultados */}
          <div aria-live="polite" className="grid gap-4 md:grid-cols-3">
            {/* Montante acumulado */}
            <div className="min-w-0 rounded-2xl bg-primary p-6 text-white">
              <TrendingUp
                size={28}
                className="mb-5 text-emerald-200"
                aria-hidden="true"
              />

              <p className="text-sm font-medium text-emerald-100">
                Valor total acumulado
              </p>

              <p className="mt-3 break-all text-2xl font-extrabold tracking-tight sm:text-3xl">
                {formatCurrency(result.totalAmount)}
              </p>
            </div>

            {/* Total investido */}
            <div className="min-w-0 rounded-2xl border border-border bg-background p-6">
              <Wallet
                size={28}
                className="mb-5 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm font-medium text-muted">Total investido</p>

              <p className="mt-3 break-all text-2xl font-extrabold tracking-tight text-foreground sm:text-3xl">
                {formatCurrency(result.totalInvested)}
              </p>
            </div>

            {/* Rendimentos */}
            <div className="min-w-0 rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <PiggyBank
                size={28}
                className="mb-5 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm font-medium text-primary">Total em juros</p>

              <p className="mt-3 break-all text-2xl font-extrabold tracking-tight text-secondary sm:text-3xl">
                {formatCurrency(result.totalInterest)}
              </p>
            </div>
          </div>

          {/* =================================
              COMPOSIÇÃO DO PATRIMÔNIO
          ================================= */}

          <div className="rounded-2xl border border-border bg-background p-5 sm:p-7">
            <h4 className="text-base font-extrabold text-foreground sm:text-lg">
              Composição do patrimônio
            </h4>

            <div
              aria-hidden="true"
              className="mt-6 flex h-5 overflow-hidden rounded-full bg-slate-200"
            >
              <div
                className="bg-slate-400"
                style={{
                  width: `${investedPercentage}%`,
                }}
              />

              <div
                className="bg-secondary"
                style={{
                  width: `${interestPercentage}%`,
                }}
              />
            </div>

            <div className="mt-5 grid gap-4 sm:grid-cols-2">
              <div className="flex items-center gap-3">
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full bg-slate-400"
                />

                <div>
                  <p className="text-xs text-muted">Capital investido</p>

                  <p className="font-bold text-foreground">
                    {formatPercentage(investedPercentage)}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-3 sm:justify-end">
                <span
                  aria-hidden="true"
                  className="size-3 shrink-0 rounded-full bg-secondary"
                />

                <div>
                  <p className="text-xs text-muted">Rendimentos</p>

                  <p className="font-bold text-secondary">
                    {formatPercentage(interestPercentage)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* =================================
              GRÁFICO
          ================================= */}

          <div className="min-w-0 rounded-2xl border border-border bg-surface p-4 sm:p-7">
            <h4 className="text-lg font-extrabold text-foreground">
              Evolução do patrimônio
            </h4>

            <p className="mt-2 text-sm leading-relaxed text-muted">
              Compare o capital investido com o patrimônio acumulado ao longo do
              tempo.
            </p>

            <div className="mt-8 h-72 min-w-0 sm:h-96">
              <ResponsiveContainer width="100%" height="100%">
                <AreaChart
                  data={result.evolution}
                  margin={{
                    top: 10,
                    right: 10,
                    left: 0,
                    bottom: 10,
                  }}
                >
                  <defs>
                    <linearGradient
                      id="compoundBalanceGradient"
                      x1="0"
                      y1="0"
                      x2="0"
                      y2="1"
                    >
                      <stop
                        offset="5%"
                        stopColor="#059669"
                        stopOpacity={0.25}
                      />

                      <stop
                        offset="95%"
                        stopColor="#059669"
                        stopOpacity={0.02}
                      />
                    </linearGradient>
                  </defs>

                  <CartesianGrid
                    strokeDasharray="3 3"
                    stroke="#e2e8f0"
                    vertical={false}
                  />

                  <XAxis
                    dataKey="month"
                    tickFormatter={value => `${value}m`}
                    tick={{
                      fontSize: 12,
                      fill: "#64748b",
                    }}
                    axisLine={false}
                    tickLine={false}
                    minTickGap={24}
                  />

                  <YAxis
                    tickFormatter={value =>
                      `R$ ${compactFormatter.format(Number(value))}`
                    }
                    tick={{
                      fontSize: 11,
                      fill: "#64748b",
                    }}
                    axisLine={false}
                    tickLine={false}
                    width={75}
                  />

                  <Tooltip
                    labelFormatter={label => `Mês ${label}`}
                    formatter={value => formatCurrency(Number(value))}
                    contentStyle={{
                      borderRadius: "12px",
                      border: "1px solid #e2e8f0",
                      fontSize: "12px",
                    }}
                  />

                  <Legend
                    wrapperStyle={{
                      fontSize: "12px",
                      paddingTop: "15px",
                    }}
                  />

                  <Area
                    type="monotone"
                    dataKey="balance"
                    name="Patrimônio acumulado"
                    stroke="#059669"
                    strokeWidth={3}
                    fill="url(#compoundBalanceGradient)"
                    isAnimationActive={false}
                  />

                  <Area
                    type="monotone"
                    dataKey="totalInvested"
                    name="Capital investido"
                    stroke="#94a3b8"
                    strokeWidth={2}
                    strokeDasharray="5 5"
                    fill="transparent"
                    isAnimationActive={false}
                  />
                </AreaChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* =================================
              EVOLUÇÃO MENSAL
          ================================= */}

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h4 className="flex items-center gap-3 text-lg font-extrabold text-foreground">
                  <Table2
                    size={23}
                    className="shrink-0 text-secondary"
                    aria-hidden="true"
                  />
                  Evolução mensal
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Acompanhe os resultados mês a mês.
                </p>
              </div>

              <button
                type="button"
                onClick={() => exportResultsToCSV(result)}
                disabled={isDirty}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary transition-colors hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <button
              type="button"
              aria-expanded={showTable}
              aria-controls="compound-interest-table"
              onClick={() => setShowTable(previous => !previous)}
              className="flex w-full cursor-pointer items-center justify-between gap-3 border-t border-border bg-background px-5 py-4 text-sm font-bold text-foreground hover:text-secondary sm:px-6"
            >
              {showTable
                ? "Ocultar tabela detalhada"
                : "Visualizar tabela detalhada"}

              <ChevronDown
                size={20}
                className={`shrink-0 text-secondary transition-transform ${
                  showTable ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            <div id="compound-interest-table" hidden={!showTable}>
              {showTable && (
                <div
                  tabIndex={0}
                  role="region"
                  aria-label="Tabela de evolução mensal"
                  className="max-h-112 overflow-auto border-t border-border"
                >
                  <table className="w-full min-w-200 border-collapse text-left text-sm">
                    <caption className="sr-only">
                      Evolução mensal dos juros compostos
                    </caption>

                    <thead className="sticky top-0 z-10 bg-primary text-white">
                      <tr>
                        {[
                          "Mês",
                          "Aporte",
                          "Juros do mês",
                          "Juros acumulados",
                          "Total investido",
                          "Saldo acumulado",
                        ].map(heading => (
                          <th
                            key={heading}
                            scope="col"
                            className="whitespace-nowrap px-5 py-4 text-xs font-bold"
                          >
                            {heading}
                          </th>
                        ))}
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-border">
                      {result.evolution.map(item => (
                        <tr
                          key={item.month}
                          className="transition-colors even:bg-background hover:bg-emerald-50"
                        >
                          <th
                            scope="row"
                            className="whitespace-nowrap px-5 py-4 font-bold text-foreground"
                          >
                            {item.month === 0 ? "Inicial" : item.month}
                          </th>

                          <td className="whitespace-nowrap px-5 py-4 text-muted">
                            {formatCurrency(item.contribution)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-secondary">
                            {formatCurrency(item.monthlyInterest)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-secondary">
                            {formatCurrency(item.totalInterest)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 text-muted">
                            {formatCurrency(item.totalInvested)}
                          </td>

                          <td className="whitespace-nowrap px-5 py-4 font-bold text-primary">
                            {formatCurrency(item.balance)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>

          {/* =================================
              AVISO SOBRE A SIMULAÇÃO
          ================================= */}

          <div className="flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-5">
            <Info
              size={21}
              className="mt-0.5 shrink-0 text-secondary"
              aria-hidden="true"
            />

            <p className="text-xs leading-relaxed text-slate-600 sm:text-sm">
              Esta simulação considera uma taxa de juros constante e aportes
              realizados ao final de cada mês. Os resultados são estimativas
              brutas e não consideram impostos, taxas administrativas, inflação
              ou oscilações de mercado.
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
