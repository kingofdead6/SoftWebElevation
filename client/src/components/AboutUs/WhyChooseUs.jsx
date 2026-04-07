import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
  hover: {
    scale: 1.1,
    boxShadow: '0 0 30px rgba(34, 211, 238, 0.8), 0 0 50px rgba(59, 130, 246, 0.5)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const WhyChooseUs = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].whyChooseUs;

  return (
    <section className="relative overflow-hidden">
      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white text-center mb-12 tracking-tight"
        >
          {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h1>

        {/* Card Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.reasons.map((reason, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              variants={cardVariants}
              className="relative bg-gray-800/50 backdrop-blur-md p-8 rounded-xl border border-cyan-500/30 hover:border-blue-300/50 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/15 to-transparent opacity-0 hover:opacity-100 rounded-xl transition-opacity duration-500"></div>
              <div className="relative z-10">
                <div className="flex items-center justify-center mb-6">
                  <span className="text-5xl">{reason.icon}</span>
                </div>
                <h2 className="text-xl sm:text-2xl font-semibold text-white text-center mb-4">{reason.title}</h2>
                <p className="text-base sm:text-lg text-gray-300 text-center">{reason.description}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default WhyChooseUs;