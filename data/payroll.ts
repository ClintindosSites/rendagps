export const payroll2026 = {
  year: 2026,

  minimumWage: 1621,

  inssCeiling: 8475.55,

  dependentDeduction: 189.59,

  simplifiedDeduction: 607.2,

  transportRate: 0.06,

  fgtsRate: 0.08,

  inssBrackets: [
    { limit: 1621, rate: 0.075 },
    { limit: 2902.84, rate: 0.09 },
    { limit: 4354.27, rate: 0.12 },
    { limit: 8475.55, rate: 0.14 },
  ],

  irrfBrackets: [
    {
      limit: 2428.8,
      rate: 0,
      deduction: 0,
    },
    {
      limit: 2826.65,
      rate: 0.075,
      deduction: 182.16,
    },
    {
      limit: 3751.05,
      rate: 0.15,
      deduction: 394.16,
    },
    {
      limit: 4664.68,
      rate: 0.225,
      deduction: 675.49,
    },
    {
      limit: Infinity,
      rate: 0.275,
      deduction: 908.73,
    },
  ],

  irrfReduction: {
    fullExemptionLimit: 5000,
    partialReductionLimit: 7350,
    maximumReduction: 312.89,
    coefficient: 0.133145,
    fixedReduction: 978.62,
  },

  sources: {
    inss: "https://www.gov.br/inss/pt-br/direitos-e-deveres/inscricao-e-contribuicao/tabela-de-contribuicao-mensal/",

    irrf: "https://www.gov.br/receitafederal/pt-br/assuntos/meu-imposto-de-renda/tabelas/exemplos-de-aplicacao-da-lei-15-270-2025",

    legislation:
      "https://www.planalto.gov.br/ccivil_03/leis/l9250compilado.htm",
  },
};

export const payroll = payroll2026;
