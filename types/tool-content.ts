export interface ToolContentSection {
  title: string;
  paragraphs: string[];
  items?: string[];
}

export interface ToolFormulaVariable {
  symbol: string;
  description: string;
}

export interface ToolFormula {
  title: string;
  expression: string;
  description?: string;
  variables: ToolFormulaVariable[];
}

export interface ToolExampleItem {
  label: string;
  value: string;
}

export interface ToolExample {
  title: string;
  description: string;
  items: ToolExampleItem[];
  resultLabel: string;
  result: string;
  explanation?: string;
}

export interface ToolFAQItem {
  question: string;
  answer: string;
}

export interface ToolContent {
  slug: string;

  instructionsTitle: string;
  introduction: string[];
  steps: string[];

  sections: ToolContentSection[];

  formulas?: ToolFormula[];

  examples?: ToolExample[];

  faqs: ToolFAQItem[];

  disclaimer?: string[];

  relatedPosts?: string[];
}
