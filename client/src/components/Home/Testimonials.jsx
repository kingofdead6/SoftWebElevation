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
    scale: 1.05,
    boxShadow: '0 0 30px rgba(34, 211, 238, 0.6)',
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const Testimonials = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].testimonials;

  return (
    <section className="min-h-screen py-20 px-6 sm:px-8">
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
          className="text-lg sm:text-xl md:text-2xl text-gray-300 max-w-3xl mx-auto mb-16 leading-relaxed"
        >
          {t.subtitle}
        </motion.p>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
          {t.items.map((testimonial, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              whileHover="hover"
              variants={cardVariants}
              className="relative bg-gray-800 bg-opacity-50 p-8 rounded-xl shadow-2xl border border-cyan-500/30 hover:border-blue-300/50 transition-all duration-500 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-t from-cyan-500/15 to-transparent opacity-0 hover:opacity-100 rounded-xl transition-opacity duration-500"></div>
              <div className="absolute inset-0 shadow-[0_0_20px_rgba(34,211,238,0.4)_inset] opacity-50 rounded-xl"></div>
              <div className="flex items-center justify-center mb-6">
                <img
                  src={testimonial.image}
                  alt={testimonial.name}
                  className="w-16 h-16 rounded-full object-cover border-2 border-cyan- Punkt 400"
                />
              </div>
              <p className="text-base sm:text-sm md:text-base text-gray-300 italic mb-4 relative z-10">"{testimonial.quote}"</p>
              <h3 className="text-lg md:text-xl font-semibold text-white mb-1 relative z-10">{testimonial.name}</h3>
              <p className="text-sm text-gray-400 relative z-10">{testimonial.role}, {testimonial.company}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Testimonials;