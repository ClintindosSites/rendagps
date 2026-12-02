import "server-only";

import fs from "node:fs";
import path from "node:path";

import matter from "gray-matter";
import readingTime from "reading-time";

import type { Post, PostMetadata } from "@/types/post";
import GithubSlugger from "github-slugger";
import { unified } from "unified";
import remarkParse from "remark-parse";
import remarkMdx from "remark-mdx";
import { visit } from "unist-util-visit";
import { toString } from "mdast-util-to-string";

import type { TableOfContentsItem } from "@/types/post";

const postsDirectory = path.join(process.cwd(), "content", "blog");

function getPostFiles(): string[] {
  if (!fs.existsSync(postsDirectory)) {
    return [];
  }

  return fs.readdirSync(postsDirectory).filter(file => file.endsWith(".mdx"));
}

function getReadingTime(content: string): string {
  const stats = readingTime(content);

  const minutes = Math.max(1, Math.ceil(stats.minutes));

  return `${minutes} min de leitura`;
}

function readPost(slug: string): Post | null {
  // Impede acesso a arquivos fora do diretório.
  if (!/^[a-z0-9-]+$/.test(slug)) {
    return null;
  }

  const fullPath = path.join(postsDirectory, `${slug}.mdx`);

  if (!fs.existsSync(fullPath)) {
    return null;
  }

  const fileContents = fs.readFileSync(fullPath, "utf8");

  const { data, content } = matter(fileContents);

  if (
    data.published !== true ||
    typeof data.title !== "string" ||
    typeof data.description !== "string" ||
    typeof data.date !== "string" ||
    Number.isNaN(Date.parse(data.date)) ||
    typeof data.image !== "string" ||
    typeof data.imageAlt !== "string" ||
    typeof data.author !== "string" ||
    typeof data.category !== "string"
  ) {
    return null;
  }

  return {
    slug,

    title: data.title,
    description: data.description,

    seoTitle: data.seoTitle,
    seoDescription: data.seoDescription,

    image: data.image,
    imageAlt: data.imageAlt,

    date: data.date,
    updatedAt: data.updatedAt,

    author: data.author,
    category: data.category,

    tags: Array.isArray(data.tags)
      ? data.tags.filter((tag: unknown) => typeof tag === "string")
      : [],

    featured: data.featured === true,
    published: true,
    adsense: data.adsense === true,

    relatedProducts: Array.isArray(data.relatedProducts)
      ? data.relatedProducts
      : [],

    relatedTools: Array.isArray(data.relatedTools) ? data.relatedTools : [],

    readingTime: getReadingTime(content),

    content,
  };
}

export function getPostBySlug(slug: string): Post | null {
  return readPost(slug);
}

export function getAllPosts(): PostMetadata[] {
  return getPostFiles()
    .map(file => readPost(file.replace(/\.mdx$/, "")))
    .filter((post): post is Post => post !== null)
    .map(({ content, ...metadata }) => {
      void content;

      return metadata;
    })
    .sort((a, b) => new Date(b.date).getTime() - new Date(a.date).getTime());
}

export function getFeaturedPosts(limit = 3): PostMetadata[] {
  return getAllPosts()
    .filter(post => post.featured)
    .slice(0, limit);
}

export function getLatestPosts(limit = 6): PostMetadata[] {
  return getAllPosts().slice(0, limit);
}

export function getPostsByCategory(category: string): PostMetadata[] {
  return getAllPosts().filter(post => post.category === category);
}

export function getPostsByAuthor(author: string): PostMetadata[] {
  return getAllPosts().filter(post => post.author === author);
}

export function getRelatedPosts(
  currentSlug: string,
  limit = 3
): PostMetadata[] {
  const currentPost = getPostBySlug(currentSlug);

  if (!currentPost) {
    return [];
  }

  return getAllPosts()
    .filter(post => post.slug !== currentSlug)
    .map(post => {
      const sharedTags = post.tags.filter(tag =>
        currentPost.tags.includes(tag)
      ).length;

      const sameCategory = post.category === currentPost.category;

      return {
        post,
        score: (sameCategory ? 3 : 0) + sharedTags,
      };
    })
    .filter(item => item.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)
    .map(item => item.post);
}

function normalizeText(value: string): string {
  return value
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "")
    .toLowerCase()
    .trim();
}

export function searchPosts(query: string): PostMetadata[] {
  const normalizedQuery = normalizeText(query);

  if (!normalizedQuery) {
    return getAllPosts();
  }

  return getAllPosts().filter(post => {
    const searchableText = normalizeText(
      [post.title, post.description, post.category, ...post.tags].join(" ")
    );

    return normalizedQuery
      .split(/\s+/)
      .every(term => searchableText.includes(term));
  });
}

export function getAllPostSlugs(): string[] {
  return getAllPosts().map(post => post.slug);
}
export function getTableOfContents(content: string): TableOfContentsItem[] {
  const slugger = new GithubSlugger();

  const headings: TableOfContentsItem[] = [];

  const tree = unified().use(remarkParse).use(remarkMdx).parse(content);

  visit(tree, "heading", node => {
    const title = toString(node);
    const id = slugger.slug(title);

    if (node.depth !== 2 && node.depth !== 3) {
      return;
    }

    headings.push({
      id,
      title,
      level: node.depth,
    });
  });

  return headings;
}
