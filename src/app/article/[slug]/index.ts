import { client } from "@/sanity/lib/client";

interface Article {
  id: string;
  title: string;
  content: string;
  author: {
    id: string;
    name: string;
    image: string;
  };
  publishedAt: string;
  imageUrl?: string;
}

export async function getArticleBySlug(slug: string): Promise<Article> {
  const query = `*[_type == "article" && slug.current == $slug][0]{
    id,
    title,
    content,
    author->{
      id,
      name,
      image
    },
    publishedAt,
    imageUrl
  }`;

  const article = await client.fetch(query, { slug });
  return article;
}

export const articlesQuery = `*[_type == "article"]{
  id,
  title,
  slug,
  content,
  author->{
    id,
    name,
    image
  },
  publishedAt,
  imageUrl
}`;

export const authorsQuery = `*[_type == "author"]{
  id,
  name,
  image,
  bio,
  slug
}`;

export const authorBySlugWithArticlesQuery = `*[_type == "author" && slug.current == $slug][0]{
  id,
  name,
  image,
  bio,
  slug,
  "articles": *[_type == "article" && author._ref == ^._id] | order(publishedAt desc) {
    id,
    title,
    content,
    publishedAt,
    imageUrl
  }
}`;

export const tagsQuery = `*[_type == "tag"]{
  id,
  name,
  slug
}`;

export const tagBySlugWithArticlesQuery = `*[_type == "tag" && slug.current == $slug][0]{
  id,
  name,
  slug,
  "articles": *[_type == "article" && references(^._id)] | order(publishedAt desc) {
    id,
    title,
    content,
    publishedAt,
    imageUrl
  }
}`;
