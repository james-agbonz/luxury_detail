'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

const steps = ['step1', 'step2', 'step3'];

const containerVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.2,
    },
  },
};

const stepVariants = {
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

export default function HowItWorks() {
  const t = useTranslations('HomePage.howItWorks');

  return (
    <section className="py-32 px-8 bg-lustra-black/50">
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
          className="grid grid-cols-1 md:grid-cols-3 gap-12"
        >
          {steps.map((step, index) => (
            <motion.div
              key={step}
              variants={stepVariants}
              className="text-center"
            >
              <div className="mb-8">
                <span className="text-8xl font-light text-white/20">
                  {String(index + 1).padStart(2, '0')}
                </span>
              </div>
              <h3 className="text-3xl font-light tracking-tight mb-6">
                {t(`${step}.title`)}
              </h3>
              <p className="text-lg font-light text-white/70 max-w-sm mx-auto">
                {t(`${step}.description`)}
              </p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
