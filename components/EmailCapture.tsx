'use client';

import { motion } from 'framer-motion';
import { useTranslations } from 'next-intl';
import { useState } from 'react';

export default function EmailCapture() {
  const t = useTranslations('HomePage.emailCapture');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<'idle' | 'success' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    // TODO: Implement email capture logic (e.g., send to API)
    setStatus('success');
    setEmail('');
    setTimeout(() => setStatus('idle'), 3000);
  };

  return (
    <section className="py-32 px-8 bg-lustra-black/50">
      <div className="max-w-4xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-5xl md:text-6xl font-light tracking-tight mb-6"
        >
          {t('title')}
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.2, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          className="text-lg font-light text-white/70 mb-12"
        >
          {t('subtitle')}
        </motion.p>

        <motion.form
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.0, delay: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
          viewport={{ once: true, amount: 0.2 }}
          onSubmit={handleSubmit}
          className="flex flex-col md:flex-row gap-4 max-w-2xl mx-auto"
        >
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder={t('placeholder')}
            required
            className="flex-1 bg-white/5 border border-white/10 px-6 py-4 text-lg font-light tracking-tight focus:outline-none focus:border-white/30 transition-all duration-500"
          />
          <button
            type="submit"
            className="bg-white text-lustra-black px-12 py-4 text-lg font-light tracking-tight hover:bg-white/90 transition-all duration-500"
          >
            {t('button')}
          </button>
        </motion.form>

        {status === 'success' && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mt-6 text-lustra-blue font-light"
          >
            Thank you for subscribing!
          </motion.p>
        )}
      </div>
    </section>
  );
}
