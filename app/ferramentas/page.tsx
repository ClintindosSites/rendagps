import type { Metadata } from "next";

import ToolsHero from "@/app/components/tools/ToolsHero";
import ToolsCategories from "@/app/components/tools/ToolsCategories";
import ToolsGrid from "@/app/components/tools/ToolsGrid";
import ToolsAbout from "@/app/components/tools/ToolsAbout";
import AdSlot from "@/app/components/blog/AdSlot";
import Newsletter from "@/app/components/home/Newsletter";

import { tools } from "@/data/tools";
import { getAllCategories } from "@/data/categories";
import { site } from "@/data/site";

interface PageProps {
  searchParams: Promise<{
    q?: string | string[];
    categoria?: string | string[];
  }>;
}

const title = "Calculadoras e ferramentas financeiras gratuitas";
const description = "Explore calculadoras financeiras gratuitas para simular juros compostos, salário líquido, férias, décimo terceiro, preços de venda e reserva de emergência.";
const pageUrl = new URL("/ferramentas", site.url).href;

function getParam(value?: string | string[]): string {
  return (Array.isArray(value) ? value[0] ?? "" : value ?? "").trim();
}

function normalize(value: string): string {
  return value.normalize("NFD").replace(/[\u0300-\u036f]/g, "").toLocaleLowerCase("pt-BR");
}

function getPageData(params: Awaited<PageProps["searchParams"]>) {
  const allTools = tools;
  const categories = getAllCategories();
  const query = getParam(params.q).slice(0, 120);
  const requestedCategory = getParam(params.categoria);
  const category = categories.find(item => item.slug === requestedCategory && allTools.some(tool => tool.category === item.slug));
  const activeCategory = category?.slug ?? "";
  const words = normalize(query).split(/\s+/).filter(Boolean);

  const filteredTools = allTools.filter(tool => {
    if (activeCategory && tool.category !== activeCategory) return false;
    const categoryName = categories.find(item => item.slug === tool.category)?.name ?? "";
    const searchable = normalize([tool.name, tool.description, tool.slug.replace(/-/g, " "), tool.category.replace(/-/g, " "), categoryName].join(" "));
    return words.every(word => searchable.includes(word));
  });

  return { allTools, filteredTools, query, activeCategory, category,
    hasFilters: Boolean(query || requestedCategory) };
}

export async function generateMetadata({ searchParams }: PageProps): Promise<Metadata> {
  const { query, category, hasFilters, allTools } = getPageData(await searchParams);
  const pageTitle = query ? `Pesquisa de ferramentas: ${query}` : category ? `Ferramentas financeiras — ${category.name}` : title;

  return {
    title: pageTitle,
    description,
    alternates: { canonical: pageUrl },
    robots: { index: !hasFilters && allTools.length > 0, follow: true },
    openGraph: {
      type: "website",
      title: pageTitle,
      description,
      url: pageUrl,
      siteName: site.name,
      locale: "pt_BR",
    },
    twitter: { card: "summary", title: pageTitle, description },
  };
}

export default async function ToolsPage({ searchParams }: PageProps) {
  const { allTools, filteredTools, query, activeCategory, hasFilters } = getPageData(await searchParams);

  const jsonLd = {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "CollectionPage",
        "@id": `${pageUrl}#webpage`,
        name: title,
        description,
        url: pageUrl,
        inLanguage: "pt-BR",
        breadcrumb: { "@id": `${pageUrl}#breadcrumb` },
        mainEntity: { "@id": `${pageUrl}#tools` },
      },
      {
        "@type": "BreadcrumbList",
        "@id": `${pageUrl}#breadcrumb`,
        itemListElement: [
          { "@type": "ListItem", position: 1, name: "Início", item: new URL("/", site.url).href },
          { "@type": "ListItem", position: 2, name: "Ferramentas financeiras", item: pageUrl },
        ],
      },
      {
        "@type": "ItemList",
        "@id": `${pageUrl}#tools`,
        numberOfItems: allTools.length,
        itemListElement: allTools.map((tool, index) => ({
          "@type": "ListItem",
          position: index + 1,
          name: tool.name,
          url: new URL(`/ferramentas/${tool.slug}`, site.url).href,
        })),
      },
    ],
  };

  return (
    <main className="bg-background">
      {!hasFilters && allTools.length > 0 && (
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }}
        />
      )}

      <ToolsHero totalTools={allTools.length} query={query} />

      <ToolsCategories tools={allTools} activeCategory={activeCategory} query={query} />

      <ToolsGrid tools={filteredTools} query={query} activeCategory={activeCategory} />

      {!hasFilters && filteredTools.length > 0 && (
        <AdSlot placement="tools" className="mx-auto max-w-7xl px-5 md:px-8" />
      )}

      <ToolsAbout />
      <Newsletter />
    </main>
  );
}
