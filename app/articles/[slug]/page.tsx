import Link from 'next/link';
import { notFound } from 'next/navigation';
import { ArrowLeft, Calendar, User } from 'lucide-react';
import { articles } from '@/app/data/articlesData';

interface ArticlePageProps {
  params: Promise<{ slug: string }>;
}

export default async function ArticleDetailPage({ params }: ArticlePageProps) {
  const { slug } = await params;
  const article = articles.find((item) => item.slug === slug);

  if (!article) {
    notFound();
  }

  const paragraphs = article.content
    .split('\n')
    .map((line) => line.trim())
    .filter(Boolean);

  return (
    <main className="min-h-screen bg-orange-50/30 py-12 md:py-20 px-4">
      <article className="max-w-3xl mx-auto bg-white rounded-2xl shadow-lg border border-orange-100 p-6 sm:p-8 md:p-12">
        <Link
          href="/"
          className="inline-flex items-center gap-2 text-sm font-semibold text-[#a7150b] hover:underline mb-6"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Home
        </Link>

        <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-[#1a1a1a] mb-4 leading-snug">
          {article.title}
        </h1>

        <div className="flex flex-wrap items-center gap-4 text-xs sm:text-sm text-gray-500 pb-6 mb-8 border-b border-orange-100">
          <span className="inline-flex items-center gap-1.5 font-medium text-[#a7150b]">
            <User className="w-4 h-4" />
            {article.author}
          </span>
          <span className="inline-flex items-center gap-1.5">
            <Calendar className="w-4 h-4" />
            {article.date}
          </span>
        </div>

        <div className="space-y-4 text-gray-800 text-base md:text-lg leading-relaxed">
          {paragraphs.map((paragraph, index) => (
            <p key={index}>{paragraph}</p>
          ))}
        </div>
      </article>
    </main>
  );
}