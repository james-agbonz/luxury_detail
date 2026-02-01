'use client';

import { useLocale } from 'next-intl';
import { usePathname, useRouter } from 'next/navigation';
import { motion } from 'framer-motion';

export default function LanguageToggle() {
  const locale = useLocale();
  const router = useRouter();
  const pathname = usePathname();

  const toggleLocale = () => {
    const newLocale = locale === 'en' ? 'fr' : 'en';
    const newPath = pathname.replace(`/${locale}`, `/${newLocale}`);
    router.push(newPath);
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
      className="fixed top-8 right-8 z-50"
    >
      <button
        onClick={toggleLocale}
        className="bg-lustra-black/80 backdrop-blur-sm border border-white/10 rounded-full px-6 py-2 text-sm font-light tracking-tight hover:border-white/30 transition-all duration-500"
      >
        <span className="opacity-50">{locale === 'en' ? 'EN' : 'FR'}</span>
        <span className="mx-2">|</span>
        <span>{locale === 'en' ? 'FR' : 'EN'}</span>
      </button>
    </motion.div>
  );
}
