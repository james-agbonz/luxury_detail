'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';

export default function Locations() {
  const t = useTranslations('HomePage.locations');

  return (
    <section className="py-32 px-8">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-5xl md:text-6xl font-light tracking-tight mb-8"
        >
          {t('title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-xl font-light text-white/70 max-w-2xl mx-auto"
        >
          {t('description')}
        </motion.p>
      </div>
    </section>
  );
}
