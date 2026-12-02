export interface Author {
  slug: string;
  name: string;
  role: string;
  bio: string;
  image?: string;
  website?: string;
  linkedin?: string;
}

export const authors: Author[] = [
  {
    slug: "equipe-renda-gps",

    name: "Equipe Renda GPS",

    role: "Equipe editorial",

    bio: "O Renda GPS produz conteúdos educativos sobre organização financeira, renda extra, empreendedorismo e desenvolvimento profissional, com o objetivo de tornar o conhecimento financeiro mais acessível.",

    image: "/logo.png",
  },
];

export function getAuthorBySlug(slug: string) {
  return authors.find(author => author.slug === slug);
}

export function getAllAuthors() {
  return authors;
}
