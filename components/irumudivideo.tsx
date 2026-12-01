'use client';

import { motion } from 'framer-motion';

export default function IrumudiVideoSection() {
  return (
    <section className="py-12 md:py-20 px-4 bg-gradient-to-b from-orange-50/60 to-white border-y border-orange-100">
      <div className="max-w-4xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-8 md:mb-10"
        >
          <span className="px-4 py-1.5 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-wider uppercase mb-3 inline-block">
            Sacred Guidelines
          </span>
          <h2 className="text-2xl md:text-4xl font-bold text-[#1a1a1a] spiritual-text leading-snug">
            சக்தி மாலை இருமுடி விரத முறைகள்!
          </h2>
          <p className="text-gray-600 mt-2 text-sm md:text-base max-w-xl mx-auto">
            Sakthi Maalai Irumudi Vratham Guidelines & Observances
          </p>
        </motion.div>

        {/* Video Frame (9:16 Vertical Aspect Ratio for YouTube Shorts) */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          whileInView={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.1 }}
          viewport={{ once: true }}
          className="flex justify-center"
        >
          <div className="w-full max-w-[340px] sm:max-w-[380px] bg-white p-2.5 sm:p-3 rounded-2xl shadow-xl border border-orange-100">
            <div className="relative w-full aspect-[9/16] rounded-xl overflow-hidden bg-black">
              <iframe
                src="https://www.youtube.com/embed/g0do1xayDCI"
                title="சக்தி மாலை இருமுடி விரத முறைகள்!"
                allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                referrerPolicy="strict-origin-when-cross-origin"
                allowFullScreen
                className="absolute inset-0 w-full h-full border-0"
              />
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}