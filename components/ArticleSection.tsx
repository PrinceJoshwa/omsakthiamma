'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { ArrowRight, BookOpen, Calendar, User } from 'lucide-react';
import { articles } from '@/app/data/articlesData';

interface ArticlesSectionProps {
  slug?: string;
}

export default function ArticlesSection({ slug }: ArticlesSectionProps) {
  const targetArticle = articles.find(
    (item) =>
      item.id === '11' ||
      (slug ? item.slug.trim() === slug.trim() : false)
  );

  if (!targetArticle) {
    return null;
  }

  return (
    <section className="py-12 md:py-20 px-4 bg-white border-y border-orange-100">
      <div className="max-w-4xl mx-auto">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8"
        >
          <span className="px-4 py-1.5 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-wider uppercase mb-3 inline-block">
            Spiritual Article
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a1a1a] spiritual-text">
            {targetArticle.title}
          </h2>
          <div className="flex flex-wrap items-center justify-center gap-4 text-xs sm:text-sm text-gray-500 mt-3">
            <span className="inline-flex items-center gap-1 font-medium text-[#a7150b]">
              <User className="w-4 h-4" />
              {targetArticle.author}
            </span>
            <span className="inline-flex items-center gap-1">
              <Calendar className="w-4 h-4" />
              {targetArticle.date}
            </span>
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="bg-orange-50/40 rounded-2xl p-6 md:p-10 shadow-sm border border-orange-100"
        >
          <p className="text-gray-700 text-sm md:text-base leading-relaxed mb-6">
            {targetArticle.excerpt}
          </p>

          <Link
            href={`/articles/${targetArticle.slug}`}
            className="inline-flex items-center gap-2 px-6 py-3 bg-[#a7150b] text-white rounded-full text-sm md:text-base font-semibold hover:bg-[#8a0d08] transition-colors duration-300 group"
          >
            <BookOpen className="w-4 h-4" />
            Read More
            <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
          </Link>
        </motion.div>
      </div>
    </section>
  );
}