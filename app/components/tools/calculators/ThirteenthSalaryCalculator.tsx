"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  Wallet,
  Banknote,
  CalendarDays,
  PiggyBank,
  Receipt,
  Download,
  Info,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import { payroll } from "@/data/payroll";

import { formatCurrency, roundMoney } from "@/lib/payroll";

import { calculateThirteenthSalary } from "@/lib/thirteenth-salary";

import type { ThirteenthSalaryResult } from "@/lib/thirteenth-salary";

// ==========================================
// TIPAGENS
// ==========================================

interface CalculatorInputs {
  grossSalary: string;
  monthsWorked: string;
  dependents: string;
  alimony: string;
  useCustomAdvance: boolean;
  advancePaid: string;
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const defaultInputs: CalculatorInputs = {
  grossSalary: "5000",
  monthsWorked: "12",
  dependents: "0",
  alimony: "0",
  useCustomAdvance: false,
  advancePaid: "",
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
          inputMode={currency ? "decimal" : "numeric"}
          min="0"
          step={currency ? "0.01" : "1"}
          value={value}
          onChange={event => onChange(event.target.value)}
          placeholder={currency ? "0,00" : "0"}
          className={`${inputClassName} ${currency ? "pl-12" : ""}`}
          aria-describedby={help ? `${id}-help` : undefined}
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

function exportThirteenthCSV(result: ThirteenthSalaryResult) {
  const rows: [string, number][] = [
    ["Salario bruto mensal", result.grossSalary],
    ["Decimo terceiro bruto", result.grossThirteenth],
    ["Primeira parcela", result.firstInstallment],
    ["Segunda parcela bruta", result.secondInstallmentGross],
    ["INSS", -result.inss.total],
    ["IRRF", -result.irrf.total],
    ["Pensao alimenticia", -result.alimony],
    ["Total de descontos", -result.totalDiscounts],
    ["Segunda parcela liquida", result.secondInstallmentNet],
    ["Decimo terceiro liquido", result.netThirteenth],
    ["FGTS - deposito patronal", result.fgts],
    ["Reducao do IRRF", result.irrf.reduction],
  ];

  const content = [
    `Ano;${payroll.year}`,
    `Meses considerados;${result.monthsWorked}`,
    "",
    "Descricao;Valor (R$)",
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

  link.download = `decimo-terceiro-${payroll.year}-renda-gps.csv`;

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

export default function ThirteenthSalaryCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<ThirteenthSalaryResult | null>(() =>
    calculateThirteenthSalary({
      grossSalary: 5000,
      monthsWorked: 12,
      dependents: 0,
      alimony: 0,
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
  // CALCULAR
  // ========================================

  function handleCalculate(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();

    try {
      if (inputs.grossSalary.trim() === "") {
        throw new Error("Informe o salário bruto.");
      }

      if (inputs.useCustomAdvance && inputs.advancePaid.trim() === "") {
        throw new Error("Informe o valor do adiantamento recebido.");
      }

      const calculation = calculateThirteenthSalary({
        grossSalary: roundMoney(Number(inputs.grossSalary)),

        monthsWorked: Number(inputs.monthsWorked),

        dependents: Number(inputs.dependents),

        alimony: roundMoney(Number(inputs.alimony)),

        advancePaid: inputs.useCustomAdvance
          ? roundMoney(Number(inputs.advancePaid))
          : undefined,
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
      monthsWorked: "12",
      dependents: "0",
      alimony: "0",
      useCustomAdvance: false,
      advancePaid: "",
    });

    setResult(null);
    setError("");
    setIsDirty(false);
  }

  // ========================================
  // DADOS DO GRÁFICO
  // ========================================

  const chartData =
    result && result.secondInstallmentNet >= 0
      ? [
          {
            name: "Primeira parcela",
            value: result.firstInstallment,
            color: "#059669",
          },
          {
            name: "Segunda parcela",
            value: result.secondInstallmentNet,
            color: "#6ee7b7",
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
            name: "Pensão alimentícia",
            value: result.alimony,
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
          label: "Décimo terceiro bruto",
          value: result.grossThirteenth,
        },
        {
          label: "INSS",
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
          label: "Total de descontos",
          value: -result.totalDiscounts,
        },
        {
          label: "Primeira parcela",
          value: result.firstInstallment,
        },
        {
          label: "Segunda parcela líquida",
          value: result.secondInstallmentNet,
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
            Simule o valor integral ou proporcional do seu décimo terceiro.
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
            id="thirteenth-gross-salary"
            label="Salário bruto mensal"
            value={inputs.grossSalary}
            onChange={value => updateInput("grossSalary", value)}
            help="Informe a remuneração mensal utilizada como base para o décimo terceiro."
          />

          {/* Meses trabalhados */}
          <div className="min-w-0">
            <label
              htmlFor="thirteenth-months"
              className="mb-2 block text-sm font-bold text-foreground"
            >
              Meses trabalhados no ano
            </label>

            <select
              id="thirteenth-months"
              value={inputs.monthsWorked}
              onChange={event =>
                updateInput("monthsWorked", event.target.value)
              }
              className={inputClassName}
              aria-describedby="thirteenth-months-help"
            >
              {Array.from({ length: 12 }, (_, index) => index + 1).map(
                month => (
                  <option key={month} value={month}>
                    {month} {month === 1 ? "mês" : "meses"}
                    {month === 12 ? " — Integral" : ""}
                  </option>
                )
              )}
            </select>

            <p
              id="thirteenth-months-help"
              className="mt-2 text-xs leading-relaxed text-muted"
            >
              Considere os meses que dão direito ao décimo terceiro, normalmente
              com pelo menos 15 dias de serviço.
            </p>
          </div>

          <NumberField
            id="thirteenth-dependents"
            label="Dependentes para IRRF"
            value={inputs.dependents}
            onChange={value => updateInput("dependents", value)}
            currency={false}
            help="Quantidade de dependentes elegíveis para dedução."
          />

          <NumberField
            id="thirteenth-alimony"
            label="Pensão alimentícia"
            value={inputs.alimony}
            onChange={value => updateInput("alimony", value)}
            help="Informe somente a pensão legalmente dedutível referente ao próprio décimo terceiro."
          />
        </div>

        {/* Adiantamento */}
        <div className="rounded-xl border border-border bg-background p-5">
          <label
            htmlFor="thirteenth-custom-advance"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="thirteenth-custom-advance"
              type="checkbox"
              checked={inputs.useCustomAdvance}
              onChange={event =>
                updateInput("useCustomAdvance", event.target.checked)
              }
              className="mt-1 size-5 shrink-0 accent-secondary"
            />

            <span>
              <span className="block text-sm font-bold text-foreground">
                Já recebi um adiantamento
              </span>

              <span className="mt-2 block text-xs leading-relaxed text-muted">
                Informe o valor bruto recebido para estimar o saldo da segunda
                parcela com maior precisão.
              </span>
            </span>
          </label>

          {inputs.useCustomAdvance && (
            <div className="mt-5">
              <NumberField
                id="thirteenth-advance-paid"
                label="Adiantamento recebido"
                value={inputs.advancePaid}
                onChange={value => updateInput("advancePaid", value)}
              />
            </div>
          )}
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
            Calcular décimo terceiro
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
              Os campos foram alterados. Calcule novamente para atualizar os
              resultados.
            </p>
          )}

          {result.secondInstallmentNet < 0 && (
            <p
              role="alert"
              className="rounded-xl border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
            >
              O adiantamento informado supera o saldo disponível após os
              descontos. O valor negativo representa um possível ajuste, que
              deverá ser conferido com o empregador.
            </p>
          )}

          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Resultado da simulação
            </h3>

            <p className="mt-2 text-sm text-muted">
              Décimo terceiro{" "}
              {result.monthsWorked === 12 ? "integral" : "proporcional"}{" "}
              considerando {result.monthsWorked}/12 avos.
            </p>
          </div>

          {/* =================================
              RESULTADO PRINCIPAL
          ================================= */}

          <div aria-live="polite" className="grid gap-4 md:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-primary p-6 text-white">
              <Wallet
                size={28}
                className="mb-5 text-emerald-200"
                aria-hidden="true"
              />

              <p className="text-sm text-emerald-100">
                Décimo terceiro líquido
              </p>

              <p className="mt-3 break-all text-2xl font-extrabold sm:text-3xl">
                {formatCurrency(result.netThirteenth)}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-background p-6">
              <Banknote
                size={28}
                className="mb-5 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm text-muted">Décimo terceiro bruto</p>

              <p className="mt-3 break-all text-2xl font-extrabold text-foreground sm:text-3xl">
                {formatCurrency(result.grossThirteenth)}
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
              PARCELAS
          ================================= */}

          <div className="grid gap-5 sm:grid-cols-2">
            {/* Primeira parcela */}
            <div className="rounded-2xl border border-border bg-surface p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                  <CalendarDays size={23} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-bold text-foreground">
                    Primeira parcela
                  </h4>

                  <p className="text-xs text-muted">Adiantamento</p>
                </div>
              </div>

              <p className="mt-6 break-all text-3xl font-extrabold text-secondary">
                {formatCurrency(result.firstInstallment)}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-muted">
                {result.customAdvance
                  ? "Valor informado pelo usuário."
                  : "Estimativa de 50% do décimo terceiro bruto."}
              </p>

              <div className="mt-5 border-t border-border pt-4">
                <p className="text-xs font-bold text-primary">
                  Prazo geral: até 30 de novembro
                </p>
              </div>
            </div>

            {/* Segunda parcela */}
            <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6">
              <div className="flex items-center gap-3">
                <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                  <CalendarDays size={23} aria-hidden="true" />
                </div>

                <div>
                  <h4 className="font-bold text-primary">Segunda parcela</h4>

                  <p className="text-xs text-muted">Após os descontos</p>
                </div>
              </div>

              <p
                className={`mt-6 break-all text-3xl font-extrabold ${
                  result.secondInstallmentNet < 0
                    ? "text-red-600"
                    : "text-secondary"
                }`}
              >
                {formatCurrency(result.secondInstallmentNet)}
              </p>

              <p className="mt-3 text-sm leading-relaxed text-slate-600">
                Saldo após o adiantamento, INSS, IRRF e pensão informada.
              </p>

              <div className="mt-5 border-t border-emerald-200 pt-4">
                <p className="text-xs font-bold text-primary">
                  Prazo geral: até 20 de dezembro
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              GRÁFICO
          ================================= */}

          {chartData.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <h4 className="text-lg font-extrabold text-foreground">
                Composição do décimo terceiro
              </h4>

              <p className="mt-2 text-sm text-muted">
                Entenda como o valor bruto é distribuído entre pagamentos e
                descontos.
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
                        (result.netThirteenth / result.grossThirteenth) *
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
                            className="size-3 shrink-0 rounded-full"
                            style={{
                              backgroundColor: item.color,
                            }}
                            aria-hidden="true"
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
                              (item.value / result.grossThirteenth) * 100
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
                  Demonstrativo do décimo terceiro
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Confira os valores calculados.
                </p>
              </div>

              <button
                type="button"
                disabled={isDirty}
                onClick={() => exportThirteenthCSV(result)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary transition-colors hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-72 text-left text-sm">
                <caption className="sr-only">
                  Demonstrativo estimado do décimo terceiro salário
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
                      Décimo terceiro líquido
                    </th>

                    <td className="whitespace-nowrap px-5 py-5 text-right text-lg font-extrabold text-secondary">
                      {formatCurrency(result.netThirteenth)}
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
            <summary className="cursor-pointer bg-background p-5 font-bold text-foreground hover:text-secondary sm:p-6">
              Entenda como os descontos foram calculados
            </summary>

            <div className="space-y-6 border-t border-border p-5 sm:p-6">
              <div>
                <h4 className="font-extrabold text-foreground">
                  Contribuição previdenciária
                </h4>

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

                          <td className="p-3 text-right">
                            {formatCurrency(item.contribution)}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>

                <p className="mt-4 text-xs text-muted">
                  O total é arredondado após a soma das contribuições de cada
                  faixa.
                </p>
              </div>

              <div className="border-t border-border pt-6">
                <h4 className="font-extrabold text-foreground">
                  Imposto de Renda
                </h4>

                <dl className="mt-4 divide-y divide-border">
                  {[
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
                      label: "Base de cálculo do IRRF",
                      value: formatCurrency(result.irrf.base),
                    },
                    {
                      label: "Imposto antes da redução",
                      value: formatCurrency(result.irrf.taxBeforeReduction),
                    },
                    {
                      label: `Redução do IRRF em ${payroll.year}`,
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
                  FGTS sobre o décimo terceiro
                </h4>

                <p className="mt-3 text-3xl font-extrabold text-secondary">
                  {formatCurrency(result.fgts)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Depósito patronal estimado considerando a alíquota padrão de
                  8%. Esse valor não é descontado do trabalhador.
                </p>
              </div>
            </div>
          </div>

          {/* =================================
              LIMITAÇÕES E FONTES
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
                  Simulação baseada nas tabelas de {payroll.year}, considerando
                  um único vínculo CLT, remuneração fixa e descontos
                  concentrados na quitação. Não contempla ajustes de remuneração
                  variável, rescisões, afastamentos, convenções coletivas ou
                  regimes especiais.
                </p>

                <div className="mt-4 flex flex-wrap gap-4">
                  <a
                    href={payroll.sources.inss}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                  >
                    Tabela oficial do INSS
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>

                  <a
                    href="https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/2026"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-xs font-bold text-secondary hover:underline"
                  >
                    Receita Federal
                    <ArrowUpRight size={14} aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
