'use client';

import { motion } from 'framer-motion';
import { Video, Globe, Smartphone, Monitor } from 'lucide-react';

export interface BookingVideoItem {
  id: string;
  title: string;
  description: string;
  language: 'English' | 'Tamil';
  device: 'Mobile' | 'Desktop';
  videoUrl: string;
  posterUrl?: string;
}

interface IrumudiBookingVideosSectionProps {
  badgeText?: string;
  heading?: string;
  subheading?: string;
  videos?: BookingVideoItem[];
}

const DEFAULT_VIDEOS: BookingVideoItem[] = [
  // Mobile Booking (Tamil & English)
  {
    id: 'mobile-ta',
    title: 'மொபைல் மூலம் இருமுடி முன்பதிவு செய்யும் முறை',
    description: 'ஸ்மார்ட்போன் வழியாக ஆன்லைனில் இருமுடி பதிவு செய்வதற்கான படிப்படியான விளக்கம்.',
    language: 'Tamil',
    device: 'Mobile',
    videoUrl: 'https://res.cloudinary.com/dvd7o5nph/video/upload/v1796376114/WhatsApp_Video_2026-12-04_at_12.44.56_PM_vfojml.mp4',
  },
  {
    id: 'mobile-en',
    title: 'How to Book Irumudi on Mobile (Step-by-Step)',
    description: 'Complete guide to registering and downloading your Irumudi ticket using a mobile phone.',
    language: 'English',
    device: 'Mobile',
    videoUrl: 'https://res.cloudinary.com/dvd7o5nph/video/upload/v1796376117/WhatsApp_Video_2026-12-04_at_12.44.55_PM_2_nbmi4t.mp4',
  },

  // Desktop Booking (Tamil & English)
  {
    id: 'desktop-ta',
    title: 'கணினி (Desktop) மூலம் இருமுடி முன்பதிவு செய்யும் முறை',
    description: 'கம்ப்யூட்டர் அல்லது லேப்டாப் வழியாக இருமுடி முன்பதிவு செய்யும் முழுமையான வழிகாட்டி.',
    language: 'Tamil',
    device: 'Desktop',
    videoUrl: 'https://res.cloudinary.com/dvd7o5nph/video/upload/v1796376120/WhatsApp_Video_2026-12-04_at_12.44.55_PM_khosti.mp4',

  },
  {
    id: 'desktop-en',
    title: 'How to Book Irumudi on Desktop / Laptop',
    description: 'Step-by-step walkthrough for online Irumudi booking from a desktop or laptop browser.',
    language: 'English',
    device: 'Desktop',
    videoUrl: 'https://res.cloudinary.com/dvd7o5nph/video/upload/v1796376132/WhatsApp_Video_2026-12-04_at_12.44.55_PM_1_xa3pud.mp4',
  },
];

export default function IrumudiBookingVideosSection({
  badgeText = 'Booking Guide • இருமுடி முன்பதிவு',
  heading = 'How to Book Irumudi Online',
  subheading = 'Follow the step-by-step booking tutorials in Tamil and English for both Mobile and Desktop users.',
  videos = DEFAULT_VIDEOS,
}: IrumudiBookingVideosSectionProps) {
  const mobileVideos = videos.filter((v) => v.device === 'Mobile');
  const desktopVideos = videos.filter((v) => v.device === 'Desktop');

  const deviceGroups = [
    {
      key: 'Mobile',
      label: 'Mobile Booking • மொபைல் முன்பதிவு',
      icon: Smartphone,
      items: mobileVideos,
    },
    {
      key: 'Desktop',
      label: 'Desktop Booking • கணினி முன்பதிவு',
      icon: Monitor,
      items: desktopVideos,
    },
  ];

  return (
    <section className="py-12 md:py-20 px-4 bg-white border-b border-orange-100">
      <div className="max-w-7xl mx-auto">
        {/* Main Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
          className="text-center mb-10 md:mb-14"
        >
          <span className="inline-flex items-center gap-1.5 px-4 py-1 bg-red-100 text-[#a7150b] rounded-full text-xs font-bold tracking-wider uppercase mb-4">
            <Video className="w-3.5 h-3.5" />
            {badgeText}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold text-[#1a1a1a] spiritual-text">
            {heading}
          </h2>
          <p className="text-gray-600 mt-3 max-w-2xl mx-auto text-sm md:text-base">
            {subheading}
          </p>
        </motion.div>

        {/* Device Groups: 1. Mobile (Tamil & English), 2. Desktop (Tamil & English) */}
        <div className="space-y-12 md:space-y-14">
          {deviceGroups.map((group) => {
            const DeviceIcon = group.icon;
            return (
              <div key={group.key}>
                {/* Group Subheader */}
                <div className="flex items-center gap-3 mb-6 pb-3 border-b border-orange-100">
                  <div className="p-2.5 rounded-xl bg-red-50 text-[#a7150b]">
                    <DeviceIcon className="w-5 h-5" />
                  </div>
                  <h3 className="text-xl md:text-2xl font-bold text-[#1a1a1a]">
                    {group.label}
                  </h3>
                </div>

                {/* 2-Column Row: Tamil & English */}
                <div className="grid md:grid-cols-2 gap-6 md:gap-8">
                  {group.items.map((video, idx) => (
                    <motion.div
                      key={video.id}
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      transition={{ duration: 0.5, delay: idx * 0.1 }}
                      viewport={{ once: true }}
                      className="bg-orange-50/40 rounded-2xl overflow-hidden shadow-md border border-orange-100 flex flex-col"
                    >
                      {/* Responsive 16:9 Cloudinary Video Player */}
                      <div className="relative w-full aspect-video bg-black">
                        <video
                          src={video.videoUrl}
                          poster={video.posterUrl}
                          controls
                          preload="metadata"
                          playsInline
                          className="w-full h-full object-contain"
                        />
                      </div>

                      {/* Card Body */}
                      <div className="p-5 md:p-6 flex-1 flex flex-col justify-between">
                        <div>
                          <div className="flex flex-wrap items-center gap-2 mb-2.5">
                            <span className="inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold bg-white text-gray-800 border border-orange-200">
                              <DeviceIcon className="w-3 h-3 text-[#a7150b]" />
                              {video.device}
                            </span>
                            <span
                              className={`inline-flex items-center gap-1 px-3 py-0.5 rounded-full text-xs font-bold ${
                                video.language === 'Tamil'
                                  ? 'bg-amber-100 text-amber-800'
                                  : 'bg-red-100 text-[#a7150b]'
                              }`}
                            >
                              <Globe className="w-3 h-3" />
                              {video.language === 'Tamil' ? 'தமிழ் • Tamil' : 'English'}
                            </span>
                          </div>
                          <h4 className="text-lg md:text-xl font-bold text-[#1a1a1a] mb-2 leading-snug">
                            {video.title}
                          </h4>
                          <p className="text-sm text-gray-600 leading-relaxed">
                            {video.description}
                          </p>
                        </div>
                      </div>
                    </motion.div>
                  ))}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}