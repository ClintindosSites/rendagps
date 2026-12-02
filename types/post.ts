export interface PostMetadata {
  slug: string;

  title: string;
  description: string;

  seoTitle?: string;
  seoDescription?: string;

  image: string;
  imageAlt: string;

  date: string;
  updatedAt?: string;

  author: string;
  category: string;
  tags: string[];

  featured: boolean;
  published: boolean;
  adsense: boolean;

  relatedProducts?: string[];
  relatedTools?: string[];

  readingTime: string;
}

export interface Post extends PostMetadata {
  content: string;
}

export interface TableOfContentsItem {
  id: string;
  title: string;
  level: number;
}
