'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const services = [
  { key: 'homeCleaning', image: '/images/services/home.jpg' },
  { key: 'officeCleaning', image: '/images/services/office.jpg' },
  { key: 'carDetailing', image: '/images/services/car.jpg' },
  { key: 'tireChange', image: '/images/services/tire.jpg' },
];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
    },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 40 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 1.0,
      ease: [0.25, 0.1, 0.25, 1] as const,
    },
  },
};

export default function ServiceCards() {
  const t = useTranslations('HomePage.services');

  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-5xl md:text-6xl font-light tracking-tight text-center mb-24"
        >
          {t('title')}
        </motion.h2>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, amount: 0.1 }}
          className="grid grid-cols-1 md:grid-cols-2 gap-12"
        >
          {services.map((service) => (
            <motion.div
              key={service.key}
              variants={cardVariants}
              className="group relative h-96 overflow-hidden cursor-pointer"
            >
              {/* Faded Background Image */}
              <div className="absolute inset-0 bg-gradient-to-b from-lustra-text/30 to-lustra-black/90 group-hover:from-lustra-text/20 transition-all duration-700" />

              {/* Content */}
              <div className="relative z-10 h-full flex flex-col justify-end p-12">
                <h3 className="text-4xl font-light tracking-tight mb-4">
                  {t(`${service.key}.name`)}
                </h3>
                <p className="text-lg font-light text-white/70">
                  {t(`${service.key}.description`)}
                </p>
              </div>

              {/* Hover Effect */}
              <motion.div
                className="absolute inset-0 border border-white/0 group-hover:border-white/20 transition-all duration-700"
              />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
