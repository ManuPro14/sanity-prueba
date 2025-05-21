import React from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { urlFor } from '../sanity/client';

export default function ArticleCard({ article }: { article: any }) {
  const formatDate = (dateString: string) => {
    const options = { year: 'numeric', month: 'long', day: 'numeric' } as const;
    return new Date(dateString).toLocaleDateString('es-ES', options);
  };

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden transition-shadow hover:shadow-lg">
      <Link href={`/articulo/${article.slug.current}`}>
        <a>
          {article.mainImage && (
            <div className="relative w-full h-48">
              <Image
                src={urlFor(article.mainImage).width(600).height(400).url()}
                alt={article.title}
                layout="fill"
                objectFit="cover"
              />
            </div>
          )}

          <div className="p-5">
            <h2 className="text-xl font-bold text-gray-800 mb-2 line-clamp-2">
              {article.title}
            </h2>
            
            {article.description && (
              <p className="text-gray-600 mb-4 line-clamp-3">
                {article.description}
              </p>
            )}
            
            <div className="flex justify-between items-center text-sm text-gray-500">
              <span>{article.authorName}</span>
              {article.publishedAt && (
                <span>{formatDate(article.publishedAt)}</span>
              )}
            </div>
          </div>
        </a>
      </Link>
    </div>
  );
}