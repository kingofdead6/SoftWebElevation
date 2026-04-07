import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const ctaVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
  hover: {
    scale: 1.05,
    boxShadow: '0 0 30px rgba(34, 211, 238, 0.6)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const CallToAction = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].callToAction;

  return (
    <section className="py-20 px-6 sm:px-8 flex mt-0 md:-mt-20">
      <div className="max-w-7xl mx-auto text-center">
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white mb-4 tracking-tight"
        >
          {t.title} <span className="text-cyan-300 bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, delay: 0.2, ease: [0.4, 0, 0.2, 1] }}
          className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-12 leading-relaxed"
        >
          {t.subtitle}
        </motion.p>
        <motion.div
          initial="hidden"
          animate="visible"
          whileHover="hover"
          variants={ctaVariants}
          className="relative bg-gray-800 bg-opacity-50 p-8 rounded-xl shadow-2xl border border-cyan-500/30 hover:border-blue-300/50 transition-all duration-500 overflow-hidden"
        >
          <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/15 to-transparent opacity-0 hover:opacity-100 rounded-xl transition-opacity duration-500"></div>
          <div className="absolute inset-0 shadow-[0_0_20px_rgba(34,211,238,0.4)_inset] opacity-50 rounded-xl"></div>
          <a
            href="/consultation"
            className="relative z-10 inline-block bg-gradient-to-r from-cyan-300 to-blue-500 text-white font-semibold text-lg py-4 px-8 rounded-lg hover:from-cyan-400 hover:to-blue-600 transition-all duration-300"
          >
            {t.ctaButton}
          </a>
        </motion.div>
     </div>
    </section>
  );
};

export default CallToAction;