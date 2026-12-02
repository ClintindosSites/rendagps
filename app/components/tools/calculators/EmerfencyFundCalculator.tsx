"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  ShieldCheck,
  Wallet,
  Target,
  CalendarDays,
  PiggyBank,
  TrendingUp,
  Download,
  Info,
  CheckCircle2,
  ChevronDown,
} from "lucide-react";

import {
  AreaChart,
  Area,
  CartesianGrid,
  XAxis,
  YAxis,
  Tooltip,
  Legend,
  ReferenceLine,
  ResponsiveContainer,
} from "recharts";

import {
  calculateEmergencyFund,
  formatCurrency,
  formatMonths,
} from "@/lib/emergency-fund";

import type { EmergencyFundResult } from "@/lib/emergency-fund";

// ==========================================
// TIPAGENS
// ==========================================

interface CalculatorInputs {
  monthlyExpenses: string;
  protectionMonths: string;
  currentReserve: string;
  monthlyContribution: string;
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const defaultInputs: CalculatorInputs = {
  monthlyExpenses: "2500",
  protectionMonths: "6",
  currentReserve: "3000",
  monthlyContribution: "500",
};

const inputClassName =
  "min-h-12 w-full min-w-0 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20";

const protectionOptions = [
  {
    months: 3,
    title: "Proteção inicial",
    description:
      "Uma primeira meta para começar a construir sua segurança financeira.",
  },
  {
    months: 6,
    title: "Proteção intermediária",
    description:
      "Uma reserva para enfrentar um período mais longo de imprevistos.",
  },
  {
    months: 9,
    title: "Proteção ampliada",
    description:
      "Uma cobertura maior para situações de instabilidade financeira.",
  },
  {
    months: 12,
    title: "Proteção prolongada",
    description:
      "Uma meta mais extensa para períodos de incerteza ou renda variável.",
  },
];

// ==========================================
// CAMPO REUTILIZÁVEL
// ==========================================

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
}

function NumberField({ id, label, value, onChange, help }: NumberFieldProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-bold text-foreground"
      >
        {label}
      </label>

      <div className="relative">
        <span
          aria-hidden="true"
          className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted"
        >
          R$
        </span>

        <input
          id={id}
          type="number"
          min="0"
          step="0.01"
          inputMode="decimal"
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder="0,00"
          aria-describedby={help ? `${id}-help` : undefined}
          className={`${inputClassName} pl-12`}
        />
      </div>

      {help && (
        <p
          id={`${id}-help`}
          className="mt-2 text-xs leading-relaxed text-muted"
        >
          {help}
        </p>
      )}
    </div>
  );
}

// ==========================================
// EXPORTAÇÃO CSV
// ==========================================

function exportEmergencyFundCSV(result: EmergencyFundResult) {
  const formatCSV = (value: number) => value.toFixed(2).replace(".", ",");

  const summaryRows = [
    ["Despesas mensenciais", formatCSV(result.monthlyExpenses)],
    ["Meses de proteção", result.protectionMonths],
    ["Reserva atual", formatCSV(result.currentReserve)],
    ["Aporte mensal", formatCSV(result.monthlyContribution)],
    ["Meta financeira", formatCSV(result.targetReserve)],
    ["Valor restante", formatCSV(result.remainingAmount)],
    ["Valor excedente", formatCSV(result.surplusAmount)],
    ["Progresso (%)", formatCSV(result.progressPercentage)],
    ["Prazo estimado em meses", result.monthsToGoal ?? "Sem aportes"],
  ];

  const content = [
    "Planejamento de reserva de emergência - Renda GPS",

    "",

    "Descrição;Valor",

    ...summaryRows.map(([label, value]) => `${label};${value}`),

    "",

    "Projeção mensal",

    `Projeção limitada;${result.projectionLimit} meses`,

    "Mês;Saldo acumulado;Meta;Valor restante",

    ...result.projection.map(item =>
      [
        item.month,
        formatCSV(item.balance),
        formatCSV(item.target),
        formatCSV(item.remaining),
      ].join(";")
    ),

    "",

    "Cenários alternativos",

    "Prazo em meses;Aporte mensal necessário",

    ...result.scenarios.map(item =>
      [item.months, formatCSV(item.monthlyContribution)].join(";")
    ),

    "",

    "Simulação sem rendimentos inflação ou retiradas.",
  ].join("\r\n");

  const blob = new Blob(["\uFEFF", content], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = "reserva-de-emergencia-renda-gps.csv";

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

export default function EmergencyFundCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<EmergencyFundResult | null>(() =>
    calculateEmergencyFund({
      monthlyExpenses: 2500,
      protectionMonths: 6,
      currentReserve: 3000,
      monthlyContribution: 500,
    })
  );

  const [error, setError] = useState("");

  const [isDirty, setIsDirty] = useState(false);

  // ========================================
  // ATUALIZAR CAMPOS
  // ========================================

  function updateInput(field: keyof CalculatorInputs, value: string) {
    setInputs(previous => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setIsDirty(true);
  }

  // ========================================
  // CALCULAR
  // ========================================

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      if (Object.values(inputs).some(value => value.trim() === "")) {
        throw new Error(
          "Preencha todos os campos. Utilize zero caso ainda não possua uma reserva ou não consiga realizar aportes."
        );
      }

      const calculation = calculateEmergencyFund({
        monthlyExpenses: Number(inputs.monthlyExpenses),

        protectionMonths: Number(inputs.protectionMonths),

        currentReserve: Number(inputs.currentReserve),

        monthlyContribution: Number(inputs.monthlyContribution),
      });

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
  // LIMPAR
  // ========================================

  function handleReset() {
    setInputs({
      monthlyExpenses: "",
      protectionMonths: "6",
      currentReserve: "0",
      monthlyContribution: "0",
    });

    setResult(null);
    setError("");
    setIsDirty(false);
  }

  return (
    <div className="space-y-10">
      {/* =================================
          IDENTIFICAÇÃO
      ================================= */}

      <div>
        <h3 className="text-lg font-extrabold text-foreground">
          Planeje sua segurança financeira
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          Descubra quanto dinheiro você precisa guardar para enfrentar
          imprevistos e quanto tempo levará para atingir sua meta.
        </p>
      </div>

      {/* =================================
          FORMULÁRIO
      ================================= */}

      <form onSubmit={handleCalculate} noValidate className="space-y-8">
        {/* DADOS FINANCEIROS */}

        <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <Wallet size={23} aria-hidden="true" />
            </div>

            <div>
              <h4 className="font-extrabold text-foreground">
                Sua situação financeira
              </h4>

              <p className="mt-1 text-xs text-muted">
                Informe suas despesas e economias.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <NumberField
              id="emergency-monthly-expenses"
              label="Despesas essenciais mensais"
              value={inputs.monthlyExpenses}
              onChange={value => updateInput("monthlyExpenses", value)}
              help="Some moradia, alimentação, saúde, transporte, contas básicas e outras despesas indispensáveis."
            />

            <NumberField
              id="emergency-current-reserve"
              label="Valor já guardado"
              value={inputs.currentReserve}
              onChange={value => updateInput("currentReserve", value)}
              help="Dinheiro disponível exclusivamente para sua reserva de emergência."
            />

            <div className="sm:col-span-2">
              <NumberField
                id="emergency-monthly-contribution"
                label="Quanto consegue guardar por mês?"
                value={inputs.monthlyContribution}
                onChange={value => updateInput("monthlyContribution", value)}
                help="Informe um valor mensal que seja compatível com seu orçamento."
              />
            </div>
          </div>
        </div>

        {/* =================================
            MESES DE PROTEÇÃO
        ================================= */}

        <fieldset className="min-w-0 rounded-2xl border border-border bg-background p-5 sm:p-6">
          <legend className="sr-only">
            Escolha os meses de proteção financeira
          </legend>

          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <ShieldCheck size={24} aria-hidden="true" />
            </div>

            <div>
              <h4 className="font-extrabold text-foreground">
                Meses de proteção financeira
              </h4>

              <p className="mt-1 text-xs text-muted">
                Escolha por quanto tempo deseja cobrir suas despesas essenciais.
              </p>
            </div>
          </div>

          <div className="grid gap-3 sm:grid-cols-2">
            {protectionOptions.map(option => {
              const selected =
                Number(inputs.protectionMonths) === option.months;

              return (
                <label
                  key={option.months}
                  className={`relative block cursor-pointer rounded-xl border p-5 transition-colors focus-within:ring-2 focus-within:ring-secondary ${
                    selected
                      ? "border-secondary bg-emerald-50 ring-1 ring-secondary"
                      : "border-border bg-surface hover:border-secondary"
                  }`}
                >
                  <input
                    type="radio"
                    name="emergency-protection"
                    value={option.months}
                    checked={selected}
                    onChange={() =>
                      updateInput("protectionMonths", String(option.months))
                    }
                    className="sr-only"
                  />

                  <div className="flex items-center justify-between gap-3">
                    <span className="text-2xl font-extrabold text-primary">
                      {option.months} meses
                    </span>

                    {selected && (
                      <CheckCircle2
                        size={22}
                        className="shrink-0 text-secondary"
                        aria-hidden="true"
                      />
                    )}
                  </div>

                  <p className="mt-3 text-sm font-bold text-foreground">
                    {option.title}
                  </p>

                  <p className="mt-2 text-xs leading-relaxed text-muted">
                    {option.description}
                  </p>
                </label>
              );
            })}
          </div>

          <div className="mt-6">
            <label
              htmlFor="emergency-custom-months"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Personalizar meses de proteção
            </label>

            <input
              id="emergency-custom-months"
              type="number"
              min="1"
              max="36"
              step="1"
              inputMode="numeric"
              value={inputs.protectionMonths}
              onChange={event =>
                updateInput("protectionMonths", event.target.value)
              }
              className={inputClassName}
            />

            <p className="mt-2 text-xs text-muted">
              Escolha um período entre 1 e 36 meses.
            </p>
          </div>
        </fieldset>

        {/* =================================
            ERROS
        ================================= */}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {/* =================================
            BOTÕES
        ================================= */}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
          >
            <Calculator size={20} aria-hidden="true" />
            Calcular reserva de emergência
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
          {isDirty && (
            <p
              role="status"
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
            >
              Os campos foram alterados. Realize um novo cálculo para atualizar
              os resultados.
            </p>
          )}

          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Seu planejamento financeiro
            </h3>

            <p className="mt-2 text-sm text-muted">
              Confira sua meta de reserva e acompanhe o caminho necessário para
              alcançá-la.
            </p>
          </div>

          {/* =================================
              META PRINCIPAL
          ================================= */}

          <div
            aria-live="polite"
            className="rounded-2xl bg-primary p-6 text-white sm:p-8"
          >
            <ShieldCheck
              size={34}
              className="mb-5 text-emerald-200"
              aria-hidden="true"
            />

            <p className="text-sm font-medium text-emerald-100">
              Sua meta de reserva de emergência
            </p>

            <p className="mt-3 break-all text-4xl font-extrabold sm:text-5xl">
              {formatCurrency(result.targetReserve)}
            </p>

            <p className="mt-4 text-sm leading-relaxed text-emerald-100">
              Valor necessário para cobrir {result.protectionMonths} meses de
              despesas essenciais.
            </p>

            <div className="mt-8 border-t border-white/20 pt-6">
              <div className="flex items-center justify-between gap-3">
                <span className="text-sm font-semibold">
                  Progresso da sua reserva
                </span>

                <span className="text-lg font-extrabold">
                  {result.progressPercentage.toLocaleString("pt-BR", {
                    maximumFractionDigits: 1,
                  })}
                  %
                </span>
              </div>

              <div
                role="progressbar"
                aria-label="Progresso da reserva de emergência"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={result.progressPercentage}
                className="mt-4 h-4 overflow-hidden rounded-full bg-white/20"
              >
                <div
                  className="h-full rounded-full bg-emerald-400 transition-all"
                  style={{
                    width: `${result.progressPercentage}%`,
                  }}
                />
              </div>

              <div className="mt-4 flex flex-wrap justify-between gap-3 text-xs text-emerald-100">
                <span>Guardado: {formatCurrency(result.currentReserve)}</span>

                <span>Meta: {formatCurrency(result.targetReserve)}</span>
              </div>
            </div>
          </div>

          {/* =================================
              META ATINGIDA
          ================================= */}

          {result.goalReached && (
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-start gap-4">
                <CheckCircle2
                  size={30}
                  className="shrink-0 text-secondary"
                  aria-hidden="true"
                />

                <div>
                  <h4 className="font-extrabold text-primary">
                    Sua meta foi atingida!
                  </h4>

                  <p className="mt-3 text-sm leading-relaxed text-slate-600">
                    O valor que você já possui é suficiente para cobrir o
                    período de proteção escolhido.
                  </p>

                  {result.surplusAmount > 0 && (
                    <p className="mt-3 text-sm font-bold text-secondary">
                      Valor acima da meta:{" "}
                      {formatCurrency(result.surplusAmount)}
                    </p>
                  )}
                </div>
              </div>
            </div>
          )}

          {/* =================================
              INDICADORES
          ================================= */}

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                label: "Reserva atual",
                value: formatCurrency(result.currentReserve),
                description: "Valor que você já conseguiu acumular.",
                icon: PiggyBank,
              },
              {
                label: "Quanto falta guardar",
                value: formatCurrency(result.remainingAmount),
                description: "Valor restante para atingir sua meta.",
                icon: Target,
              },
              {
                label: "Proteção financeira atual",
                value: `${result.currentProtectionMonths.toLocaleString(
                  "pt-BR",
                  {
                    maximumFractionDigits: 1,
                  }
                )} meses`,
                description: "Tempo que sua reserva atual consegue cobrir.",
                icon: ShieldCheck,
              },
              {
                label: "Prazo estimado",
                value: result.goalReached
                  ? "Meta atingida"
                  : result.monthsToGoal === null
                    ? "Sem aportes"
                    : formatMonths(result.monthsToGoal),
                description: "Tempo necessário considerando seu aporte mensal.",
                icon: CalendarDays,
              },
            ].map(item => (
              <div
                key={item.label}
                className="min-w-0 rounded-2xl border border-border bg-background p-6"
              >
                <item.icon
                  size={27}
                  className="mb-5 text-secondary"
                  aria-hidden="true"
                />

                <p className="text-sm text-muted">{item.label}</p>

                <p className="mt-3 wrap-break-word text-2xl font-extrabold text-primary">
                  {item.value}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* =================================
              SEM APORTES
          ================================= */}

          {!result.goalReached && result.monthsToGoal === null && (
            <div className="rounded-xl border border-amber-200 bg-amber-50 p-5">
              <div className="flex items-start gap-3">
                <Info
                  size={22}
                  className="shrink-0 text-amber-600"
                  aria-hidden="true"
                />

                <p className="text-sm leading-relaxed text-amber-800">
                  Sem novos aportes, a reserva não atingirá a meta nesta
                  simulação. Confira os cenários alternativos para planejar
                  contribuições futuras.
                </p>
              </div>
            </div>
          )}

          {/* =================================
              GRÁFICO DE EVOLUÇÃO
          ================================= */}

          {!result.goalReached && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <div className="flex items-center gap-3">
                <TrendingUp
                  size={26}
                  className="text-secondary"
                  aria-hidden="true"
                />

                <h4 className="text-lg font-extrabold text-foreground">
                  Evolução da reserva de emergência
                </h4>
              </div>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                Acompanhe a projeção do valor acumulado ao longo dos meses.
              </p>

              <div className="mt-8 h-72 min-w-0 sm:h-96">
                <ResponsiveContainer width="100%" height="100%">
                  <AreaChart
                    data={result.projection}
                    margin={{
                      top: 15,
                      right: 15,
                      left: 0,
                      bottom: 10,
                    }}
                  >
                    <defs>
                      <linearGradient
                        id="emergencyReserveGradient"
                        x1="0"
                        y1="0"
                        x2="0"
                        y2="1"
                      >
                        <stop
                          offset="5%"
                          stopColor="#059669"
                          stopOpacity={0.3}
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
                      tick={{
                        fontSize: 11,
                        fill: "#64748b",
                      }}
                      tickFormatter={value => `${value}m`}
                      minTickGap={20}
                      tickLine={false}
                    />

                    <YAxis
                      width={75}
                      domain={[
                        0,
                        (dataMax: number) =>
                          Math.max(dataMax, result.targetReserve) * 1.1,
                      ]}
                      tick={{
                        fontSize: 10,
                        fill: "#64748b",
                      }}
                      tickLine={false}
                      axisLine={false}
                      tickFormatter={value =>
                        new Intl.NumberFormat("pt-BR", {
                          notation: "compact",
                          maximumFractionDigits: 1,
                        }).format(Number(value))
                      }
                    />

                    <Tooltip
                      formatter={value => formatCurrency(Number(value))}
                      labelFormatter={value => `Mês ${value}`}
                      contentStyle={{
                        borderRadius: "12px",
                        fontSize: "12px",
                      }}
                    />

                    <Legend />

                    <ReferenceLine
                      y={result.targetReserve}
                      stroke="#64748b"
                      strokeDasharray="6 4"
                      label={{
                        value: "Meta",
                        position: "insideTopRight",
                        fontSize: 11,
                        fill: "#64748b",
                      }}
                    />

                    <Area
                      type="linear"
                      dataKey="balance"
                      name="Reserva acumulada"
                      stroke="#059669"
                      strokeWidth={3}
                      fill="url(#emergencyReserveGradient)"
                      isAnimationActive={false}
                    />
                  </AreaChart>
                </ResponsiveContainer>
              </div>

              {result.projectionTruncated && (
                <p className="mt-4 text-xs leading-relaxed text-muted">
                  O gráfico apresenta os primeiros 600 meses. O prazo total
                  estimado permanece disponível nos indicadores.
                </p>
              )}

              <p className="mt-4 text-xs leading-relaxed text-muted">
                A projeção considera aportes constantes, sem rendimentos,
                inflação ou retiradas.
              </p>
            </div>
          )}

          {/* =================================
              CENÁRIOS ALTERNATIVOS
          ================================= */}

          {!result.goalReached && (
            <div className="overflow-hidden rounded-2xl border border-border bg-surface">
              <div className="p-5 sm:p-6">
                <h4 className="text-lg font-extrabold text-foreground">
                  Em quanto tempo você deseja atingir sua meta?
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Compare quanto precisaria guardar mensalmente para atingir sua
                  reserva em diferentes prazos.
                </p>
              </div>

              <div className="overflow-x-auto">
                <table className="w-full min-w-72 text-left text-sm">
                  <caption className="sr-only">
                    Comparação de prazos e aportes mensais
                  </caption>

                  <thead className="bg-primary text-white">
                    <tr>
                      <th scope="col" className="px-5 py-4">
                        Prazo
                      </th>

                      <th scope="col" className="px-5 py-4 text-right">
                        Aporte mensal
                      </th>
                    </tr>
                  </thead>

                  <tbody className="divide-y divide-border">
                    {result.scenarios.map(item => (
                      <tr key={item.months} className="even:bg-background">
                        <th
                          scope="row"
                          className="px-5 py-4 font-medium text-foreground"
                        >
                          {formatMonths(item.months)}
                        </th>

                        <td className="whitespace-nowrap px-5 py-4 text-right font-bold text-secondary">
                          {formatCurrency(item.monthlyContribution)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}

          {/* =================================
              DEMONSTRATIVO
          ================================= */}

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h4 className="text-lg font-extrabold text-foreground">
                  Demonstrativo do planejamento
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Confira os dados da sua simulação.
                </p>
              </div>

              <button
                type="button"
                disabled={isDirty}
                onClick={() => exportEmergencyFundCSV(result)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary transition-colors hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <dl className="divide-y divide-border border-t border-border">
              {[
                {
                  label: "Despesas essenciais mensais",
                  value: formatCurrency(result.monthlyExpenses),
                },
                {
                  label: "Período de proteção",
                  value: `${result.protectionMonths} meses`,
                },
                {
                  label: "Reserva atual",
                  value: formatCurrency(result.currentReserve),
                },
                {
                  label: "Aporte mensal",
                  value: formatCurrency(result.monthlyContribution),
                },
                {
                  label: "Valor restante",
                  value: formatCurrency(result.remainingAmount),
                },
                {
                  label: "Prazo estimado",
                  value:
                    result.monthsToGoal === null
                      ? "Sem aportes"
                      : result.goalReached
                        ? "Meta atingida"
                        : formatMonths(result.monthsToGoal),
                },
              ].map(item => (
                <div
                  key={item.label}
                  className="flex flex-wrap items-center justify-between gap-3 px-5 py-4 even:bg-background"
                >
                  <dt className="text-sm text-muted">{item.label}</dt>

                  <dd className="text-sm font-bold text-foreground">
                    {item.value}
                  </dd>
                </div>
              ))}

              <div className="flex flex-wrap items-center justify-between gap-3 bg-emerald-50 px-5 py-5">
                <dt className="font-extrabold text-primary">Meta de reserva</dt>

                <dd className="text-xl font-extrabold text-secondary">
                  {formatCurrency(result.targetReserve)}
                </dd>
              </div>
            </dl>
          </div>

          {/* =================================
              MEMÓRIA DE CÁLCULO
          ================================= */}

          <details className="group overflow-hidden rounded-2xl border border-border bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-background p-5 font-bold text-foreground hover:text-secondary [&::-webkit-details-marker]:hidden">
              Entenda como sua reserva foi calculada
              <ChevronDown
                size={20}
                className="shrink-0 text-secondary transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-6 border-t border-border p-5 sm:p-6">
              {[
                {
                  title: "1. Meta financeira",
                  formula: `${formatCurrency(
                    result.monthlyExpenses
                  )} × ${result.protectionMonths}`,
                  value: formatCurrency(result.targetReserve),
                },
                {
                  title: "2. Valor restante",
                  formula: "Meta financeira − reserva atual (mínimo de zero)",
                  value: formatCurrency(result.remainingAmount),
                },
                {
                  title: "3. Proteção financeira atual",
                  formula: "Reserva atual ÷ despesas mensais",
                  value: `${result.currentProtectionMonths.toLocaleString(
                    "pt-BR",
                    {
                      maximumFractionDigits: 2,
                    }
                  )} meses`,
                },
                {
                  title: "4. Prazo para atingir a meta",
                  formula: result.goalReached
                    ? "Reserva atual igual ou superior à meta"
                    : result.monthsToGoal === null
                      ? "Não existem aportes mensais"
                      : "Valor restante ÷ aporte mensal, arredondado para cima",
                  value:
                    result.monthsToGoal === null
                      ? "Indeterminado"
                      : `${result.monthsToGoal} meses`,
                },
              ].map(item => (
                <div key={item.title}>
                  <h4 className="font-bold text-foreground">{item.title}</h4>

                  <div className="mt-3 rounded-xl bg-background p-4">
                    <p className="wrap-break-word font-mono text-sm text-muted">
                      {item.formula}
                    </p>

                    <p className="mt-3 font-extrabold text-secondary">
                      {item.value}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </details>

          {/* =================================
              ORIENTAÇÃO
          ================================= */}

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <ShieldCheck size={27} aria-hidden="true" />
              </div>

              <div>
                <h4 className="font-extrabold text-primary">
                  O que considerar em uma reserva de emergência?
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Uma reserva de emergência deve priorizar segurança,
                  disponibilidade dos recursos e facilidade de acesso quando
                  surgir uma necessidade inesperada.
                </p>

                <ul className="mt-5 space-y-3">
                  {[
                    "Considere a estabilidade da sua renda.",
                    "Inclua todas as despesas indispensáveis.",
                    "Mantenha a reserva separada do dinheiro utilizado no dia a dia.",
                    "Revise sua meta quando suas despesas mudarem.",
                    "Recomponha a reserva após utilizá-la.",
                  ].map(item => (
                    <li
                      key={item}
                      className="flex items-start gap-2 text-sm leading-relaxed text-slate-600"
                    >
                      <CheckCircle2
                        size={17}
                        className="mt-0.5 shrink-0 text-secondary"
                        aria-hidden="true"
                      />

                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </div>

          {/* =================================
              LIMITAÇÕES
          ================================= */}

          <div className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-start gap-3">
              <Info
                size={21}
                className="mt-0.5 shrink-0 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm leading-relaxed text-muted">
                Esta ferramenta possui finalidade educativa e considera despesas
                e aportes constantes. Não são considerados rendimentos de
                investimentos, inflação, impostos ou retiradas durante o
                período. O tamanho adequado da reserva depende das
                circunstâncias financeiras de cada pessoa ou família.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
