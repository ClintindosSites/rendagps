"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  Wallet,
  CalendarDays,
  Banknote,
  Receipt,
  PiggyBank,
  Download,
  Info,
  ShieldCheck,
  ArrowUpRight,
  ChevronDown,
} from "lucide-react";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import { payroll } from "@/data/payroll";

import { formatCurrency, roundMoney } from "@/lib/payroll";

import { calculateVacation } from "@/lib/vacation";

import type { VacationResult } from "@/lib/vacation";

// ==========================================
// TIPAGENS
// ==========================================

interface CalculatorInputs {
  grossSalary: string;
  vacationDays: string;
  soldDays: string;
  dependents: string;
  alimony: string;
  otherDiscounts: string;
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const defaultInputs: CalculatorInputs = {
  grossSalary: "3000",
  vacationDays: "30",
  soldDays: "0",
  dependents: "0",
  alimony: "0",
  otherDiscounts: "0",
};

const inputClassName =
  "min-h-12 w-full min-w-0 rounded-xl border border-border bg-surface px-4 py-3 text-sm font-medium text-foreground outline-none transition-colors focus:border-secondary focus:ring-2 focus:ring-secondary/20";

// ==========================================
// CAMPO REUTILIZÁVEL
// ==========================================

interface NumberFieldProps {
  id: string;
  label: string;
  value: string;
  onChange: (value: string) => void;
  help?: string;
  currency?: boolean;
}

function NumberField({
  id,
  label,
  value,
  onChange,
  help,
  currency = true,
}: NumberFieldProps) {
  return (
    <div className="min-w-0">
      <label
        htmlFor={id}
        className="mb-2 block text-sm font-bold text-foreground"
      >
        {label}
      </label>

      <div className="relative">
        {currency && (
          <span
            aria-hidden="true"
            className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted"
          >
            R$
          </span>
        )}

        <input
          id={id}
          type="number"
          min="0"
          step={currency ? "0.01" : "1"}
          inputMode={currency ? "decimal" : "numeric"}
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder={currency ? "0,00" : "0"}
          aria-describedby={help ? `${id}-help` : undefined}
          className={`${inputClassName} ${currency ? "pl-12" : ""}`}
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

function exportVacationCSV(result: VacationResult) {
  const rows: [string, number][] = [
    ["Salário bruto mensal", result.grossSalary],
    ["Férias gozadas", result.vacationPay],
    ["Terço das férias gozadas", result.vacationThird],
    ["Abono pecuniário", result.cashAllowance],
    ["Terço sobre o abono", result.cashAllowanceThird],
    ["Total bruto", result.grossVacation],
    ["INSS estimado", -result.inss.total],
    ["IRRF", -result.irrf.total],
    ["Pensão alimentícia", -result.alimony],
    ["Outros descontos", -result.otherDiscounts],
    ["Total de descontos", -result.totalDiscounts],
    ["Férias líquidas", result.netVacation],
    ["FGTS estimado", result.fgts],
  ];

  const content = [
    `Ano;${payroll.year}`,
    `Dias gozados;${result.vacationDays}`,
    `Dias vendidos;${result.soldDays}`,
    `Dias restantes;${result.remainingDays}`,
    "",
    "Descrição;Valor (R$)",

    ...rows.map(
      ([label, value]) => `${label};${value.toFixed(2).replace(".", ",")}`
    ),
  ].join("\r\n");

  const blob = new Blob(["\uFEFF", content], {
    type: "text/csv;charset=utf-8;",
  });

  const url = URL.createObjectURL(blob);

  const link = document.createElement("a");

  link.href = url;

  link.download = `ferias-${payroll.year}-renda-gps.csv`;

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

export default function VacationCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<VacationResult | null>(() =>
    calculateVacation({
      grossSalary: 3000,
      vacationDays: 30,
      soldDays: 0,
      dependents: 0,
      alimony: 0,
      otherDiscounts: 0,
    })
  );

  const [error, setError] = useState("");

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
  // ATUALIZAR DIAS VENDIDOS
  // ========================================

  function handleSoldDays(value: string) {
    const soldDays = Number(value);

    setInputs(previous => ({
      ...previous,

      soldDays: value,

      vacationDays: String(
        Math.min(Number(previous.vacationDays), 30 - soldDays)
      ),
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
      if (inputs.grossSalary.trim() === "") {
        throw new Error("Informe o salário bruto.");
      }

      const calculation = calculateVacation({
        grossSalary: roundMoney(Number(inputs.grossSalary)),

        vacationDays: Number(inputs.vacationDays),

        soldDays: Number(inputs.soldDays),

        dependents: Number(inputs.dependents),

        alimony: roundMoney(Number(inputs.alimony)),

        otherDiscounts: roundMoney(Number(inputs.otherDiscounts)),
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
      grossSalary: "",
      vacationDays: "30",
      soldDays: "0",
      dependents: "0",
      alimony: "0",
      otherDiscounts: "0",
    });

    setResult(null);
    setError("");
    setIsDirty(false);
  }

  // ========================================
  // DIAS DISPONÍVEIS
  // ========================================

  const maxVacationDays = 30 - Number(inputs.soldDays);

  const availableDays = Array.from(
    {
      length: maxVacationDays - 4,
    },
    (_, index) => index + 5
  ).reverse();

  const remainingDays =
    30 - Number(inputs.vacationDays) - Number(inputs.soldDays);

  // ========================================
  // GRÁFICO
  // ========================================

  const chartData =
    result && result.netVacation >= 0
      ? [
          {
            name: "Férias líquidas",
            value: result.netVacation,
            color: "#059669",
          },
          {
            name: "INSS",
            value: result.inss.total,
            color: "#64748b",
          },
          {
            name: "IRRF",
            value: result.irrf.total,
            color: "#f59e0b",
          },
          {
            name: "Outros descontos",
            value: result.alimony + result.otherDiscounts,
            color: "#ef4444",
          },
        ].filter(item => item.value > 0)
      : [];

  // ========================================
  // DEMONSTRATIVO
  // ========================================

  const statementRows = result
    ? [
        {
          label: `Férias gozadas (${result.vacationDays} dias)`,
          value: result.vacationPay,
        },
        {
          label: "1/3 sobre férias gozadas",
          value: result.vacationThird,
        },
        {
          label: `Abono pecuniário (${result.soldDays} dias)`,
          value: result.cashAllowance,
        },
        {
          label: "1/3 sobre o abono",
          value: result.cashAllowanceThird,
        },
        {
          label: "Total bruto",
          value: result.grossVacation,
        },
        {
          label: "INSS estimado",
          value: -result.inss.total,
        },
        {
          label: "IRRF",
          value: -result.irrf.total,
        },
        {
          label: "Pensão alimentícia",
          value: -result.alimony,
        },
        {
          label: "Outros descontos",
          value: -result.otherDiscounts,
        },
        {
          label: "Total de descontos",
          value: -result.totalDiscounts,
        },
      ]
    : [];

  return (
    <div className="space-y-10">
      {/* =================================
          IDENTIFICAÇÃO
      ================================= */}

      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <h3 className="text-lg font-extrabold text-foreground">
            Informe seus dados salariais
          </h3>

          <p className="mt-2 text-sm text-muted">
            Calcule quanto poderá receber durante suas férias.
          </p>
        </div>

        <span className="inline-flex items-center gap-2 rounded-full border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs font-bold text-primary">
          <ShieldCheck size={16} aria-hidden="true" />
          Tabelas de {payroll.year}
        </span>
      </div>

      {/* =================================
          FORMULÁRIO
      ================================= */}

      <form onSubmit={handleCalculate} noValidate className="space-y-6">
        <div className="grid gap-6 sm:grid-cols-2">
          <NumberField
            id="vacation-salary"
            label="Salário bruto mensal"
            value={inputs.grossSalary}
            onChange={value => updateInput("grossSalary", value)}
            help="Informe sua remuneração mensal antes dos descontos."
          />

          <NumberField
            id="vacation-dependents"
            label="Dependentes para IRRF"
            value={inputs.dependents}
            onChange={value => updateInput("dependents", value)}
            currency={false}
            help="Quantidade de dependentes elegíveis para dedução."
          />

          {/* Dias de férias */}
          <div>
            <label
              htmlFor="vacation-days"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Dias de férias gozadas
            </label>

            <select
              id="vacation-days"
              value={inputs.vacationDays}
              onChange={event =>
                updateInput("vacationDays", event.target.value)
              }
              className={inputClassName}
            >
              {availableDays.map(day => (
                <option key={day} value={day}>
                  {day} dias
                  {day === 30 ? " — Férias integrais" : ""}
                </option>
              ))}
            </select>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              Quantidade de dias de descanso neste pagamento.
            </p>
          </div>

          {/* Venda de férias */}
          <div>
            <label
              htmlFor="vacation-sold-days"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Venda de férias
            </label>

            <select
              id="vacation-sold-days"
              value={inputs.soldDays}
              onChange={event => handleSoldDays(event.target.value)}
              className={inputClassName}
            >
              <option value="0">Não vender férias</option>

              <option value="10">Vender 10 dias</option>
            </select>

            <p className="mt-2 text-xs leading-relaxed text-muted">
              Conversão de um terço de um período de 30 dias em abono
              pecuniário.
            </p>
          </div>

          <NumberField
            id="vacation-alimony"
            label="Pensão alimentícia"
            value={inputs.alimony}
            onChange={value => updateInput("alimony", value)}
            help="Pensão incidente sobre as férias e legalmente dedutível."
          />

          <NumberField
            id="vacation-other-discounts"
            label="Outros descontos"
            value={inputs.otherDiscounts}
            onChange={value => updateInput("otherDiscounts", value)}
            help="Outros valores descontados neste pagamento."
          />
        </div>

        {/* =================================
            RESUMO DOS DIAS
        ================================= */}

        <div className="rounded-xl border border-border bg-background p-5">
          <div className="flex items-center gap-2">
            <CalendarDays
              size={20}
              className="text-secondary"
              aria-hidden="true"
            />

            <h4 className="text-sm font-bold text-foreground">
              Distribuição do período de férias
            </h4>
          </div>

          <div className="mt-5 grid grid-cols-3 gap-3 text-center">
            <div className="rounded-xl bg-emerald-50 p-4">
              <p className="text-2xl font-extrabold text-secondary">
                {inputs.vacationDays}
              </p>

              <p className="mt-1 text-xs text-muted">Dias gozados</p>
            </div>

            <div className="rounded-xl bg-amber-50 p-4">
              <p className="text-2xl font-extrabold text-amber-600">
                {inputs.soldDays}
              </p>

              <p className="mt-1 text-xs text-muted">Dias vendidos</p>
            </div>

            <div className="rounded-xl bg-slate-100 p-4">
              <p className="text-2xl font-extrabold text-slate-700">
                {remainingDays}
              </p>

              <p className="mt-1 text-xs text-muted">Dias restantes</p>
            </div>
          </div>

          <div
            aria-hidden="true"
            className="mt-5 flex h-3 overflow-hidden rounded-full bg-slate-100"
          >
            <div
              className="bg-secondary transition-all"
              style={{
                width: `${(Number(inputs.vacationDays) / 30) * 100}%`,
              }}
            />

            <div
              className="bg-amber-400 transition-all"
              style={{
                width: `${(Number(inputs.soldDays) / 30) * 100}%`,
              }}
            />
          </div>

          <p className="mt-4 text-xs leading-relaxed text-muted">
            Esta simulação considera direito a 30 dias. No fracionamento, devem
            ser respeitadas as regras legais dos períodos de descanso.
          </p>
        </div>

        {/* Erros */}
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
            className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
          >
            <Calculator size={20} aria-hidden="true" />
            Calcular férias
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

          {result.netVacation < 0 && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              Os descontos ultrapassam o valor bruto das férias. Revise os
              valores informados.
            </p>
          )}

          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Resultado da simulação
            </h3>

            <p className="mt-2 text-sm text-muted">
              Demonstrativo estimado de férias com as tabelas de {payroll.year}.
            </p>
          </div>

          {/* =================================
              CARDS PRINCIPAIS
          ================================= */}

          <div aria-live="polite" className="grid gap-4 md:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-primary p-6 text-white">
              <Wallet
                size={28}
                className="mb-5 text-emerald-200"
                aria-hidden="true"
              />

              <p className="text-sm text-emerald-100">Férias líquidas</p>

              <p className="mt-3 break-all text-2xl font-extrabold sm:text-3xl">
                {formatCurrency(result.netVacation)}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-background p-6">
              <Banknote
                size={28}
                className="mb-5 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm text-muted">Férias brutas</p>

              <p className="mt-3 break-all text-2xl font-extrabold text-foreground sm:text-3xl">
                {formatCurrency(result.grossVacation)}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-red-200 bg-red-50 p-6">
              <Receipt
                size={28}
                className="mb-5 text-red-500"
                aria-hidden="true"
              />

              <p className="text-sm text-red-700">Total de descontos</p>

              <p className="mt-3 break-all text-2xl font-extrabold text-red-600 sm:text-3xl">
                {formatCurrency(result.totalDiscounts)}
              </p>
            </div>
          </div>

          {/* =================================
              COMPOSIÇÃO DAS FÉRIAS
          ================================= */}

          <div className="grid gap-4 sm:grid-cols-2">
            {[
              {
                label: "Remuneração das férias",
                value: result.vacationPay,
                description: `${result.vacationDays} dias de descanso.`,
              },
              {
                label: "Adicional constitucional",
                value: result.constitutionalThird,
                description: "Adicional de um terço.",
              },
              {
                label: "Abono pecuniário",
                value: result.cashAllowance,
                description: `${result.soldDays} dias convertidos em dinheiro.`,
              },
              {
                label: "Base tributável",
                value: result.taxableIncome,
                description: "Antes das deduções legais.",
              },
            ].map(item => (
              <div
                key={item.label}
                className="rounded-2xl border border-border bg-surface p-6"
              >
                <p className="text-sm font-bold text-muted">{item.label}</p>

                <p className="mt-3 break-all text-2xl font-extrabold text-primary">
                  {formatCurrency(item.value)}
                </p>

                <p className="mt-3 text-xs text-muted">{item.description}</p>
              </div>
            ))}
          </div>

          {/* =================================
              GRÁFICO
          ================================= */}

          {chartData.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <h4 className="text-lg font-extrabold text-foreground">
                Composição do pagamento
              </h4>

              <p className="mt-2 text-sm text-muted">
                Confira quanto será recebido e quanto será descontado.
              </p>

              <div className="mt-6 grid items-center gap-8 lg:grid-cols-2">
                <div className="relative h-64 min-w-0 sm:h-72">
                  <ResponsiveContainer width="100%" height="100%">
                    <PieChart>
                      <Pie
                        data={chartData}
                        dataKey="value"
                        nameKey="name"
                        innerRadius="55%"
                        outerRadius="85%"
                        paddingAngle={2}
                        stroke="none"
                        isAnimationActive={false}
                      >
                        {chartData.map(item => (
                          <Cell key={item.name} fill={item.color} />
                        ))}
                      </Pie>

                      <Tooltip
                        formatter={value => formatCurrency(Number(value))}
                        contentStyle={{
                          borderRadius: "12px",
                          fontSize: "12px",
                        }}
                      />
                    </PieChart>
                  </ResponsiveContainer>

                  <div className="pointer-events-none absolute inset-0 flex flex-col items-center justify-center">
                    <p className="text-3xl font-extrabold text-primary">
                      {(
                        (result.netVacation / result.grossVacation) *
                        100
                      ).toLocaleString("pt-BR", {
                        maximumFractionDigits: 1,
                      })}
                      %
                    </p>

                    <p className="mt-1 text-xs text-muted">Valor líquido</p>
                  </div>
                </div>

                {/* Legenda */}
                <div className="space-y-5">
                  {chartData.map(item => (
                    <div key={item.name}>
                      <div className="flex items-center justify-between gap-3">
                        <div className="flex items-center gap-2">
                          <span
                            aria-hidden="true"
                            className="size-3 shrink-0 rounded-full"
                            style={{
                              backgroundColor: item.color,
                            }}
                          />

                          <span className="text-sm text-muted">
                            {item.name}
                          </span>
                        </div>

                        <span className="text-sm font-bold text-foreground">
                          {formatCurrency(item.value)}
                        </span>
                      </div>

                      <div className="mt-3 h-2 overflow-hidden rounded-full bg-slate-100">
                        <div
                          className="h-full rounded-full"
                          style={{
                            backgroundColor: item.color,

                            width: `${
                              (item.value / result.grossVacation) * 100
                            }%`,
                          }}
                        />
                      </div>
                    </div>
                  ))}
                </div>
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
                  Demonstrativo das férias
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Confira os valores de cada verba e desconto.
                </p>
              </div>

              <button
                type="button"
                disabled={isDirty}
                onClick={() => exportVacationCSV(result)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary transition-colors hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-72 text-left text-sm">
                <caption className="sr-only">
                  Demonstrativo estimado das férias
                </caption>

                <thead className="bg-primary text-white">
                  <tr>
                    <th scope="col" className="px-5 py-4">
                      Descrição
                    </th>

                    <th scope="col" className="px-5 py-4 text-right">
                      Valor
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-border">
                  {statementRows.map(item => (
                    <tr key={item.label} className="even:bg-background">
                      <th
                        scope="row"
                        className="px-5 py-4 font-medium text-foreground"
                      >
                        {item.label}
                      </th>

                      <td
                        className={`whitespace-nowrap px-5 py-4 text-right font-bold ${
                          item.value < 0 ? "text-red-600" : "text-foreground"
                        }`}
                      >
                        {formatCurrency(item.value === 0 ? 0 : item.value)}
                      </td>
                    </tr>
                  ))}
                </tbody>

                <tfoot>
                  <tr className="border-t border-border bg-emerald-50">
                    <th
                      scope="row"
                      className="px-5 py-5 font-extrabold text-primary"
                    >
                      Férias líquidas
                    </th>

                    <td className="whitespace-nowrap px-5 py-5 text-right text-lg font-extrabold text-secondary">
                      {formatCurrency(result.netVacation)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* =================================
              DETALHES TRIBUTÁRIOS
          ================================= */}

          <details className="group overflow-hidden rounded-2xl border border-border bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-background p-5 font-bold text-foreground hover:text-secondary sm:p-6 [&::-webkit-details-marker]:hidden">
              Entenda como os descontos foram calculados
              <ChevronDown
                size={20}
                className="shrink-0 text-secondary transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-6 border-t border-border p-5 sm:p-6">
              <div>
                <h4 className="font-extrabold text-foreground">
                  Cálculo do INSS
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Estimativa progressiva sobre a remuneração tributável das
                  férias e o adicional constitucional.
                </p>

                <div className="mt-4 overflow-x-auto">
                  <table className="w-full min-w-80 text-sm">
                    <thead className="bg-background text-muted">
                      <tr>
                        <th scope="col" className="p-3 text-left">
                          Base na faixa
                        </th>

                        <th scope="col" className="p-3 text-right">
                          Alíquota
                        </th>

                        <th scope="col" className="p-3 text-right">
                          Contribuição
                        </th>
                      </tr>
                    </thead>

                    <tbody className="divide-y divide-border">
                      {result.inss.brackets.map(item => (
                        <tr key={item.rate}>
                          <td className="p-3">{formatCurrency(item.base)}</td>

                          <td className="p-3 text-right">
                            {(item.rate * 100).toLocaleString("pt-BR")}%
                          </td>

                          <td className="whitespace-nowrap p-3 text-right">
                            {formatCurrency(item.contribution)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-3 text-xs text-muted">
                  O desconto definitivo depende da folha de pagamento de cada
                  competência.
                </p>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-extrabold text-foreground">
                  Cálculo do IRRF
                </h4>

                <dl className="mt-4 divide-y divide-border">
                  {[
                    {
                      label: "Rendimento tributável",
                      value: formatCurrency(result.taxableIncome),
                    },
                    {
                      label: "Método utilizado",
                      value:
                        result.irrf.deductionMethod === "simplified"
                          ? "Desconto simplificado"
                          : "Deduções legais",
                    },
                    {
                      label: "Dedução aplicada",
                      value: formatCurrency(result.irrf.appliedDeduction),
                    },
                    {
                      label: "Base de cálculo",
                      value: formatCurrency(result.irrf.base),
                    },
                    {
                      label: "Imposto antes da redução",
                      value: formatCurrency(result.irrf.taxBeforeReduction),
                    },
                    {
                      label: `Redução de ${payroll.year}`,
                      value: formatCurrency(result.irrf.reduction),
                    },
                    {
                      label: "IRRF final",
                      value: formatCurrency(result.irrf.total),
                    },
                  ].map(item => (
                    <div
                      key={item.label}
                      className="flex flex-wrap justify-between gap-3 py-3"
                    >
                      <dt className="text-sm text-muted">{item.label}</dt>

                      <dd className="text-sm font-bold text-foreground">
                        {item.value}
                      </dd>
                    </div>
                  ))}
                </dl>
              </div>
            </div>
          </details>

          {/* =================================
              FGTS
          ================================= */}

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <PiggyBank size={27} aria-hidden="true" />
              </div>

              <div>
                <h4 className="font-bold text-primary">
                  FGTS estimado sobre as férias
                </h4>

                <p className="mt-3 text-3xl font-extrabold text-secondary">
                  {formatCurrency(result.fgts)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Estimativa de 8% sobre as férias gozadas e seu respectivo
                  terço. O depósito é de responsabilidade do empregador.
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              PRAZO DE PAGAMENTO
          ================================= */}

          <div className="rounded-2xl border border-border bg-background p-6">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <CalendarDays size={25} aria-hidden="true" />
              </div>

              <div>
                <h4 className="font-bold text-foreground">
                  Quando devo receber minhas férias?
                </h4>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  Conforme o artigo 145 da CLT, o pagamento deve ser realizado
                  até dois dias antes do início do período de férias.
                </p>

                <p className="mt-3 text-sm leading-relaxed text-muted">
                  A remuneração dos dias trabalhados fora das férias será
                  apurada na folha normal e não está incluída nesta simulação.
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              FONTES E LIMITAÇÕES
          ================================= */}

          <div className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-start gap-3">
              <Info
                size={21}
                className="mt-0.5 shrink-0 text-secondary"
                aria-hidden="true"
              />

              <div>
                <p className="text-sm leading-relaxed text-muted">
                  Esta ferramenta utiliza as tabelas de {payroll.year} e
                  considera remuneração fixa, um único vínculo CLT e direito a
                  30 dias de férias. O INSS é estimado sem distribuição por
                  competência. Não são contempladas férias indenizadas,
                  rescisões, férias em dobro ou remuneração variável.
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  {[
                    {
                      label: "Tabela oficial do INSS",
                      href: payroll.sources.inss,
                    },
                    {
                      label: "Receita Federal",
                      href: payroll.sources.irrf,
                    },
                    {
                      label: "Legislação trabalhista",
                      href: "https://www.planalto.gov.br/ccivil_03/decreto-lei/del5452compilado.htm",
                    },
                    {
                      label: "Tributação do abono",
                      href: "https://normas.receita.fazenda.gov.br/sijut2consulta/anexoOutros.action?idArquivoBinario=64080",
                    },
                  ].map(source => (
                    <a
                      key={source.label}
                      href={source.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                    >
                      {source.label}

                      <ArrowUpRight size={14} aria-hidden="true" />
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
