import type { ToolContent } from "@/types/tool-content";

// ==========================================
// CONTEÚDOS DAS FERRAMENTAS
// ==========================================

export const toolContents: ToolContent[] = [
  {
    slug: "calculadora-de-juros-compostos",

    instructionsTitle: "Como utilizar a calculadora de juros compostos?",

    introduction: [
      "A calculadora de juros compostos do Renda GPS permite simular a evolução de um investimento ao longo do tempo, considerando um valor inicial, aportes periódicos e uma taxa de juros constante.",

      "Com essa ferramenta, você pode comparar diferentes cenários, compreender o impacto dos juros sobre o capital acumulado e planejar seus objetivos financeiros de maneira mais consciente.",
    ],

    steps: [
      "Informe o valor inicial que deseja investir.",

      "Digite o valor que pretende investir mensalmente. Caso não pretenda realizar aportes adicionais, informe zero.",

      "Informe a taxa de juros estimada e selecione sua periodicidade, mensal ou anual.",

      "Defina o período durante o qual pretende manter o investimento.",

      "Clique no botão calcular para visualizar o patrimônio acumulado, o capital investido e os rendimentos estimados.",

      "Altere os valores para comparar diferentes cenários de investimento.",
    ],

    sections: [
      {
        title: "O que são juros compostos?",

        paragraphs: [
          "Juros compostos são uma forma de cálculo em que os juros de cada período incidem sobre o capital acumulado, incluindo os rendimentos dos períodos anteriores.",

          "Esse mecanismo é popularmente conhecido como juros sobre juros. Quando a taxa é positiva e os rendimentos permanecem aplicados, o crescimento do patrimônio pode se acelerar ao longo do tempo.",

          "Os juros compostos estão presentes em diferentes aplicações financeiras, financiamentos, empréstimos e outras operações que envolvem a evolução do dinheiro ao longo do tempo.",
        ],
      },

      {
        title: "Qual é a diferença entre juros simples e juros compostos?",

        paragraphs: [
          "Nos juros simples, os rendimentos são calculados exclusivamente sobre o capital inicial. Dessa forma, considerando uma taxa constante, o crescimento ocorre de maneira linear.",

          "Nos juros compostos, os rendimentos são calculados sobre o saldo acumulado. Isso significa que os juros obtidos anteriormente também participam dos cálculos seguintes.",

          "Em períodos mais longos, essa diferença pode representar um impacto significativo no valor final de uma aplicação ou dívida.",
        ],
      },

      {
        title: "Quais fatores influenciam os juros compostos?",

        paragraphs: [
          "O resultado de uma simulação de juros compostos depende principalmente de quatro fatores:",
        ],

        items: [
          "Capital inicial: valor disponível no início do investimento.",

          "Aportes periódicos: valores adicionais investidos durante o período.",

          "Taxa de juros: percentual utilizado para calcular os rendimentos.",

          "Tempo de investimento: quantidade de períodos durante os quais o capital permanece aplicado.",
        ],
      },

      {
        title: "Por que o tempo é importante nos investimentos?",

        paragraphs: [
          "O tempo permite que os rendimentos acumulados participem de novos ciclos de capitalização. Em uma simulação com taxa positiva e constante, períodos mais longos ampliam o efeito dos juros compostos.",

          "Além disso, realizar aportes periódicos pode contribuir para o crescimento do patrimônio, mesmo quando o valor inicial é relativamente pequeno.",

          "Entretanto, investimentos reais podem apresentar oscilações, riscos, custos e tributação que alteram os resultados projetados.",
        ],
      },

      {
        title: "Como utilizar os juros compostos no planejamento financeiro?",

        paragraphs: [
          "Simulações de juros compostos podem ajudar na definição de metas financeiras de curto, médio e longo prazo.",

          "Ao comparar diferentes valores de aportes, taxas e períodos, você consegue visualizar como cada variável influencia o patrimônio projetado.",
        ],

        items: [
          "Planejamento da aposentadoria.",
          "Formação de patrimônio.",
          "Planejamento de objetivos financeiros.",
          "Comparação de cenários de investimento.",
          "Estimativa de crescimento de aplicações financeiras.",
        ],
      },
    ],

    formulas: [
      {
        title: "Fórmula dos juros compostos",

        expression: "M = C × (1 + i)ᵗ",

        description:
          "Essa fórmula calcula o montante acumulado considerando um investimento inicial, uma taxa constante e sem aportes adicionais.",

        variables: [
          {
            symbol: "M",
            description: "Montante acumulado.",
          },
          {
            symbol: "C",
            description: "Capital inicial.",
          },
          {
            symbol: "i",
            description: "Taxa de juros por período em formato decimal.",
          },
          {
            symbol: "t",
            description: "Quantidade de períodos de capitalização.",
          },
        ],
      },

      {
        title: "Fórmula dos juros compostos com aportes mensais",

        expression: "M = C × (1 + i)ᵗ + A × [(1 + i)ᵗ − 1] / i",

        description:
          "Essa fórmula considera um investimento inicial e aportes de mesmo valor realizados ao final de cada período, com uma taxa de juros constante diferente de zero. Quando a taxa é zero, utiliza-se M = C + A × t.",

        variables: [
          {
            symbol: "M",
            description: "Montante acumulado.",
          },
          {
            symbol: "C",
            description: "Capital inicial.",
          },
          {
            symbol: "A",
            description: "Valor do aporte realizado ao final de cada período.",
          },
          {
            symbol: "i",
            description: "Taxa de juros por período em formato decimal.",
          },
          {
            symbol: "t",
            description: "Quantidade de períodos de capitalização.",
          },
        ],
      },
    ],

    examples: [
      {
        title: "Exemplo de juros compostos sem aportes mensais",

        description:
          "Imagine um investimento inicial de R$ 1.000,00 com uma taxa constante de 1% ao mês durante 12 meses.",

        items: [
          {
            label: "Investimento inicial",
            value: "R$ 1.000,00",
          },
          {
            label: "Aporte mensal",
            value: "R$ 0,00",
          },
          {
            label: "Taxa de juros",
            value: "1% ao mês",
          },
          {
            label: "Período",
            value: "12 meses",
          },
          {
            label: "Rendimentos estimados",
            value: "R$ 126,83",
          },
        ],

        resultLabel: "Montante acumulado",

        result: "R$ 1.126,83",

        explanation:
          "Nesse cenário hipotético, os juros compostos proporcionariam um rendimento bruto de aproximadamente R$ 126,83, sem considerar impostos, taxas ou inflação.",
      },

      {
        title: "Exemplo de juros compostos com aportes mensais",

        description:
          "Agora considere o mesmo investimento inicial, acrescentando aportes de R$ 200,00 ao final de cada mês.",

        items: [
          {
            label: "Investimento inicial",
            value: "R$ 1.000,00",
          },
          {
            label: "Aporte mensal",
            value: "R$ 200,00",
          },
          {
            label: "Taxa de juros",
            value: "1% ao mês",
          },
          {
            label: "Período",
            value: "12 meses",
          },
          {
            label: "Total investido",
            value: "R$ 3.400,00",
          },
          {
            label: "Rendimentos estimados",
            value: "R$ 263,33",
          },
        ],

        resultLabel: "Montante acumulado",

        result: "R$ 3.663,33",

        explanation:
          "Os aportes mensais aumentam o capital investido e passam a participar da capitalização nos períodos seguintes. O resultado é uma estimativa bruta, sem descontar impostos, taxas ou inflação.",
      },
    ],

    faqs: [
      {
        question: "O que são juros compostos?",

        answer:
          "Juros compostos são juros calculados sobre o capital acumulado, incluindo os rendimentos obtidos nos períodos anteriores.",
      },

      {
        question: "Como calcular juros compostos mensalmente?",

        answer:
          "Para calcular juros compostos mensais sem aportes adicionais, multiplique o capital inicial por um mais a taxa mensal em formato decimal, elevado à quantidade de meses.",
      },

      {
        question: "Qual é a diferença entre juros simples e compostos?",

        answer:
          "Nos juros simples, os juros incidem sobre o capital inicial. Nos juros compostos, incidem sobre o saldo acumulado.",
      },

      {
        question: "Posso calcular juros compostos com aportes mensais?",

        answer:
          "Sim. A calculadora foi planejada para considerar aportes mensais e estimar o impacto desses valores sobre o patrimônio acumulado.",
      },

      {
        question: "Como converter uma taxa anual em mensal?",

        answer:
          "Para converter uma taxa anual efetiva em sua equivalente mensal, utilize a fórmula i mensal = (1 + i anual) elevado a 1/12, menos 1, considerando as taxas em formato decimal.",
      },

      {
        question: "A calculadora considera impostos e inflação?",

        answer:
          "A simulação básica apresenta valores brutos e nominais, sem descontar impostos, taxas administrativas ou inflação.",
      },

      {
        question: "Os resultados representam uma garantia de rentabilidade?",

        answer:
          "Não. Os resultados são estimativas matemáticas baseadas nas informações fornecidas. A rentabilidade real depende das condições e dos riscos de cada investimento.",
      },

      {
        question: "A calculadora de juros compostos é gratuita?",

        answer:
          "Sim. A ferramenta foi planejada para oferecer simulações gratuitas, sem necessidade de cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados apresentados possuem finalidade educativa e estimativa.",

      "As simulações consideram uma taxa de juros constante e aportes realizados ao final de cada mês.",

      "Os valores apresentados não representam garantia de rentabilidade e não consideram impostos, taxas, inflação ou oscilações de mercado.",

      "Esta ferramenta não constitui recomendação de investimento nem substitui uma orientação financeira individualizada.",
    ],

    relatedPosts: [
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "reserva-de-emergencia",
    ],
  },

  {
    slug: "calculadora-de-salario-liquido",

    instructionsTitle: "Como calcular o salário líquido em 2026?",

    introduction: [
      "A calculadora de salário líquido do Renda GPS permite estimar quanto um trabalhador contratado pelo regime CLT receberá após os descontos previdenciários, tributários e demais descontos informados.",

      "A ferramenta utiliza as tabelas de INSS e IRRF de 2026, incluindo a redução do Imposto de Renda aplicável aos rendimentos tributáveis mensais de até R$ 7.350,00.",
    ],

    steps: [
      "Informe o valor do salário bruto mensal.",

      "Informe a quantidade de dependentes elegíveis para dedução do Imposto de Renda.",

      "Preencha o valor da pensão alimentícia legalmente dedutível, caso exista.",

      "Informe outros descontos realizados na folha de pagamento.",

      "Selecione a opção de vale-transporte, caso utilize esse benefício, e informe seu custo mensal.",

      "Clique em calcular salário líquido para visualizar os resultados.",

      "Confira o demonstrativo salarial e os detalhes dos cálculos de INSS e IRRF.",
    ],

    sections: [
      {
        title: "O que é salário líquido?",

        paragraphs: [
          "O salário líquido corresponde ao valor recebido pelo trabalhador após a aplicação dos descontos obrigatórios e demais descontos realizados na folha de pagamento.",

          "Esse valor pode variar conforme a remuneração, os benefícios utilizados, os dependentes e as condições específicas do contrato de trabalho.",
        ],
      },

      {
        title: "Qual é a diferença entre salário bruto e salário líquido?",

        paragraphs: [
          "O salário bruto representa a remuneração antes dos descontos. Já o salário líquido corresponde ao valor restante após a aplicação desses descontos.",

          "Conhecer o salário líquido é importante para organizar o orçamento pessoal, planejar despesas e definir objetivos financeiros.",
        ],
      },

      {
        title: "Quais são os descontos do salário CLT?",

        paragraphs: [
          "Os descontos variam de acordo com a situação do trabalhador e as condições do contrato.",
        ],

        items: [
          "Contribuição previdenciária ao INSS.",
          "Imposto de Renda Retido na Fonte, quando devido.",
          "Vale-transporte, quando utilizado.",
          "Pensão alimentícia descontada em folha.",
          "Participação em benefícios e outros descontos autorizados.",
        ],
      },

      {
        title: "Como funciona o desconto do INSS?",

        paragraphs: [
          "O INSS do empregado CLT é calculado de maneira progressiva. Cada parcela da remuneração está sujeita à alíquota correspondente à sua faixa.",

          "Em 2026, as alíquotas variam entre 7,5% e 14%, respeitando o teto do salário de contribuição de R$ 8.475,55.",
        ],
      },

      {
        title: "Como funciona o Imposto de Renda em 2026?",

        paragraphs: [
          "A partir de janeiro de 2026, a legislação instituiu uma redução do imposto mensal que beneficia contribuintes com rendimentos tributáveis de até R$ 7.350,00.",

          "Para rendimentos mensais de até R$ 5.000,00, a redução permite zerar o imposto nas condições previstas em lei. Acima desse valor, o benefício diminui gradualmente até o limite estabelecido.",

          "A calculadora compara as deduções legais com o desconto simplificado mensal e aplica a alternativa mais vantajosa para o cálculo.",
        ],
      },

      {
        title: "O FGTS é descontado do salário?",

        paragraphs: [
          "Não. O FGTS é uma obrigação do empregador e não representa um desconto realizado diretamente no salário do trabalhador.",

          "Para empregados CLT convencionais, o depósito corresponde normalmente a 8% da remuneração sujeita ao FGTS. Existem alíquotas e condições específicas para outras modalidades de contratação.",
        ],
      },
    ],

    formulas: [
      {
        title: "Fórmula do salário líquido",

        expression: "SL = SB − INSS − IRRF − D",

        description:
          "O salário líquido é obtido subtraindo os descontos aplicáveis do salário bruto.",

        variables: [
          {
            symbol: "SL",
            description: "Salário líquido.",
          },
          {
            symbol: "SB",
            description: "Salário bruto.",
          },
          {
            symbol: "INSS",
            description: "Contribuição previdenciária.",
          },
          {
            symbol: "IRRF",
            description: "Imposto de Renda retido na fonte.",
          },
          {
            symbol: "D",
            description: "Demais descontos salariais.",
          },
        ],
      },
    ],

    faqs: [
      {
        question: "O que é salário líquido?",

        answer:
          "É o valor restante da remuneração após a aplicação dos descontos obrigatórios e demais descontos realizados na folha de pagamento.",
      },

      {
        question: "Quem ganha R$ 5.000 paga Imposto de Renda em 2026?",

        answer:
          "A redução mensal vigente em 2026 permite zerar o imposto sobre rendimentos tributáveis mensais de até R$ 5.000,00, observadas as condições legais. Outras fontes de renda podem alterar o resultado da apuração anual.",
      },

      {
        question: "Como calcular o desconto do INSS?",

        answer:
          "O desconto é calculado progressivamente, aplicando a alíquota correspondente a cada parcela da remuneração, até o teto previdenciário.",
      },

      {
        question: "O FGTS é descontado do salário líquido?",

        answer:
          "Não. O FGTS é depositado pelo empregador e não deve ser subtraído do salário líquido.",
      },

      {
        question: "Dependentes reduzem o Imposto de Renda?",

        answer:
          "Os dependentes elegíveis podem reduzir a base de cálculo do imposto quando são utilizadas as deduções legais. O desconto simplificado substitui essas deduções e pode ser mais vantajoso.",
      },

      {
        question: "Como funciona o desconto do vale-transporte?",

        answer:
          "A participação do empregado pode chegar a 6% do salário básico, limitada ao custo efetivo do benefício. Condições mais favoráveis podem ser aplicadas pelo empregador.",
      },

      {
        question: "A calculadora substitui o contracheque da empresa?",

        answer:
          "Não. Os resultados são estimativas e podem apresentar diferenças em relação à folha oficial, dependendo das condições contratuais, benefícios, verbas e critérios de arredondamento.",
      },

      {
        question: "A calculadora de salário líquido é gratuita?",

        answer:
          "Sim. A ferramenta permite realizar simulações gratuitas e não exige cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados possuem finalidade educativa e estimativa.",

      "Os cálculos consideram as tabelas tributárias e previdenciárias de 2026 e um único vínculo empregatício CLT convencional.",

      "A ferramenta não contempla todas as particularidades trabalhistas, convenções coletivas, benefícios, verbas isentas ou regimes especiais.",

      "Os resultados podem apresentar diferenças de arredondamento em relação ao contracheque oficial.",

      "Esta ferramenta não substitui a orientação de um contador, profissional de departamento pessoal ou especialista trabalhista.",
    ],

    relatedPosts: [
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "reserva-de-emergencia",
    ],
  },

  {
    slug: "calculadora-de-decimo-terceiro",

    instructionsTitle: "Como calcular o décimo terceiro salário em 2026?",

    introduction: [
      "A calculadora de décimo terceiro salário do Renda GPS permite estimar o valor integral ou proporcional da gratificação natalina, considerando os meses trabalhados e os descontos aplicáveis.",

      "A ferramenta utiliza as tabelas de INSS e IRRF de 2026, incluindo a redução do Imposto de Renda aplicável ao décimo terceiro salário.",
    ],

    steps: [
      "Informe o valor do salário bruto mensal utilizado como base de cálculo.",

      "Selecione a quantidade de meses que dão direito ao décimo terceiro salário.",

      "Informe a quantidade de dependentes elegíveis para dedução do Imposto de Renda.",

      "Informe o valor da pensão alimentícia referente ao décimo terceiro, caso exista.",

      "Caso já tenha recebido um adiantamento, informe o valor recebido.",

      "Clique em calcular décimo terceiro para visualizar os resultados.",

      "Confira os valores das parcelas, os descontos e o demonstrativo detalhado.",
    ],

    sections: [
      {
        title: "O que é o décimo terceiro salário?",

        paragraphs: [
          "O décimo terceiro salário, também conhecido como gratificação natalina, é um direito previsto na legislação brasileira para trabalhadores que atendem aos requisitos legais.",

          "O benefício corresponde a uma remuneração adicional, calculada proporcionalmente aos meses considerados durante o ano.",
        ],
      },

      {
        title: "Como calcular o décimo terceiro proporcional?",

        paragraphs: [
          "Para calcular o décimo terceiro proporcional de um trabalhador com remuneração fixa, divida o salário utilizado como base por 12 e multiplique pela quantidade de meses que dão direito ao benefício.",

          "Em regra, o mês é considerado quando o trabalhador possui pelo menos 15 dias de serviço, observadas as condições previstas na legislação.",
        ],
      },

      {
        title: "Como funciona a primeira parcela do décimo terceiro?",

        paragraphs: [
          "A primeira parcela corresponde ao adiantamento da gratificação natalina e deve, em regra, ser paga até 30 de novembro.",

          "Nesta calculadora, o adiantamento é estimado em 50% do décimo terceiro bruto projetado. O valor efetivamente pago pode variar conforme a remuneração e as condições existentes na data do adiantamento.",
        ],
      },

      {
        title: "Como funciona a segunda parcela do décimo terceiro?",

        paragraphs: [
          "A segunda parcela deve, em regra, ser paga até 20 de dezembro.",

          "O valor corresponde ao saldo da gratificação após a compensação do adiantamento e a aplicação dos descontos previdenciários, tributários e demais descontos pertinentes.",
        ],
      },

      {
        title: "Quais são os descontos do décimo terceiro salário?",

        paragraphs: [
          "O décimo terceiro salário possui apuração previdenciária e tributária separada da remuneração mensal convencional.",
        ],

        items: [
          "Contribuição previdenciária ao INSS.",
          "Imposto de Renda Retido na Fonte, quando devido.",
          "Pensão alimentícia incidente sobre o benefício, quando aplicável.",
        ],
      },

      {
        title: "O décimo terceiro paga Imposto de Renda em 2026?",

        paragraphs: [
          "A redução do Imposto de Renda instituída pela Lei nº 15.270/2025 também se aplica à tributação exclusiva na fonte do décimo terceiro salário.",

          "A redução permite zerar o imposto para rendimentos tributáveis de até R$ 5.000,00, observadas as condições legais. Entre esse valor e R$ 7.350,00, o benefício diminui gradualmente.",
        ],
      },

      {
        title: "Existe depósito de FGTS sobre o décimo terceiro?",

        paragraphs: [
          "Sim. O empregador deve realizar os depósitos de FGTS incidentes sobre o décimo terceiro, conforme as regras aplicáveis ao vínculo empregatício.",

          "Para empregados CLT convencionais, a alíquota padrão é de 8%. Esse depósito não representa um desconto no valor recebido pelo trabalhador.",
        ],
      },
    ],

    formulas: [
      {
        title: "Fórmula do décimo terceiro proporcional",

        expression: "13º = (SB ÷ 12) × M",

        description:
          "Calcula o valor bruto proporcional considerando uma remuneração fixa.",

        variables: [
          {
            symbol: "13º",
            description: "Valor bruto do décimo terceiro.",
          },
          {
            symbol: "SB",
            description: "Salário bruto utilizado como base.",
          },
          {
            symbol: "M",
            description: "Quantidade de meses considerados.",
          },
        ],
      },

      {
        title: "Fórmula da segunda parcela",

        expression: "P2 = 13º − P1 − INSS − IRRF − D",

        description:
          "Calcula o saldo da segunda parcela após o adiantamento e os descontos.",

        variables: [
          {
            symbol: "P2",
            description: "Segunda parcela líquida.",
          },
          {
            symbol: "13º",
            description: "Décimo terceiro bruto.",
          },
          {
            symbol: "P1",
            description: "Adiantamento da primeira parcela.",
          },
          {
            symbol: "INSS",
            description: "Contribuição previdenciária.",
          },
          {
            symbol: "IRRF",
            description: "Imposto de Renda retido.",
          },
          {
            symbol: "D",
            description: "Demais descontos aplicáveis.",
          },
        ],
      },
    ],

    examples: [
      {
        title: "Exemplo de décimo terceiro proporcional",

        description:
          "Considere um trabalhador com remuneração fixa de R$ 3.000,00 e direito a seis meses de décimo terceiro.",

        items: [
          {
            label: "Salário bruto",
            value: "R$ 3.000,00",
          },
          {
            label: "Meses considerados",
            value: "6 meses",
          },
          {
            label: "Proporção",
            value: "6/12 avos",
          },
        ],

        resultLabel: "Décimo terceiro bruto",

        result: "R$ 1.500,00",

        explanation:
          "Dividindo R$ 3.000,00 por 12 e multiplicando por seis, obtemos R$ 1.500,00 antes dos descontos.",
      },
    ],

    faqs: [
      {
        question: "Quem tem direito ao décimo terceiro salário?",

        answer:
          "O benefício é assegurado aos trabalhadores que se enquadram nas condições estabelecidas pela legislação brasileira, incluindo empregados contratados pelo regime CLT.",
      },

      {
        question:
          "Quantos dias preciso trabalhar para receber um mês de décimo terceiro?",

        answer:
          "Em regra, são necessários pelo menos 15 dias de serviço no mês para que ele seja considerado no cálculo, observadas as condições legais.",
      },

      {
        question: "Quando é paga a primeira parcela?",

        answer:
          "A primeira parcela deve, em regra, ser paga até 30 de novembro, podendo ser antecipada nas condições previstas em lei.",
      },

      {
        question: "Quando é paga a segunda parcela?",

        answer:
          "A segunda parcela deve, em regra, ser paga até 20 de dezembro.",
      },

      {
        question: "O INSS é descontado da primeira parcela?",

        answer:
          "Normalmente não. A contribuição previdenciária sobre o décimo terceiro é apurada separadamente e descontada na quitação do benefício.",
      },

      {
        question: "Quem recebe R$ 5.000 de décimo terceiro paga IRRF em 2026?",

        answer:
          "A redução tributária vigente em 2026 também se aplica ao décimo terceiro e permite zerar o imposto para rendimentos tributáveis de até R$ 5.000,00, observadas as condições legais.",
      },

      {
        question: "O FGTS é descontado do décimo terceiro?",

        answer:
          "Não. O FGTS corresponde a um depósito de responsabilidade do empregador.",
      },

      {
        question: "Horas extras e comissões entram no décimo terceiro?",

        answer:
          "Verbas remuneratórias variáveis podem integrar o cálculo conforme a legislação e os critérios aplicáveis. Esta calculadora utiliza uma remuneração fixa informada pelo usuário.",
      },

      {
        question: "A calculadora de décimo terceiro é gratuita?",

        answer:
          "Sim. A ferramenta permite realizar simulações gratuitamente e sem necessidade de cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados apresentados possuem finalidade educativa e estimativa.",

      "A simulação utiliza as tabelas previdenciárias e tributárias de 2026.",

      "O cálculo considera uma remuneração fixa e um único vínculo empregatício CLT convencional.",

      "O adiantamento estimado corresponde a 50% do valor bruto projetado, podendo ser substituído pelo valor efetivamente recebido.",

      "A ferramenta não realiza cálculos completos de rescisão, médias de remuneração variável, afastamentos ou ajustes decorrentes de convenções coletivas.",

      "Os resultados não substituem o demonstrativo oficial do empregador ou a orientação de um profissional de departamento pessoal.",
    ],

    relatedPosts: [
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "reserva-de-emergencia",
    ],
  },

  {
    slug: "calculadora-de-ferias",

    instructionsTitle: "Como calcular férias CLT em 2026?",

    introduction: [
      "A calculadora de férias do Renda GPS permite estimar quanto um trabalhador contratado pelo regime CLT poderá receber ao sair de férias, considerando o salário bruto, os dias de descanso, o adicional constitucional de um terço e os descontos aplicáveis.",

      "A ferramenta também permite simular a conversão de 10 dias de férias em abono pecuniário para trabalhadores com direito a um período de 30 dias.",
    ],

    steps: [
      "Informe o valor do salário bruto mensal.",

      "Informe a quantidade de dependentes elegíveis para dedução do Imposto de Renda.",

      "Selecione a quantidade de dias de férias que deseja calcular.",

      "Selecione se deseja converter 10 dias de férias em abono pecuniário.",

      "Informe a pensão alimentícia incidente sobre as férias, caso exista.",

      "Informe outros descontos realizados neste pagamento.",

      "Clique em calcular férias para visualizar a simulação.",

      "Confira o valor líquido, os descontos e o demonstrativo detalhado.",
    ],

    sections: [
      {
        title: "O que são férias remuneradas?",

        paragraphs: [
          "As férias remuneradas são um direito trabalhista que permite ao empregado usufruir de um período de descanso sem perder a remuneração correspondente.",

          "Após o período aquisitivo de 12 meses, o empregado adquire direito às férias conforme as condições estabelecidas pela legislação trabalhista.",
        ],
      },

      {
        title: "Como funciona o adicional de um terço de férias?",

        paragraphs: [
          "A Constituição Federal garante ao trabalhador um adicional de pelo menos um terço da remuneração correspondente às férias.",

          "Por exemplo, um trabalhador com salário de R$ 3.000,00 que usufrui de 30 dias de férias possui uma remuneração bruta de R$ 4.000,00 antes dos descontos aplicáveis.",
        ],
      },

      {
        title: "Como calcular férias fracionadas?",

        paragraphs: [
          "O valor das férias fracionadas pode ser estimado dividindo a remuneração mensal por 30, multiplicando pela quantidade de dias gozados e acrescentando o terço constitucional correspondente.",

          "Com a concordância do empregado, as férias podem ser divididas em até três períodos, sendo um deles de pelo menos 14 dias corridos e os demais de pelo menos cinco dias corridos cada.",
        ],
      },

      {
        title: "Como funciona a venda de férias?",

        paragraphs: [
          "A venda de férias, conhecida legalmente como abono pecuniário, permite converter um terço do período de férias a que o trabalhador tem direito em dinheiro.",

          "Um empregado com direito a 30 dias pode converter 10 dias em abono pecuniário, observados os requisitos legais.",

          "A remuneração dos dias efetivamente trabalhados será apurada na folha de pagamento normal e não está incluída no valor líquido apresentado nesta calculadora.",
        ],
      },

      {
        title: "Quais são os descontos das férias?",

        paragraphs: [
          "A remuneração das férias pode sofrer descontos previdenciários, tributários e outros descontos legalmente aplicáveis.",

          "O abono pecuniário legal possui tratamento tributário diferente da remuneração das férias gozadas. O terço constitucional deve ser analisado conforme as regras de incidência aplicáveis.",
        ],

        items: [
          "Contribuição previdenciária ao INSS.",
          "Imposto de Renda Retido na Fonte.",
          "Pensão alimentícia, quando incidente.",
          "Outros descontos legalmente aplicáveis.",
        ],
      },

      {
        title: "Como funciona o INSS sobre férias?",

        paragraphs: [
          "A remuneração das férias gozadas e o adicional constitucional integram a base de contribuição previdenciária conforme as regras aplicáveis.",

          "Esta ferramenta calcula uma estimativa progressiva sobre as verbas tributáveis informadas. A contribuição definitiva depende da apuração da folha de pagamento por competência.",
        ],
      },

      {
        title: "Como funciona o IRRF sobre férias?",

        paragraphs: [
          "O Imposto de Renda sobre férias é calculado separadamente dos demais rendimentos mensais no momento do pagamento.",

          "A ferramenta utiliza a tabela progressiva vigente em 2026 e a redução tributária aplicável, comparando as deduções legais com o desconto simplificado.",
        ],
      },

      {
        title: "Quando as férias devem ser pagas?",

        paragraphs: [
          "De acordo com o artigo 145 da Consolidação das Leis do Trabalho, a remuneração das férias e o abono pecuniário, quando aplicável, devem ser pagos até dois dias antes do início do respectivo período.",
        ],
      },
    ],

    formulas: [
      {
        title: "Fórmula de férias proporcionais aos dias gozados",

        expression: "F = (SB ÷ 30) × D",

        description:
          "Calcula a remuneração correspondente aos dias de descanso.",

        variables: [
          {
            symbol: "F",
            description: "Remuneração das férias gozadas.",
          },
          {
            symbol: "SB",
            description: "Salário bruto mensal.",
          },
          {
            symbol: "D",
            description: "Quantidade de dias gozados.",
          },
        ],
      },

      {
        title: "Adicional constitucional de férias",

        expression: "T = (F + A) ÷ 3",

        description:
          "Calcula o terço constitucional correspondente às férias gozadas e ao abono.",

        variables: [
          {
            symbol: "T",
            description: "Adicional constitucional.",
          },
          {
            symbol: "F",
            description: "Remuneração das férias gozadas.",
          },
          {
            symbol: "A",
            description: "Abono pecuniário.",
          },
        ],
      },

      {
        title: "Fórmula das férias líquidas",

        expression: "FL = F + T + A − INSS − IRRF − D",

        description: "Calcula o pagamento após os descontos aplicáveis.",

        variables: [
          {
            symbol: "FL",
            description: "Férias líquidas.",
          },
          {
            symbol: "F",
            description: "Remuneração das férias.",
          },
          {
            symbol: "T",
            description: "Adicional constitucional.",
          },
          {
            symbol: "A",
            description: "Abono pecuniário.",
          },
          {
            symbol: "INSS",
            description: "Contribuição previdenciária.",
          },
          {
            symbol: "IRRF",
            description: "Imposto de Renda retido.",
          },
          {
            symbol: "D",
            description: "Outros descontos.",
          },
        ],
      },
    ],

    examples: [
      {
        title: "Exemplo de férias integrais de 30 dias",

        description:
          "Considere um trabalhador que recebe R$ 3.000,00 por mês e irá usufruir de 30 dias de férias.",

        items: [
          {
            label: "Salário bruto",
            value: "R$ 3.000,00",
          },
          {
            label: "Dias de férias",
            value: "30 dias",
          },
          {
            label: "Adicional de 1/3",
            value: "R$ 1.000,00",
          },
        ],

        resultLabel: "Férias brutas",

        result: "R$ 4.000,00",

        explanation:
          "O valor bruto corresponde ao salário mensal acrescido do adicional constitucional, antes da aplicação dos descontos.",
      },

      {
        title: "Exemplo de férias com venda de 10 dias",

        description:
          "Considere um trabalhador com salário de R$ 3.000,00 que irá descansar 20 dias e converter os outros 10 dias em abono pecuniário.",

        items: [
          {
            label: "Férias gozadas",
            value: "R$ 2.000,00",
          },
          {
            label: "Abono pecuniário",
            value: "R$ 1.000,00",
          },
          {
            label: "Terço constitucional total",
            value: "R$ 1.000,00",
          },
        ],

        resultLabel: "Pagamento bruto de férias",

        result: "R$ 4.000,00",

        explanation:
          "O pagamento bruto inclui as férias gozadas, o abono e o adicional correspondente. O salário pelos dias trabalhados será pago separadamente na folha normal.",
      },
    ],

    faqs: [
      {
        question: "Quanto vou receber de férias?",

        answer:
          "O valor depende da remuneração mensal, dos dias gozados, do adicional constitucional, do eventual abono pecuniário e dos descontos aplicáveis.",
      },

      {
        question: "Quem ganha R$ 3.000 recebe quanto de férias?",

        answer:
          "Para 30 dias de férias, o valor bruto será de R$ 4.000,00, considerando R$ 3.000,00 de remuneração e R$ 1.000,00 de adicional constitucional. O líquido depende dos descontos.",
      },

      {
        question: "Posso vender 10 dias de férias?",

        answer:
          "Sim. Quem possui direito a 30 dias de férias pode converter um terço desse período em abono pecuniário, respeitando os requisitos legais.",
      },

      {
        question: "As férias possuem desconto de INSS?",

        answer:
          "Sim. As férias gozadas e o adicional constitucional estão sujeitos às contribuições previdenciárias conforme as regras aplicáveis. O desconto definitivo é apurado por competência.",
      },

      {
        question: "As férias possuem desconto de Imposto de Renda?",

        answer:
          "As férias gozadas e o adicional constitucional são rendimentos tributáveis. A existência de desconto depende da base de cálculo, das deduções e das reduções tributárias vigentes.",
      },

      {
        question: "O abono pecuniário paga Imposto de Renda?",

        answer:
          "O abono pecuniário legal possui isenção de Imposto de Renda. O adicional constitucional relacionado ao abono, pago durante o contrato, possui tratamento tributário próprio.",
      },

      {
        question: "Quando a empresa deve pagar as férias?",

        answer:
          "O pagamento deve ocorrer até dois dias antes do início do período de férias, conforme o artigo 145 da CLT.",
      },

      {
        question: "Posso dividir minhas férias?",

        answer:
          "Com a concordância do empregado, as férias podem ser divididas em até três períodos, sendo um de pelo menos 14 dias e os demais de pelo menos cinco dias cada.",
      },

      {
        question: "Vou receber salário normal depois das férias?",

        answer:
          "O salário referente aos dias trabalhados fora das férias será apurado normalmente. A remuneração dos dias de descanso já integra o pagamento antecipado das férias.",
      },

      {
        question: "A calculadora de férias é gratuita?",

        answer:
          "Sim. A ferramenta do Renda GPS permite realizar simulações gratuitas e sem necessidade de cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados apresentados possuem finalidade educativa e estimativa.",

      "A simulação utiliza as tabelas previdenciárias e tributárias de 2026.",

      "A ferramenta considera remuneração fixa, um único vínculo CLT convencional e direito a 30 dias de férias.",

      "O INSS é estimado sobre as férias informadas, sem distribuição das verbas entre as competências da folha de pagamento.",

      "O cálculo não contempla férias indenizadas, férias em dobro, rescisões contratuais, médias de remuneração variável ou particularidades de convenções coletivas.",

      "O salário referente aos dias trabalhados fora das férias não está incluído na simulação.",

      "Os resultados não substituem o demonstrativo oficial do empregador ou a orientação de um profissional especializado.",
    ],

    relatedPosts: [
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "reserva-de-emergencia",
    ],
  },

  {
    slug: "calculadora-de-preco-de-venda",

    instructionsTitle: "Como calcular o preço de venda de um produto?",

    introduction: [
      "A calculadora de preço de venda do Renda GPS ajuda empreendedores, comerciantes, MEIs e prestadores de serviços a definir preços considerando os custos do negócio, impostos, taxas e margem de lucro desejada.",

      "Com esta ferramenta gratuita, você pode descobrir o preço mínimo de venda, estimar o lucro por unidade, calcular o markup e projetar os resultados financeiros mensais do seu negócio.",
    ],

    steps: [
      "Informe o custo de aquisição ou produção de uma unidade do produto.",

      "Informe os custos fixos mensais atribuídos ao produto ou serviço.",

      "Informe a quantidade estimada de vendas mensais.",

      "Adicione os custos variáveis por unidade, como embalagens e fretes.",

      "Informe os percentuais de impostos, taxas de cartão e comissões aplicáveis.",

      "Defina a margem de lucro desejada sobre o preço final.",

      "Clique em calcular preço de venda.",

      "Analise o preço sugerido, o lucro por unidade, o markup e a projeção mensal.",
    ],

    sections: [
      {
        title: "O que é preço de venda?",

        paragraphs: [
          "O preço de venda é o valor cobrado do consumidor pela aquisição de um produto ou contratação de um serviço.",

          "Uma precificação adequada precisa considerar os custos envolvidos na operação, as despesas comerciais, os impostos e a margem de lucro necessária para a sustentabilidade do negócio.",
        ],
      },

      {
        title: "Como calcular o custo de um produto?",

        paragraphs: [
          "O custo de um produto não corresponde apenas ao valor pago ao fornecedor. É necessário considerar todas as despesas atribuíveis à produção ou comercialização.",

          "Identificar corretamente os custos ajuda a evitar vendas que geram faturamento, mas não proporcionam lucro.",
        ],

        items: [
          "Custo de aquisição ou matéria-prima.",
          "Embalagens e materiais utilizados.",
          "Frete pago pelo vendedor.",
          "Mão de obra.",
          "Rateio dos custos fixos.",
          "Outras despesas relacionadas à operação.",
        ],
      },

      {
        title: "O que são custos fixos e variáveis?",

        paragraphs: [
          "Custos fixos são despesas que permanecem relativamente estáveis dentro de determinado período, independentemente do volume de vendas.",

          "Custos variáveis são despesas que aumentam ou diminuem conforme a quantidade de produtos vendidos ou serviços realizados.",

          "Nesta calculadora, os custos fixos atribuídos ao produto são divididos pela quantidade estimada de vendas mensais.",
        ],

        items: [
          "Custos fixos: aluguel, sistemas, internet e salários fixos.",
          "Custos variáveis: matéria-prima, embalagens e despesas unitárias.",
          "Taxas percentuais: impostos sobre vendas, comissões e taxas de pagamento.",
        ],
      },

      {
        title: "Como calcular a margem de lucro?",

        paragraphs: [
          "A margem de lucro representa a parcela do preço de venda que permanece como lucro após a dedução dos custos e despesas considerados.",

          "Uma margem de lucro de 30% significa que, para cada R$ 100,00 em vendas, aproximadamente R$ 30,00 permanecem como lucro, desde que todos os custos relevantes tenham sido considerados.",
        ],
      },

      {
        title: "Qual é a diferença entre markup e margem de lucro?",

        paragraphs: [
          "O markup é um multiplicador aplicado ao custo de um produto para determinar seu preço de venda.",

          "A margem de lucro é calculada sobre o preço final, enquanto o percentual de acréscimo do markup utiliza o custo como referência.",

          "Por isso, acrescentar 30% ao custo de um produto não significa obter uma margem de lucro de 30%.",
        ],
      },

      {
        title: "Como calcular o preço de venda para marketplaces?",

        paragraphs: [
          "Vendedores de marketplaces precisam considerar as comissões cobradas pelas plataformas, os custos de envio, embalagens, tarifas fixas por venda e outras despesas comerciais.",

          "As comissões percentuais podem ser informadas diretamente nesta calculadora. Tarifas fixas por pedido devem ser incluídas nos custos variáveis por unidade.",

          "As taxas podem variar conforme a categoria do produto, o plano contratado e as condições comerciais de cada plataforma.",
        ],
      },

      {
        title: "Como calcular o preço de venda sendo MEI?",

        paragraphs: [
          "O microempreendedor individual deve considerar seus custos operacionais e as obrigações relacionadas à atividade exercida.",

          "Quando aplicável, o pagamento mensal do DAS-MEI pode ser incluído entre os custos fixos do negócio, evitando contabilizá-lo novamente como imposto percentual sobre a mesma venda.",

          "A calculadora não determina automaticamente a tributação de cada empresa. Os valores devem ser informados de acordo com o regime tributário e a atividade exercida.",
        ],
      },

      {
        title: "O que é o ponto de equilíbrio de um negócio?",

        paragraphs: [
          "O ponto de equilíbrio representa a quantidade de vendas necessária para que a margem de contribuição cubra os custos fixos da operação.",

          "Conhecer esse indicador ajuda o empreendedor a estabelecer metas comerciais e avaliar se o volume de vendas previsto é suficiente para sustentar o negócio.",
        ],
      },

      {
        title: "Como definir o melhor preço de venda?",

        paragraphs: [
          "A precificação baseada em custos é uma importante referência financeira, mas não deve ser o único critério utilizado para definir o preço final.",

          "Também é necessário avaliar a concorrência, a demanda, o posicionamento da marca, o valor percebido pelo consumidor e a capacidade de pagamento do público-alvo.",
        ],
      },
    ],

    formulas: [
      {
        title: "Custo fixo por unidade",

        expression: "CFU = CFM ÷ Q",

        variables: [
          {
            symbol: "CFU",
            description: "Custo fixo por unidade.",
          },
          {
            symbol: "CFM",
            description: "Custos fixos mensais.",
          },
          {
            symbol: "Q",
            description: "Quantidade estimada de vendas mensais.",
          },
        ],
      },

      {
        title: "Custo total por unidade",

        expression: "CT = CP + CFU + CV",

        variables: [
          {
            symbol: "CT",
            description: "Custo total por unidade.",
          },
          {
            symbol: "CP",
            description: "Custo de aquisição ou produção.",
          },
          {
            symbol: "CFU",
            description: "Custos fixos rateados por unidade.",
          },
          {
            symbol: "CV",
            description: "Outros custos variáveis.",
          },
        ],
      },

      {
        title: "Fórmula do preço de venda",

        expression: "PV = CT ÷ [1 − (T + M) ÷ 100]",

        description:
          "Calcula o preço considerando as taxas incidentes sobre a venda e a margem de lucro desejada.",

        variables: [
          {
            symbol: "PV",
            description: "Preço de venda.",
          },
          {
            symbol: "CT",
            description: "Custo total por unidade.",
          },
          {
            symbol: "T",
            description: "Soma das taxas percentuais.",
          },
          {
            symbol: "M",
            description: "Margem de lucro desejada.",
          },
        ],
      },

      {
        title: "Fórmula do markup",

        expression: "Markup = PV ÷ CT",

        variables: [
          {
            symbol: "PV",
            description: "Preço de venda.",
          },
          {
            symbol: "CT",
            description: "Custo total por unidade.",
          },
        ],
      },

      {
        title: "Fórmula da margem de lucro",

        expression: "ML = (L ÷ PV) × 100",

        variables: [
          {
            symbol: "ML",
            description: "Margem de lucro percentual.",
          },
          {
            symbol: "L",
            description: "Lucro estimado por unidade.",
          },
          {
            symbol: "PV",
            description: "Preço de venda.",
          },
        ],
      },
    ],

    examples: [
      {
        title: "Exemplo de precificação com margem de 30%",

        description:
          "Considere um produto com custo total de R$ 100,00, sem taxas adicionais.",

        items: [
          {
            label: "Custo total",
            value: "R$ 100,00",
          },
          {
            label: "Taxas",
            value: "0%",
          },
          {
            label: "Margem desejada",
            value: "30%",
          },
        ],

        resultLabel: "Preço de venda",

        result: "R$ 142,86",

        explanation:
          "Dividindo R$ 100,00 por 0,70 e arredondando o resultado para cima, obtemos um preço de R$ 142,86.",
      },

      {
        title: "Exemplo de preço de venda com impostos e comissões",

        description:
          "Considere um produto com custo total de R$ 65,00, taxas de 14% e margem desejada de 30%.",

        items: [
          {
            label: "Custo total",
            value: "R$ 65,00",
          },
          {
            label: "Impostos e taxas",
            value: "14%",
          },
          {
            label: "Margem desejada",
            value: "30%",
          },
        ],

        resultLabel: "Preço de venda sugerido",

        result: "R$ 116,08",

        explanation:
          "A soma das taxas e da margem é de 44%. Dividindo R$ 65,00 por 0,56 e arredondando para cima, obtemos R$ 116,08.",
      },
    ],

    faqs: [
      {
        question: "Como calcular o preço de venda de um produto?",

        answer:
          "Some os custos por unidade, incluindo o rateio dos custos fixos. Divida esse valor por 1 menos a soma das taxas e da margem de lucro desejada, expressas em formato decimal.",
      },

      {
        question: "Qual é a margem de lucro ideal?",

        answer:
          "Não existe uma margem ideal para todos os negócios. Ela depende do segmento, da concorrência, dos custos operacionais, do volume de vendas e do posicionamento comercial.",
      },

      {
        question: "Quanto devo vender um produto que custa R$ 50?",

        answer:
          "Se R$ 50,00 representar o custo total e não houver taxas adicionais, uma margem de lucro de 30% exige um preço de venda de aproximadamente R$ 71,43.",
      },

      {
        question: "Markup e margem de lucro são a mesma coisa?",

        answer:
          "Não. O markup representa um multiplicador aplicado ao custo, enquanto a margem de lucro representa o percentual de lucro sobre o preço final de venda.",
      },

      {
        question: "Como incluir a taxa de cartão no preço de venda?",

        answer:
          "Informe o percentual cobrado pela operadora no campo de taxas de cartão. A calculadora considera esse percentual sobre o preço final.",
      },

      {
        question: "Posso utilizar a calculadora para vender em marketplaces?",

        answer:
          "Sim. Informe as comissões percentuais e inclua eventuais tarifas fixas, embalagens e despesas de envio nos custos variáveis por unidade.",
      },

      {
        question: "A calculadora serve para prestadores de serviços?",

        answer:
          "Sim. O custo do produto pode representar o custo direto de execução de um serviço, incluindo mão de obra, materiais e outras despesas atribuíveis.",
      },

      {
        question: "O que é o preço mínimo de venda?",

        answer:
          "É o preço estimado necessário para cobrir os custos e taxas informados, sem considerar uma margem de lucro adicional.",
      },

      {
        question: "Como calcular o lucro mensal de um negócio?",

        answer:
          "Multiplique o preço de venda pela quantidade de vendas mensais e subtraia os custos fixos, os custos variáveis, os impostos e as demais taxas.",
      },

      {
        question: "A calculadora de preço de venda é gratuita?",

        answer:
          "Sim. A ferramenta do Renda GPS permite realizar simulações gratuitamente, sem necessidade de cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados apresentados possuem finalidade educativa e estimativa.",

      "A ferramenta utiliza os custos, taxas e percentuais informados pelo usuário.",

      "A calculadora não determina automaticamente os impostos devidos conforme o regime tributário da empresa.",

      "Os custos fixos são rateados conforme o volume de vendas previsto e devem corresponder à parcela atribuível ao produto ou serviço analisado.",

      "As projeções mensais não representam garantia de faturamento ou lucratividade.",

      "O preço final deve considerar também a demanda, a concorrência, o posicionamento comercial e as características do mercado.",

      "Os resultados não substituem uma análise contábil ou financeira profissional.",
    ],

    relatedPosts: [
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "renda-extra-online",
    ],
  },

  {
    slug: "calculadora-de-reserva-de-emergencia",

    instructionsTitle: "Como calcular sua reserva de emergência?",

    introduction: [
      "A calculadora de reserva de emergência do Renda GPS ajuda você a descobrir quanto dinheiro precisa guardar para enfrentar imprevistos financeiros, como desemprego, redução de renda, problemas de saúde ou despesas inesperadas.",

      "Informe suas despesas essenciais, escolha o período de proteção desejado e descubra quanto precisa economizar mensalmente para atingir sua meta financeira.",
    ],

    steps: [
      "Informe o valor total das suas despesas essenciais mensais.",

      "Informe quanto dinheiro você já possui guardado para emergências.",

      "Informe quanto consegue economizar mensalmente.",

      "Escolha a quantidade de meses de proteção financeira desejada.",

      "Clique em calcular reserva de emergência.",

      "Confira o valor necessário, o progresso atual e o prazo estimado.",

      "Compare os cenários alternativos de aportes mensais.",

      "Exporte seu planejamento financeiro caso deseje acompanhar sua evolução.",
    ],

    sections: [
      {
        title: "O que é uma reserva de emergência?",

        paragraphs: [
          "A reserva de emergência é uma quantia de dinheiro destinada exclusivamente a situações inesperadas que podem comprometer a estabilidade financeira de uma pessoa ou família.",

          "Seu principal objetivo é permitir que despesas essenciais continuem sendo pagas durante períodos de dificuldade, reduzindo a necessidade de recorrer a empréstimos ou outras formas de endividamento.",
        ],
      },

      {
        title: "Quanto devo ter na reserva de emergência?",

        paragraphs: [
          "O valor necessário depende das despesas essenciais mensais e da quantidade de meses que você deseja manter sua proteção financeira.",

          "Períodos de três, seis ou doze meses são referências utilizadas no planejamento financeiro, mas não representam uma regra universal.",

          "A estabilidade profissional, a quantidade de dependentes, a previsibilidade da renda e outras responsabilidades financeiras devem ser consideradas na definição da meta.",
        ],
      },

      {
        title: "Quais despesas considerar na reserva de emergência?",

        paragraphs: [
          "O cálculo deve considerar principalmente as despesas indispensáveis para manter suas necessidades básicas e cumprir suas obrigações financeiras.",

          "Despesas que podem ser temporariamente reduzidas ou eliminadas durante uma emergência devem ser avaliadas separadamente.",
        ],

        items: [
          "Aluguel ou financiamento da residência.",
          "Alimentação e compras essenciais.",
          "Contas de água, energia e gás.",
          "Internet e comunicação essenciais.",
          "Transporte.",
          "Medicamentos e despesas de saúde.",
          "Parcelas e obrigações financeiras indispensáveis.",
          "Despesas essenciais com dependentes.",
        ],
      },

      {
        title: "Como montar uma reserva de emergência ganhando pouco?",

        paragraphs: [
          "Construir uma reserva de emergência não exige que todo o valor seja guardado de uma única vez.",

          "É possível começar com pequenas contribuições mensais compatíveis com o orçamento e aumentar os aportes conforme a situação financeira evolui.",

          "Estabelecer metas intermediárias pode facilitar o acompanhamento do progresso e tornar o planejamento mais realista.",
        ],

        items: [
          "Organize suas receitas e despesas.",
          "Identifique gastos que podem ser reduzidos.",
          "Estabeleça uma primeira meta financeira.",
          "Separe um valor mensal compatível com seu orçamento.",
          "Acompanhe seu progresso regularmente.",
        ],
      },

      {
        title: "Reserva de emergência para autônomos e empreendedores",

        paragraphs: [
          "Profissionais autônomos e empreendedores podem enfrentar períodos de maior instabilidade de renda, atrasos de pagamentos e variações no faturamento.",

          "Por esse motivo, pode ser adequado avaliar períodos mais extensos de proteção financeira, considerando a previsibilidade dos recebimentos e as responsabilidades familiares.",

          "A reserva pessoal deve ser diferenciada do capital de giro e das reservas financeiras destinadas à manutenção da empresa.",
        ],
      },

      {
        title: "Onde guardar a reserva de emergência?",

        paragraphs: [
          "Ao avaliar alternativas para guardar uma reserva de emergência, é importante considerar a segurança dos recursos, a liquidez, os prazos de resgate e os riscos envolvidos.",

          "O objetivo principal da reserva é estar disponível quando necessário, e não buscar a maior rentabilidade possível.",

          "Cada alternativa financeira possui características próprias que devem ser analisadas antes da aplicação dos recursos.",
        ],
      },

      {
        title: "Quando utilizar a reserva de emergência?",

        paragraphs: [
          "A reserva deve ser utilizada em situações inesperadas que realmente comprometam o orçamento ou a capacidade de manter despesas essenciais.",

          "Compras planejadas, viagens e outros objetivos previsíveis devem possuir um planejamento financeiro separado.",
        ],

        items: [
          "Perda inesperada de renda.",
          "Despesas médicas emergenciais.",
          "Reparos indispensáveis na residência.",
          "Despesas urgentes com transporte.",
          "Outros imprevistos financeiros relevantes.",
        ],
      },

      {
        title: "Quanto tempo leva para montar uma reserva de emergência?",

        paragraphs: [
          "O prazo depende do valor que ainda precisa ser acumulado e da capacidade de realizar contribuições mensais.",

          "Nesta calculadora, o prazo é estimado dividindo o valor restante pelo aporte mensal e arredondando o resultado para o próximo mês inteiro.",

          "A projeção não considera rendimentos financeiros, permitindo visualizar um planejamento baseado exclusivamente nas contribuições realizadas.",
        ],
      },

      {
        title: "Quando revisar o valor da reserva de emergência?",

        paragraphs: [
          "A meta deve ser revisada sempre que houver mudanças relevantes nas despesas, na renda ou nas responsabilidades financeiras.",

          "Mudanças de emprego, nascimento de filhos, aumento do custo de vida e novas obrigações financeiras podem alterar o valor necessário para manter a proteção desejada.",
        ],
      },
    ],

    formulas: [
      {
        title: "Fórmula da reserva de emergência",

        expression: "RE = DM × MP",

        description:
          "Calcula o valor necessário para cobrir determinado período de despesas essenciais.",

        variables: [
          {
            symbol: "RE",
            description: "Meta da reserva de emergência.",
          },
          {
            symbol: "DM",
            description: "Despesas essenciais mensais.",
          },
          {
            symbol: "MP",
            description: "Meses de proteção desejados.",
          },
        ],
      },

      {
        title: "Valor restante para atingir a meta",

        expression: "VR = máximo(0, RE − RA)",

        variables: [
          {
            symbol: "VR",
            description: "Valor restante.",
          },
          {
            symbol: "RE",
            description: "Meta financeira.",
          },
          {
            symbol: "RA",
            description: "Reserva atual.",
          },
        ],
      },

      {
        title: "Prazo para atingir a reserva",

        expression: "P = VR ÷ AM",

        description:
          "Quando o aporte mensal é positivo, o resultado é arredondado para cima até o próximo mês inteiro.",

        variables: [
          {
            symbol: "P",
            description: "Prazo estimado em meses.",
          },
          {
            symbol: "VR",
            description: "Valor restante para atingir a meta.",
          },
          {
            symbol: "AM",
            description: "Aporte mensal.",
          },
        ],
      },

      {
        title: "Progresso da reserva de emergência",

        expression: "PR = mínimo(100, RA ÷ RE × 100)",

        variables: [
          {
            symbol: "PR",
            description: "Progresso percentual da reserva.",
          },
          {
            symbol: "RA",
            description: "Reserva atual.",
          },
          {
            symbol: "RE",
            description: "Meta financeira.",
          },
        ],
      },

      {
        title: "Meses de proteção financeira atual",

        expression: "PA = RA ÷ DM",

        variables: [
          {
            symbol: "PA",
            description: "Meses de proteção disponíveis.",
          },
          {
            symbol: "RA",
            description: "Reserva atual.",
          },
          {
            symbol: "DM",
            description: "Despesas essenciais mensais.",
          },
        ],
      },
    ],

    examples: [
      {
        title: "Exemplo de reserva para seis meses",

        description:
          "Considere uma pessoa que possui despesas essenciais de R$ 2.500,00 por mês e deseja construir uma reserva para seis meses.",

        items: [
          {
            label: "Despesas mensais",
            value: "R$ 2.500,00",
          },
          {
            label: "Período de proteção",
            value: "6 meses",
          },
          {
            label: "Reserva atual",
            value: "R$ 3.000,00",
          },
          {
            label: "Aporte mensal",
            value: "R$ 500,00",
          },
        ],

        resultLabel: "Meta da reserva",

        result: "R$ 15.000,00",

        explanation:
          "Como já existem R$ 3.000,00 guardados, faltam R$ 12.000,00. Com aportes mensais de R$ 500,00, a meta será atingida em 24 meses, sem considerar rendimentos.",
      },

      {
        title: "Exemplo de reserva para doze meses",

        description:
          "Considere um profissional autônomo com despesas essenciais mensais de R$ 3.000,00 que deseja manter doze meses de proteção.",

        items: [
          {
            label: "Despesas mensais",
            value: "R$ 3.000,00",
          },
          {
            label: "Período de proteção",
            value: "12 meses",
          },
          {
            label: "Reserva atual",
            value: "R$ 12.000,00",
          },
          {
            label: "Aporte mensal",
            value: "R$ 1.000,00",
          },
        ],

        resultLabel: "Meta da reserva",

        result: "R$ 36.000,00",

        explanation:
          "O profissional já possui um terço da meta. Com aportes de R$ 1.000,00 por mês, precisará de mais 24 meses para atingir o objetivo.",
      },
    ],

    faqs: [
      {
        question: "Como calcular a reserva de emergência?",

        answer:
          "Multiplique suas despesas essenciais mensais pela quantidade de meses de proteção financeira desejada. Por exemplo, despesas de R$ 2.000,00 durante seis meses correspondem a uma reserva de R$ 12.000,00.",
      },

      {
        question: "Qual é o valor ideal da reserva de emergência?",

        answer:
          "Não existe um valor ideal universal. A meta depende das despesas essenciais, da estabilidade da renda, das responsabilidades financeiras e das circunstâncias de cada pessoa.",
      },

      {
        question: "Quem ganha R$ 3.000 precisa guardar quanto?",

        answer:
          "O cálculo deve utilizar as despesas essenciais, e não necessariamente o salário. Se as despesas forem de R$ 2.000,00 e a meta for de seis meses, a reserva necessária será de R$ 12.000,00.",
      },

      {
        question: "Posso começar uma reserva com pouco dinheiro?",

        answer:
          "Sim. A reserva pode ser construída gradualmente com contribuições compatíveis com o orçamento disponível.",
      },

      {
        question: "Quantos meses de despesas devo guardar?",

        answer:
          "Períodos de três a doze meses são referências comuns de planejamento. A quantidade adequada depende da estabilidade da renda, das responsabilidades familiares e dos riscos financeiros individuais.",
      },

      {
        question: "Autônomos precisam de uma reserva maior?",

        answer:
          "Profissionais com renda variável podem precisar avaliar uma proteção mais extensa devido à possibilidade de períodos sem recebimentos. A decisão depende da previsibilidade da renda e das despesas.",
      },

      {
        question: "A reserva de emergência deve considerar o salário?",

        answer:
          "O cálculo deve considerar principalmente as despesas essenciais mensais. O salário é importante para determinar a capacidade de realizar contribuições.",
      },

      {
        question: "Posso utilizar a reserva para comprar um carro?",

        answer:
          "Compras planejadas devem preferencialmente possuir uma reserva financeira própria. A reserva de emergência é destinada a necessidades inesperadas e relevantes.",
      },

      {
        question: "A calculadora considera rendimentos de investimentos?",

        answer:
          "Não. A projeção considera exclusivamente o valor já guardado e os aportes mensais informados, sem rendimentos, inflação ou retiradas.",
      },

      {
        question: "A calculadora de reserva de emergência é gratuita?",

        answer:
          "Sim. A calculadora do Renda GPS permite realizar simulações gratuitas e sem necessidade de cadastro.",
      },
    ],

    disclaimer: [
      "Os resultados apresentados possuem finalidade educativa e estimativa.",

      "O cálculo considera despesas essenciais e contribuições mensais constantes.",

      "A projeção não considera rendimentos financeiros, inflação, impostos ou retiradas.",

      "Os períodos de proteção apresentados são referências de planejamento e não representam recomendações individualizadas.",

      "A meta deve ser revisada sempre que houver mudanças relevantes na situação financeira.",

      "A ferramenta não recomenda produtos financeiros específicos e não substitui uma análise profissional individualizada.",
    ],

    relatedPosts: [
      "reserva-de-emergencia",
      "como-organizar-financas",
      "como-economizar-dinheiro",
      "renda-extra-online",
    ],
  },
];

// ==========================================
// FUNÇÕES AUXILIARES
// ==========================================

export function getToolContentBySlug(slug: string): ToolContent | undefined {
  return toolContents.find(content => content.slug === slug);
}

export function getAllToolContents(): ToolContent[] {
  return toolContents;
}
