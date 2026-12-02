export type ProductType =
  | "curso"
  | "ebook"
  | "planilha"
  | "software"
  | "template"
  | "kit";

export type ProductPlatform =
  | "hotmart"
  | "kiwify"
  | "eduzz"
  | "monetizze"
  | "propria"
  | "outra";

export interface Product {
  slug: string;
  name: string;
  description: string;

  type: ProductType;
  category: string;
  platform: ProductPlatform;

  image: string;
  imageAlt: string;

  price?: number;
  originalPrice?: number;

  affiliate: boolean;
  checkoutUrl?: string;

  featured: boolean;
  active: boolean;

  benefits: string[];

  seoTitle: string;
  seoDescription: string;
}
