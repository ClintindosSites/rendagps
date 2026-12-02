"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  Wallet,
  Receipt,
  PiggyBank,
  Info,
  Download,
  ChevronDown,
  ShieldCheck,
  ArrowUpRight,
} from "lucide-react";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import { payroll } from "@/data/payroll";

import { calculateNetSalary, formatCurrency, roundMoney } from "@/lib/payroll";

import type { NetSalaryResult } from "@/lib/payroll";

// ==========================================
// TIPAGENS
// ==========================================

interface CalculatorInputs {
  grossSalary: string;
  dependents: string;
  useTransport: boolean;
  transportCost: string;
  alimony: string;
  otherDiscounts: string;
}

// ==========================================
// CONFIGURAÇÕES
// ==========================================

const defaultInputs: CalculatorInputs = {
  grossSalary: "5000",
  dependents: "0",
  useTransport: false,
  transportCost: "300",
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
  step?: string;
}

function NumberField({
  id,
  label,
  value,
  onChange,
  help,
  currency = true,
  step = "0.01",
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
          step={step}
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
// EXPORTAÇÃO DO DEMONSTRATIVO
// ==========================================

function exportSalaryCSV(result: NetSalaryResult) {
  const rows: [string, number][] = [
    ["Salario bruto", result.grossSalary],
    ["INSS", -result.inss.total],
    ["IRRF", -result.irrf.total],
    ["Vale-transporte", -result.transport],
    ["Pensao alimenticia", -result.alimony],
    ["Outros descontos", -result.otherDiscounts],
    ["Total de descontos", -result.totalDiscounts],
    ["Salario liquido", result.netSalary],
    ["FGTS - deposito patronal", result.fgts],
    ["Reducao do IRRF", result.irrf.reduction],
  ];

  const content = [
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
  link.download = `salario-liquido-${payroll.year}-renda-gps.csv`;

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

export default function NetSalaryCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<NetSalaryResult | null>(() =>
    calculateNetSalary({
      grossSalary: 5000,
      dependents: 0,
      useTransport: false,
      transportCost: 0,
      alimony: 0,
      otherDiscounts: 0,
    })
  );

  const [error, setError] = useState("");
  const [isDirty, setIsDirty] = useState(false);

  const [showDetails, setShowDetails] = useState(false);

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
        throw new Error("Informe o valor do salário bruto.");
      }

      if (inputs.useTransport && inputs.transportCost.trim() === "") {
        throw new Error("Informe o custo mensal do vale-transporte.");
      }

      const calculation = calculateNetSalary({
        grossSalary: roundMoney(Number(inputs.grossSalary)),

        dependents: Number(inputs.dependents),

        useTransport: inputs.useTransport,

        transportCost: inputs.useTransport
          ? roundMoney(Number(inputs.transportCost))
          : 0,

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
  // LIMPAR FORMULÁRIO
  // ========================================

  function handleReset() {
    setInputs({
      grossSalary: "",
      dependents: "0",
      useTransport: false,
      transportCost: "",
      alimony: "0",
      otherDiscounts: "0",
    });

    setResult(null);
    setError("");
    setIsDirty(false);
    setShowDetails(false);
  }

  // ========================================
  // DADOS DO GRÁFICO
  // ========================================

  const chartData =
    result && result.netSalary >= 0
      ? [
          {
            name: "Salário líquido",
            value: result.netSalary,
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
            value: result.transport + result.alimony + result.otherDiscounts,
            color: "#ef4444",
          },
        ].filter(item => item.value > 0)
      : [];

  const salaryRows = result
    ? [
        {
          label: "Salário bruto",
          value: result.grossSalary,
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
          label: "Vale-transporte",
          value: -result.transport,
        },
        {
          label: "Pensão alimentícia",
          value: -result.alimony,
        },
        {
          label: "Outros descontos",
          value: -result.otherDiscounts,
        },
      ]
    : [];

  return (
    <div className="space-y-10">
      {/* =================================
          IDENTIFICAÇÃO
      ================================= */}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h3 className="text-lg font-extrabold text-foreground">
            Informe seus dados salariais
          </h3>

          <p className="mt-2 text-sm text-muted">
            Simulação mensal para trabalhador CLT.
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
            id="gross-salary"
            label="Salário bruto mensal"
            value={inputs.grossSalary}
            onChange={value => updateInput("grossSalary", value)}
            help="Salário mensal antes dos descontos. Nesta simulação, equivale ao salário básico tributável."
          />

          <NumberField
            id="salary-dependents"
            label="Dependentes para IRRF"
            value={inputs.dependents}
            onChange={value => updateInput("dependents", value)}
            currency={false}
            step="1"
            help={`Dedução legal de ${formatCurrency(
              payroll.dependentDeduction
            )} por dependente elegível.`}
          />

          <NumberField
            id="salary-alimony"
            label="Pensão alimentícia"
            value={inputs.alimony}
            onChange={value => updateInput("alimony", value)}
            help="Informe apenas pensão descontada na folha e legalmente dedutível do IRRF."
          />

          <NumberField
            id="salary-other-discounts"
            label="Outros descontos"
            value={inputs.otherDiscounts}
            onChange={value => updateInput("otherDiscounts", value)}
            help="Plano de saúde, alimentação e outros descontos sem dedução mensal de IRRF nesta simulação."
          />
        </div>

        {/* Vale-transporte */}
        <div className="rounded-xl border border-border bg-background p-5">
          <label
            htmlFor="salary-use-transport"
            className="flex cursor-pointer items-start gap-3"
          >
            <input
              id="salary-use-transport"
              type="checkbox"
              checked={inputs.useTransport}
              onChange={event =>
                updateInput("useTransport", event.target.checked)
              }
              className="mt-1 size-5 shrink-0 accent-secondary"
            />

            <span>
              <span className="block text-sm font-bold text-foreground">
                Utilizo vale-transporte
              </span>

              <span className="mt-2 block text-xs leading-relaxed text-muted">
                Desconto de até 6% do salário básico, limitado ao custo mensal
                do benefício.
              </span>
            </span>
          </label>

          {inputs.useTransport && (
            <div className="mt-5">
              <NumberField
                id="salary-transport-cost"
                label="Custo mensal do vale-transporte"
                value={inputs.transportCost}
                onChange={value => updateInput("transportCost", value)}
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
            Calcular salário líquido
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

          {result.netSalary < 0 && (
            <p
              role="alert"
              className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-700"
            >
              Os descontos informados ultrapassam o salário bruto. Revise os
              valores.
            </p>
          )}

          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Resultado da simulação
            </h3>

            <p className="mt-2 text-sm text-muted">
              Demonstrativo mensal estimado com as tabelas de {payroll.year}.
            </p>
          </div>

          {/* Cards */}
          <div aria-live="polite" className="grid gap-4 md:grid-cols-3">
            <div className="min-w-0 rounded-2xl bg-primary p-6 text-white">
              <Wallet
                size={28}
                className="mb-5 text-emerald-200"
                aria-hidden="true"
              />

              <p className="text-sm text-emerald-100">Salário líquido</p>

              <p className="mt-3 break-all text-2xl font-extrabold sm:text-3xl">
                {formatCurrency(result.netSalary)}
              </p>
            </div>

            <div className="min-w-0 rounded-2xl border border-border bg-background p-6">
              <Receipt
                size={28}
                className="mb-5 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm text-muted">Salário bruto</p>

              <p className="mt-3 break-all text-2xl font-extrabold text-foreground sm:text-3xl">
                {formatCurrency(result.grossSalary)}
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
              GRÁFICO
          ================================= */}

          {chartData.length > 0 && (
            <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
              <h4 className="text-lg font-extrabold text-foreground">
                Composição do seu salário
              </h4>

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
                      {((result.netSalary / result.grossSalary) * 100).toFixed(
                        1
                      )}
                      %
                    </p>

                    <p className="mt-1 text-xs text-muted">Salário líquido</p>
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
                              (item.value / result.grossSalary) * 100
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
              DEMONSTRATIVO SALARIAL
          ================================= */}

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h4 className="text-lg font-extrabold text-foreground">
                  Demonstrativo salarial
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Confira os descontos calculados.
                </p>
              </div>

              <button
                type="button"
                disabled={isDirty}
                onClick={() => exportSalaryCSV(result)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-72 text-left text-sm">
                <caption className="sr-only">
                  Demonstrativo estimado de salário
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
                  {salaryRows.map(item => (
                    <tr key={item.label} className="even:bg-background">
                      <th
                        scope="row"
                        className="px-5 py-4 text-sm font-medium text-foreground"
                      >
                        {item.label}
                      </th>

                      <td
                        className={`whitespace-nowrap px-5 py-4 text-right font-bold ${
                          item.value < 0 ? "text-red-600" : "text-foreground"
                        }`}
                      >
                        {formatCurrency(item.value)}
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
                      Salário líquido
                    </th>

                    <td className="whitespace-nowrap px-5 py-5 text-right text-lg font-extrabold text-secondary">
                      {formatCurrency(result.netSalary)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* =================================
              DETALHES TRIBUTÁRIOS
          ================================= */}

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <button
              type="button"
              aria-expanded={showDetails}
              aria-controls="salary-tax-details"
              onClick={() => setShowDetails(previous => !previous)}
              className="flex w-full cursor-pointer items-center justify-between gap-4 bg-background p-5 text-left font-bold text-foreground hover:text-secondary sm:p-6"
            >
              Entenda como os descontos foram calculados
              <ChevronDown
                size={21}
                aria-hidden="true"
                className={`shrink-0 text-secondary transition-transform ${
                  showDetails ? "rotate-180" : ""
                }`}
              />
            </button>

            <div id="salary-tax-details" hidden={!showDetails}>
              <div className="space-y-8 border-t border-border p-5 sm:p-6">
                {/* Detalhamento INSS */}
                <div>
                  <h4 className="font-extrabold text-foreground">
                    Cálculo progressivo do INSS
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

                            <td className="whitespace-nowrap p-3 text-right">
                              {formatCurrency(item.contribution)}
                            </td>
                          </tr>
                        ))}
                      </tbody>

                      <tfoot>
                        <tr className="border-t border-border font-bold text-primary">
                          <th scope="row" colSpan={2} className="p-3 text-left">
                            INSS total
                          </th>

                          <td className="p-3 text-right">
                            {formatCurrency(result.inss.total)}
                          </td>
                        </tr>
                      </tfoot>
                    </table>
                  </div>

                  <p className="mt-3 text-xs text-muted">
                    Os valores de cada faixa são exibidos arredondados. O total
                    é arredondado após a soma.
                  </p>
                </div>

                {/* Detalhamento IRRF */}
                <div className="border-t border-border pt-6">
                  <h4 className="font-extrabold text-foreground">
                    Cálculo do IRRF
                  </h4>

                  <dl className="mt-4 divide-y divide-border">
                    {[
                      {
                        label: "Deduções legais",
                        value: formatCurrency(result.irrf.legalDeduction),
                      },
                      {
                        label: "Desconto simplificado",
                        value: formatCurrency(result.irrf.simplifiedDeduction),
                      },
                      {
                        label: "Método utilizado",
                        value:
                          result.irrf.deductionMethod === "simplified"
                            ? "Simplificado"
                            : "Deduções legais",
                      },
                      {
                        label: "Base de cálculo",
                        value: formatCurrency(result.irrf.base),
                      },
                      {
                        label: "Alíquota da tabela",
                        value: `${(result.irrf.rate * 100).toLocaleString(
                          "pt-BR"
                        )}%`,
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
            </div>
          </div>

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
                  Depósito mensal estimado de FGTS
                </h4>

                <p className="mt-2 text-3xl font-extrabold text-secondary">
                  {formatCurrency(result.fgts)}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Considerando a alíquota padrão de 8% para empregado CLT
                  convencional. O FGTS é depositado pelo empregador e não é
                  descontado do salário líquido.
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
                  Esta simulação considera um único vínculo CLT, remuneração
                  mensal integralmente tributável e tabelas de {payroll.year}.
                  Não contempla salário-família, múltiplos vínculos, regimes
                  especiais, adiantamentos, verbas isentas ou particularidades
                  de convenções coletivas.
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
                    href={payroll.sources.irrf}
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
