'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useTranslations } from 'next-intl';
import Link from 'next/link';
import { useLocale } from 'next-intl';

const services = [
  {
    key: 'homeCleaning',
    image: '/images/hero/home-cleaning.jpg',
  },
  {
    key: 'officeCleaning',
    image: '/images/hero/office-cleaning.jpg',
  },
  {
    key: 'carDetailing',
    image: '/images/hero/car-detailing.jpg',
  },
  {
    key: 'tireChange',
    image: '/images/hero/tire-change.jpg',
  },
];

export default function HeroSlider() {
  const t = useTranslations('HomePage.hero');
  const locale = useLocale();
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex((prev) => (prev + 1) % services.length);
    }, 5000);

    return () => clearInterval(interval);
  }, []);

  return (
    <section className="relative h-screen w-full overflow-hidden">
      {/* Background Image Slider */}
      <AnimatePresence mode="wait">
        <motion.div
          key={currentIndex}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 1.5, ease: [0.42, 0, 0.58, 1] }}
          className="absolute inset-0 bg-gradient-to-b from-lustra-black/70 via-lustra-black/50 to-lustra-black"
        >
          {/* Placeholder for actual images */}
          <div className="absolute inset-0 bg-lustra-text/20" />
        </motion.div>
      </AnimatePresence>

      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center h-full max-w-7xl mx-auto px-8">
        <div className="text-center">
          <motion.h1
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-6xl md:text-8xl font-light tracking-tight mb-6"
          >
            {t('title')}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
            className="text-xl md:text-2xl font-light text-white/80 mb-12 max-w-3xl mx-auto"
          >
            {t('subtitle')}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1.0, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <Link
              href={`/${locale}/booking`}
              className="inline-block bg-white text-lustra-black px-12 py-4 text-lg font-light tracking-tight hover:bg-white/90 transition-all duration-500"
            >
              {t('cta')}
            </Link>
          </motion.div>
        </div>
      </div>

      {/* Slider Indicators */}
      <div className="absolute bottom-12 left-1/2 transform -translate-x-1/2 flex gap-3 z-20">
        {services.map((_, index) => (
          <button
            key={index}
            onClick={() => setCurrentIndex(index)}
            className={`h-1 transition-all duration-500 ${
              index === currentIndex
                ? 'w-12 bg-white'
                : 'w-6 bg-white/30 hover:bg-white/50'
            }`}
          />
        ))}
      </div>
    </section>
  );
}
