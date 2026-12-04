'use client';

import { motion } from 'framer-motion';
import Image from 'next/image';
import { Sparkles } from 'lucide-react';

interface ArulvakkuBannerSectionProps {
  imageSrc?: string;
  imageAlt?: string;
  badgeText?: string;
  heading?: string;
  tamilQuote?: string;
  englishSummary?: string;
  attribution?: string;
}

export default function ArulvakkuBannerSection({
  imageSrc = 'https://res.cloudinary.com/dvd7o5nph/image/upload/v1796375530/WhatsApp_Image_2026-12-02_at_4.55.34_PM_c4n3pm.jpg',
  imageAlt = 'இருமுடி செலுத்திய பின் - அன்னையின் அருள்வாக்கு',
  badgeText = 'அன்னையின் அருள்வாக்கு • Irumudi Guidance',
  heading = 'இருமுடி செலுத்திய பின்...',
  tamilQuote = '"மகனே! நீ இருமுடி செலுத்தியபின் நேராக உன்னுடைய வீட்டிற்குச் செல். மற்ற ஆலயங்களுக்கோ, சுற்றுலா தலங்களுக்கோ செல்ல வேண்டாம். நான் உனக்கு கொடுக்கின்ற அருள் சிதறிப்போகின்றது மகனே!"',
  englishSummary = 'After offering Irumudi, return straight home rather than visiting other temples or tourist spots so divine grace remains intact.',
  attribution = '- அன்னையின் அருள்வாக்கு',
}: ArulvakkuBannerSectionProps) {
  return (
    <section className="py-12 md:py-20 px-4 bg-orange-50/40 border-y border-orange-100">
      <div className="max-w-7xl mx-auto">
        <div className="grid lg:grid-cols-12 gap-8 md:gap-10 items-center bg-white rounded-2xl p-6 md:p-10 shadow-lg border border-orange-100">
          {/* Poster Image */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            viewport={{ once: true }}
            className="lg:col-span-5"
          >
            <div className="relative w-full max-w-md mx-auto rounded-xl overflow-hidden shadow-md border-2 border-orange-100 bg-orange-50">
              <Image
                src={imageSrc}
                alt={imageAlt}
                width={800}
                height={1100}
                className="w-full h-auto object-cover"
              />
            </div>
          </motion.div>

          {/* Content & Guidance */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.15 }}
            viewport={{ once: true }}
            className="lg:col-span-7 space-y-5 text-left"
          >
            <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-wider uppercase">
              <Sparkles className="w-3.5 h-3.5" />
              {badgeText}
            </span>

            <h2 className="text-2xl md:text-4xl font-bold text-[#a7150b] leading-snug">
              {heading}
            </h2>

            <blockquote className="p-5 rounded-xl bg-orange-50/70 border-l-4 border-[#a7150b] text-gray-800 font-medium text-base md:text-lg leading-relaxed">
              {tamilQuote}
            </blockquote>

            <p className="text-sm md:text-base text-gray-600 leading-relaxed">
              {englishSummary}
            </p>

            <div className="pt-2">
              <span className="text-sm md:text-base font-bold text-[#a7150b]">
                {attribution}
              </span>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}