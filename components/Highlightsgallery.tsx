'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';
import { X, ZoomIn } from 'lucide-react';

const trainScheduleImages = [
  {
    src: 'https://res.cloudinary.com/dvd7o5nph/image/upload/v1795589376/WhatsApp_Image_2026-11-23_at_6.16.27_PM_1_ke05fw.jpg', // Replace with 1st train schedule image
    alt: 'Special train schedule timetable 1',
    width: 1200,
    height: 1600,
  },
  {
    src: 'https://res.cloudinary.com/dvd7o5nph/image/upload/v1795589376/WhatsApp_Image_2026-11-23_at_6.16.27_PM_yfnj85.jpg', // Replace with 2nd train schedule image
    alt: 'Special train schedule timetable 2',
    width: 1200,
    height: 1600,
  },
];

const standaloneHighlight = {
  src: 'https://res.cloudinary.com/dvd7o5nph/image/upload/v1795589375/WhatsApp_Image_2026-11-23_at_6.16.28_PM_y42ucw.jpg', // Replace with the 3rd image
  alt: 'Special event update',
  width: 1200,
  height: 900,
};

export default function HighlightsGallery() {
  const [selectedImage, setSelectedImage] = useState<{ src: string; alt: string } | null>(null);

  return (
    <section className="py-12 md:py-20 px-4 bg-orange-50/40">
      <div className="max-w-7xl mx-auto space-y-16">
        {/* ROW 1: 2 Images Side-by-Side (Train Schedules) */}
        <div>
          <div className="text-center mb-10 space-y-3">
            <span className="inline-block px-5 py-1.5 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-widest uppercase shadow-sm border border-red-200">
              Om Sakthi
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a]">
              Special Train <span className="text-[#a7150b]">Schedule</span>
            </h2>
            <p className="text-sm text-gray-600">
              Tap or click either schedule to zoom in.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 md:gap-8 items-start">
            {trainScheduleImages.map((item, idx) => (
              <motion.div
                key={idx}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: idx * 0.1 }}
                viewport={{ once: true, amount: 'some' }}
                onClick={() => setSelectedImage({ src: item.src, alt: item.alt })}
                className="relative rounded-2xl overflow-hidden shadow-xl border-[4px] border-[#ffc107] bg-white cursor-zoom-in group"
              >
                <Image
                  src={item.src}
                  alt={item.alt}
                  width={item.width}
                  height={item.height}
                  className="w-full h-auto object-contain bg-white"
                  unoptimized
                />
                <div className="absolute bottom-3 right-3 bg-black/75 text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
                  <ZoomIn className="w-4 h-4" />
                  Zoom
                </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* ROW 2: 1 Centered Image (Separate Update) */}
        <div className="pt-8 border-t border-orange-200/70">
          <div className="text-center mb-8 space-y-3">
            <span className="inline-block px-5 py-1.5 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-widest uppercase shadow-sm border border-red-200">
              Important Message from MASM                                                         
            </span>
            <h2 className="text-3xl md:text-4xl font-extrabold text-[#1a1a1a]">
              Event <span className="text-[#a7150b]">Update</span>
            </h2>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            viewport={{ once: true, amount: 'some' }}
            onClick={() => setSelectedImage({ src: standaloneHighlight.src, alt: standaloneHighlight.alt })}
            className="relative rounded-2xl overflow-hidden shadow-xl border-[4px] border-[#ffc107] bg-white max-w-3xl mx-auto cursor-zoom-in group"
          >
            <Image
              src={standaloneHighlight.src}
              alt={standaloneHighlight.alt}
              width={standaloneHighlight.width}
              height={standaloneHighlight.height}
              className="w-full h-auto object-contain bg-white"
              unoptimized
            />
            <div className="absolute bottom-3 right-3 bg-black/75 text-white text-xs font-medium px-3 py-1.5 rounded-full flex items-center gap-1.5 opacity-90 group-hover:opacity-100">
              <ZoomIn className="w-4 h-4" />
              Zoom
            </div>
          </motion.div>
        </div>
      </div>

      {/* Full-Size Zoom Modal */}
      <AnimatePresence>
        {selectedImage && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedImage(null)}
            className="fixed inset-0 z-50 bg-black/85 flex items-center justify-center p-4 overflow-y-auto"
          >
            <div
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-5xl w-full bg-white rounded-2xl p-2 md:p-4 shadow-2xl my-auto"
            >
              <button
                onClick={() => setSelectedImage(null)}
                aria-label="Close preview"
                className="absolute top-3 right-3 z-10 bg-black/75 hover:bg-black text-white p-2 rounded-full"
              >
                <X className="w-5 h-5" />
              </button>
              <img
                src={selectedImage.src}
                alt={selectedImage.alt}
                className="w-full h-auto max-h-[85vh] object-contain mx-auto"
              />
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}