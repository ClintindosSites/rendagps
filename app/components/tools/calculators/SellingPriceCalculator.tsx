"use client";

import { useState } from "react";
import type { FormEvent } from "react";

import {
  Calculator,
  RotateCcw,
  ShoppingCart,
  Wallet,
  TrendingUp,
  Package,
  Receipt,
  Download,
  Info,
  Target,
  ChartNoAxesCombined,
  ChevronDown,
} from "lucide-react";

import { PieChart, Pie, Cell, Tooltip, ResponsiveContainer } from "recharts";

import {
  calculateSellingPrice,
  formatCurrency,
  formatPercentage,
} from "@/lib/selling-price";

import type { SellingPriceResult } from "@/lib/selling-price";

// ==========================================
// TIPAGENS
// ==========================================

interface CalculatorInputs {
  productCost: string;
  monthlyFixedCosts: string;
  monthlySales: string;
  variableCosts: string;
  taxRate: string;
  cardRate: string;
  commissionRate: string;
  profitMargin: string;
}

const defaultInputs: CalculatorInputs = {
  productCost: "50",
  monthlyFixedCosts: "1000",
  monthlySales: "100",
  variableCosts: "5",
  taxRate: "6",
  cardRate: "3",
  commissionRate: "5",
  profitMargin: "30",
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
  type?: "currency" | "percentage" | "integer";
}

function NumberField({
  id,
  label,
  value,
  onChange,
  help,
  type = "currency",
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
        {type === "currency" && (
          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
            R$
          </span>
        )}

        <input
          id={id}
          type="number"
          min="0"
          step={type === "integer" ? "1" : "0.01"}
          inputMode={type === "integer" ? "numeric" : "decimal"}
          value={value}
          onChange={event => onChange(event.target.value)}
          aria-describedby={help ? `${id}-help` : undefined}
          placeholder="0"
          className={`${inputClassName} ${type === "currency" ? "pl-12" : ""} ${
            type === "percentage" ? "pr-12" : ""
          }`}
        />

        {type === "percentage" && (
          <span className="pointer-events-none absolute right-4 top-1/2 -translate-y-1/2 text-sm font-semibold text-muted">
            %
          </span>
        )}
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

function exportSellingPriceCSV(result: SellingPriceResult) {
  const rows: [string, number][] = [
    ["Custo do produto", result.productCost],
    ["Custos fixos por unidade", result.fixedCostPerUnit],
    ["Custos variáveis", result.variableCosts],
    ["Custo total por unidade", result.totalCost],
    ["Impostos", result.taxAmount],
    ["Taxas de cartão", result.cardAmount],
    ["Comissões", result.commissionAmount],
    ["Total de taxas", result.totalFees],
    ["Preço mínimo", result.minimumPrice],
    ["Preço de venda", result.sellingPrice],
    ["Lucro por unidade", result.netProfit],
    ["Faturamento mensal", result.monthlyRevenue],
    ["Custos mensais", result.monthlyTotalCosts],
    ["Taxas mensais", result.monthlyFees],
    ["Lucro mensal", result.monthlyProfit],
  ];

  const content = [
    "Simulação de preço de venda - Renda GPS",
    `Vendas mensais;${result.monthlySales}`,
    `Margem desejada (%);${result.profitMargin.toFixed(2).replace(".", ",")}`,
    `Margem efetiva (%);${result.actualMargin.toFixed(2).replace(".", ",")}`,
    `Markup;${result.markup.toFixed(4).replace(".", ",")}`,
    `Ponto de equilíbrio (unidades);${result.breakEvenUnits ?? "Não atingível"}`,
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
  link.download = "precificacao-renda-gps.csv";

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

export default function SellingPriceCalculator() {
  const [inputs, setInputs] = useState<CalculatorInputs>(defaultInputs);

  const [result, setResult] = useState<SellingPriceResult | null>(() =>
    calculateSellingPrice({
      productCost: 50,
      monthlyFixedCosts: 1000,
      monthlySales: 100,
      variableCosts: 5,
      taxRate: 6,
      cardRate: 3,
      commissionRate: 5,
      profitMargin: 30,
    })
  );

  const [error, setError] = useState("");
  const [isDirty, setIsDirty] = useState(false);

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
          "Preencha todos os campos. Utilize zero quando não houver determinado custo ou taxa."
        );
      }

      const calculation = calculateSellingPrice({
        productCost: Number(inputs.productCost),
        monthlyFixedCosts: Number(inputs.monthlyFixedCosts),
        monthlySales: Number(inputs.monthlySales),
        variableCosts: Number(inputs.variableCosts),
        taxRate: Number(inputs.taxRate),
        cardRate: Number(inputs.cardRate),
        commissionRate: Number(inputs.commissionRate),
        profitMargin: Number(inputs.profitMargin),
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
      productCost: "",
      monthlyFixedCosts: "0",
      monthlySales: "100",
      variableCosts: "0",
      taxRate: "0",
      cardRate: "0",
      commissionRate: "0",
      profitMargin: "30",
    });

    setResult(null);
    setError("");
    setIsDirty(false);
  }

  // ========================================
  // GRÁFICO
  // ========================================

  const chartData = result
    ? [
        {
          name: "Custo do produto",
          value: result.productCost,
          color: "#64748b",
        },
        {
          name: "Custos fixos",
          value: result.fixedCostPerUnit,
          color: "#94a3b8",
        },
        {
          name: "Custos variáveis",
          value: result.variableCosts,
          color: "#cbd5e1",
        },
        {
          name: "Impostos",
          value: result.taxAmount,
          color: "#f59e0b",
        },
        {
          name: "Taxas de cartão",
          value: result.cardAmount,
          color: "#fb923c",
        },
        {
          name: "Comissões",
          value: result.commissionAmount,
          color: "#ef4444",
        },
        {
          name: "Lucro estimado",
          value: result.netProfit,
          color: "#059669",
        },
      ].filter(item => item.value > 0)
    : [];

  // ========================================
  // DEMONSTRATIVO
  // ========================================

  const statementRows = result
    ? [
        {
          label: "Custo de aquisição ou produção",
          value: result.productCost,
        },
        {
          label: "Custos fixos por unidade",
          value: result.fixedCostPerUnit,
        },
        {
          label: "Outros custos variáveis",
          value: result.variableCosts,
        },
        {
          label: "Custo total por unidade",
          value: result.totalCost,
        },
        {
          label: `Impostos (${result.taxRate}%)`,
          value: result.taxAmount,
        },
        {
          label: `Taxas de cartão (${result.cardRate}%)`,
          value: result.cardAmount,
        },
        {
          label: `Comissões (${result.commissionRate}%)`,
          value: result.commissionAmount,
        },
        {
          label: "Total de taxas",
          value: result.totalFees,
        },
        {
          label: "Preço mínimo sem lucro",
          value: result.minimumPrice,
        },
        {
          label: "Lucro estimado por unidade",
          value: result.netProfit,
        },
      ]
    : [];

  return (
    <div className="space-y-10">
      {/* IDENTIFICAÇÃO */}

      <div>
        <h3 className="text-lg font-extrabold text-foreground">
          Informe os custos do seu negócio
        </h3>

        <p className="mt-2 text-sm leading-relaxed text-muted">
          Descubra quanto cobrar pelos seus produtos ou serviços considerando
          despesas, taxas e margem de lucro.
        </p>
      </div>

      {/* FORMULÁRIO */}

      <form onSubmit={handleCalculate} noValidate className="space-y-8">
        {/* CUSTOS */}

        <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <Package size={23} aria-hidden="true" />
            </div>

            <div>
              <h4 className="font-extrabold text-foreground">
                Custos do negócio
              </h4>

              <p className="mt-1 text-xs text-muted">
                Informe quanto custa vender.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-2">
            <NumberField
              id="selling-product-cost"
              label="Custo do produto"
              value={inputs.productCost}
              onChange={value => updateInput("productCost", value)}
              help="Valor de aquisição ou produção de uma unidade."
            />

            <NumberField
              id="selling-fixed-costs"
              label="Custos fixos mensais"
              value={inputs.monthlyFixedCosts}
              onChange={value => updateInput("monthlyFixedCosts", value)}
              help="Aluguel, internet, sistemas, salários e outras despesas atribuídas a este produto."
            />

            <NumberField
              id="selling-monthly-sales"
              label="Vendas previstas por mês"
              value={inputs.monthlySales}
              onChange={value => updateInput("monthlySales", value)}
              type="integer"
              help="Quantidade estimada de unidades vendidas mensalmente."
            />

            <NumberField
              id="selling-variable-costs"
              label="Outros custos por unidade"
              value={inputs.variableCosts}
              onChange={value => updateInput("variableCosts", value)}
              help="Embalagens, frete pago pelo vendedor e outras despesas unitárias."
            />
          </div>
        </div>

        {/* TAXAS */}

        <div className="rounded-2xl border border-border bg-background p-5 sm:p-6">
          <div className="mb-6 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-amber-100 text-amber-600">
              <Receipt size={23} aria-hidden="true" />
            </div>

            <div>
              <h4 className="font-extrabold text-foreground">
                Impostos e taxas
              </h4>

              <p className="mt-1 text-xs text-muted">
                Percentuais incidentes sobre o preço de venda.
              </p>
            </div>
          </div>

          <div className="grid gap-6 sm:grid-cols-3">
            <NumberField
              id="selling-tax-rate"
              label="Impostos"
              value={inputs.taxRate}
              onChange={value => updateInput("taxRate", value)}
              type="percentage"
              help="Alíquota efetiva aplicável à venda."
            />

            <NumberField
              id="selling-card-rate"
              label="Taxas de cartão"
              value={inputs.cardRate}
              onChange={value => updateInput("cardRate", value)}
              type="percentage"
              help="Taxa da operadora ou intermediador."
            />

            <NumberField
              id="selling-commission"
              label="Comissões"
              value={inputs.commissionRate}
              onChange={value => updateInput("commissionRate", value)}
              type="percentage"
              help="Comissões de vendedores ou marketplaces."
            />
          </div>
        </div>

        {/* MARGEM */}

        <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-5 sm:p-6">
          <div className="mb-5 flex items-center gap-3">
            <div className="flex size-11 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
              <TrendingUp size={23} aria-hidden="true" />
            </div>

            <div>
              <h4 className="font-extrabold text-primary">
                Margem de lucro desejada
              </h4>

              <p className="mt-1 text-xs text-slate-600">
                Defina quanto deseja lucrar sobre o preço final.
              </p>
            </div>
          </div>

          <NumberField
            id="selling-profit-margin"
            label="Margem de lucro"
            value={inputs.profitMargin}
            onChange={value => updateInput("profitMargin", value)}
            type="percentage"
          />

          <div className="mt-4 flex flex-wrap gap-2">
            {[10, 15, 20, 25, 30, 40, 50].map(margin => (
              <button
                key={margin}
                type="button"
                aria-pressed={Number(inputs.profitMargin) === margin}
                onClick={() => updateInput("profitMargin", String(margin))}
                className={`cursor-pointer rounded-lg border px-4 py-2 text-xs font-bold transition-colors ${
                  Number(inputs.profitMargin) === margin
                    ? "border-secondary bg-secondary text-white"
                    : "border-emerald-200 bg-white text-primary hover:border-secondary"
                }`}
              >
                {margin}%
              </button>
            ))}
          </div>
        </div>

        {/* ERROS */}

        {error && (
          <div
            role="alert"
            className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm font-medium text-red-700"
          >
            {error}
          </div>
        )}

        {/* BOTÕES */}

        <div className="flex flex-col gap-3 sm:flex-row">
          <button
            type="submit"
            className="inline-flex min-h-12 flex-1 cursor-pointer items-center justify-center gap-3 rounded-xl bg-secondary px-6 py-4 text-sm font-bold text-white shadow-sm transition-colors hover:bg-primary"
          >
            <Calculator size={20} aria-hidden="true" />
            Calcular preço de venda
          </button>

          <button
            type="button"
            onClick={handleReset}
            className="inline-flex min-h-12 cursor-pointer items-center justify-center gap-3 rounded-xl border border-border bg-surface px-8 py-4 text-sm font-bold text-foreground hover:border-secondary hover:text-secondary"
          >
            <RotateCcw size={18} aria-hidden="true" />
            Limpar
          </button>
        </div>
      </form>

      {/* RESULTADOS */}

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

          <div>
            <h3 className="text-xl font-extrabold text-foreground sm:text-2xl">
              Resultado da precificação
            </h3>

            <p className="mt-2 text-sm text-muted">
              Confira o preço calculado para alcançar a margem de lucro
              desejada.
            </p>
          </div>

          {/* PREÇO PRINCIPAL */}

          <div
            aria-live="polite"
            className="rounded-2xl bg-primary p-6 text-white sm:p-8"
          >
            <ShoppingCart
              size={32}
              className="mb-5 text-emerald-200"
              aria-hidden="true"
            />

            <p className="text-sm font-medium text-emerald-100">
              Preço de venda sugerido
            </p>

            <p className="mt-3 break-all text-4xl font-extrabold sm:text-5xl">
              {formatCurrency(result.sellingPrice)}
            </p>

            <div className="mt-6 grid gap-4 border-t border-white/20 pt-6 sm:grid-cols-2">
              <div>
                <p className="text-xs text-emerald-100">Lucro por unidade</p>

                <p className="mt-2 text-xl font-extrabold">
                  {formatCurrency(result.netProfit)}
                </p>
              </div>

              <div>
                <p className="text-xs text-emerald-100">Margem efetiva</p>

                <p className="mt-2 text-xl font-extrabold">
                  {formatPercentage(result.actualMargin)}
                </p>
              </div>
            </div>
          </div>

          {/* INDICADORES */}

          <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {[
              {
                label: "Preço mínimo",
                value: formatCurrency(result.minimumPrice),
                description:
                  "Preço estimado para cobrir os custos, sem margem de lucro.",
                icon: Target,
              },
              {
                label: "Custo por unidade",
                value: formatCurrency(result.totalCost),
                description: "Custos de aquisição, variáveis e fixos rateados.",
                icon: Package,
              },
              {
                label: "Markup multiplicador",
                value: `${result.markup.toLocaleString("pt-BR", {
                  maximumFractionDigits: 2,
                })}x`,
                description: `Acréscimo de ${formatPercentage(result.markupPercentage)} sobre o custo.`,
                icon: TrendingUp,
              },
            ].map(item => (
              <div
                key={item.label}
                className="min-w-0 rounded-2xl border border-border bg-background p-6"
              >
                <item.icon
                  size={25}
                  className="mb-5 text-secondary"
                  aria-hidden="true"
                />

                <p className="text-sm text-muted">{item.label}</p>

                <p className="mt-3 break-all text-2xl font-extrabold text-primary">
                  {item.value}
                </p>

                <p className="mt-3 text-xs leading-relaxed text-muted">
                  {item.description}
                </p>
              </div>
            ))}
          </div>

          {/* GRÁFICO */}

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
            <h4 className="text-lg font-extrabold text-foreground">
              Composição do preço de venda
            </h4>

            <p className="mt-2 text-sm text-muted">
              Entenda para onde vai cada parte do valor recebido pela venda.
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
                    {formatPercentage(result.actualMargin)}
                  </p>

                  <p className="mt-1 text-xs text-muted">Margem de lucro</p>
                </div>
              </div>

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

                        <span className="text-sm text-muted">{item.name}</span>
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
                          width: `${(item.value / result.sellingPrice) * 100}%`,
                        }}
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* PROJEÇÃO MENSAL */}

          <div className="rounded-2xl border border-border bg-surface p-5 sm:p-8">
            <div className="flex items-center gap-3">
              <ChartNoAxesCombined
                size={26}
                className="text-secondary"
                aria-hidden="true"
              />

              <h4 className="text-lg font-extrabold text-foreground">
                Projeção financeira mensal
              </h4>
            </div>

            <p className="mt-3 text-sm text-muted">
              Considerando {result.monthlySales.toLocaleString("pt-BR")}{" "}
              unidades vendidas por mês.
            </p>

            <div className="mt-6 grid gap-4 sm:grid-cols-2">
              {[
                {
                  label: "Faturamento estimado",
                  value: result.monthlyRevenue,
                },
                {
                  label: "Custos mensais",
                  value: result.monthlyTotalCosts,
                },
                {
                  label: "Impostos e taxas mensais",
                  value: result.monthlyFees,
                },
                {
                  label: "Lucro mensal estimado",
                  value: result.monthlyProfit,
                },
              ].map((item, index) => (
                <div
                  key={item.label}
                  className={`min-w-0 rounded-xl border p-5 ${
                    index === 3
                      ? "border-emerald-200 bg-emerald-50"
                      : "border-border bg-background"
                  }`}
                >
                  <p className="text-sm text-muted">{item.label}</p>

                  <p
                    className={`mt-3 break-all text-2xl font-extrabold ${
                      index === 3 ? "text-secondary" : "text-foreground"
                    }`}
                  >
                    {formatCurrency(item.value)}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* PONTO DE EQUILÍBRIO */}

          <div className="rounded-2xl border border-emerald-200 bg-emerald-50 p-6 sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex size-12 shrink-0 items-center justify-center rounded-xl bg-emerald-100 text-secondary">
                <Target size={27} aria-hidden="true" />
              </div>

              <div>
                <h4 className="font-extrabold text-primary">
                  Ponto de equilíbrio mensal
                </h4>

                <p className="mt-3 text-3xl font-extrabold text-secondary">
                  {result.breakEvenUnits === null
                    ? "Não atingível"
                    : `${result.breakEvenUnits.toLocaleString("pt-BR")} vendas`}
                </p>

                <p className="mt-3 text-sm leading-relaxed text-slate-600">
                  Quantidade mínima estimada de unidades que precisam ser
                  vendidas para cobrir os custos fixos, considerando o preço e a
                  margem de contribuição calculados.
                </p>
              </div>
            </div>
          </div>

          {/* DEMONSTRATIVO */}

          <div className="overflow-hidden rounded-2xl border border-border bg-surface">
            <div className="flex flex-col gap-4 p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
              <div>
                <h4 className="text-lg font-extrabold text-foreground">
                  Demonstrativo de precificação
                </h4>

                <p className="mt-2 text-sm text-muted">
                  Confira todos os valores por unidade.
                </p>
              </div>

              <button
                type="button"
                disabled={isDirty}
                onClick={() => exportSellingPriceCSV(result)}
                className="inline-flex cursor-pointer items-center justify-center gap-2 rounded-xl border border-border px-4 py-3 text-sm font-bold text-secondary hover:border-secondary hover:bg-emerald-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                <Download size={18} aria-hidden="true" />
                Exportar CSV
              </button>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full min-w-72 text-left text-sm">
                <caption className="sr-only">
                  Demonstrativo de preço de venda por unidade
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

                      <td className="whitespace-nowrap px-5 py-4 text-right font-bold text-foreground">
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
                      Preço de venda sugerido
                    </th>

                    <td className="whitespace-nowrap px-5 py-5 text-right text-lg font-extrabold text-secondary">
                      {formatCurrency(result.sellingPrice)}
                    </td>
                  </tr>
                </tfoot>
              </table>
            </div>
          </div>

          {/* MEMÓRIA DE CÁLCULO */}

          <details className="group overflow-hidden rounded-2xl border border-border bg-surface">
            <summary className="flex cursor-pointer list-none items-center justify-between gap-4 bg-background p-5 font-bold text-foreground hover:text-secondary [&::-webkit-details-marker]:hidden">
              Entenda como o preço foi calculado
              <ChevronDown
                size={20}
                className="shrink-0 text-secondary transition-transform group-open:rotate-180"
                aria-hidden="true"
              />
            </summary>

            <div className="space-y-6 border-t border-border p-5 sm:p-6">
              {[
                {
                  title: "1. Rateio dos custos fixos",
                  formula: `${formatCurrency(result.monthlyFixedCosts)} ÷ ${result.monthlySales}`,
                  value: formatCurrency(result.fixedCostPerUnit),
                },
                {
                  title: "2. Custo total por unidade",
                  formula: `${formatCurrency(result.productCost)} + ${formatCurrency(result.fixedCostPerUnit)} + ${formatCurrency(result.variableCosts)}`,
                  value: formatCurrency(result.totalCost),
                },
                {
                  title: "3. Preço mínimo",
                  formula: "Custo total ÷ (1 − taxas / 100)",
                  value: formatCurrency(result.minimumPrice),
                },
                {
                  title: "4. Preço de venda",
                  formula: "Custo total ÷ (1 − (taxas + margem) / 100)",
                  value: formatCurrency(result.sellingPrice),
                },
                {
                  title: "5. Lucro por unidade",
                  formula: "Preço de venda − custos − taxas",
                  value: formatCurrency(result.netProfit),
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

          {/* ORIENTAÇÃO */}

          <div className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-start gap-3">
              <Wallet
                size={23}
                className="mt-0.5 shrink-0 text-secondary"
                aria-hidden="true"
              />

              <div>
                <h4 className="font-bold text-foreground">
                  Não confunda margem de lucro com markup
                </h4>

                <p className="mt-2 text-sm leading-relaxed text-muted">
                  A margem de lucro representa o percentual de lucro sobre o
                  preço final. Já o markup representa o multiplicador aplicado
                  ao custo do produto.
                </p>
              </div>
            </div>
          </div>

          {/* LIMITAÇÕES */}

          <div className="rounded-xl border border-border bg-background p-5">
            <div className="flex items-start gap-3">
              <Info
                size={21}
                className="mt-0.5 shrink-0 text-secondary"
                aria-hidden="true"
              />

              <p className="text-sm leading-relaxed text-muted">
                Esta simulação considera os custos e percentuais informados pelo
                usuário. Os impostos não são calculados automaticamente conforme
                o regime tributário. As projeções dependem do volume real de
                vendas e da correta identificação dos custos. Pequenas
                diferenças podem ocorrer devido ao arredondamento monetário.
              </p>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
