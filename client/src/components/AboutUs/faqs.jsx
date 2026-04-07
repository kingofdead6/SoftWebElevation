import React, { useState, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const accordionVariants = {
  closed: { height: 0, opacity: 0 },
  open: {
    height: 'auto',
    opacity: 1,
    transition: { duration: 0.4, ease: [0.4, 0, 0.2, 1] },
  },
};

const cardVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.2,
      duration: 0.6,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
  hover: {
    scale: 1.03,
    boxShadow: '0 0 20px rgba(34, 211, 238, 0.8), 0 0 30px rgba(59, 130, 246, 0.5)',
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
};

const iconVariants = {
  closed: { rotate: 0 },
  open: { rotate: 180 },
};

const FAQ = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].faq;
  const [openIndex, setOpenIndex] = useState(null);

  const toggleAccordion = (index) => {
    setOpenIndex(openIndex === index ? null : index);
  };

  return (
    <section className="relative min-h-screen overflow-hidden">
      {/* Glowing Orbs Background */}
      <style>{`
        @keyframes orbit {
          0%, 100% { transform: translate(0, 0) scale(1); opacity: 0.6; }
          50% { transform: translate(30px, -30px) scale(1.2); opacity: 0.9; }
        }
        .orb {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(34,211,238,0.8), rgba(34,211,238,0.2));
          animation: orbit 12s ease-in-out infinite;
        }
        .orb:nth-child(1) { width: 60px; height: 60px; top: 15%; left: 10%; animation-delay: 0s; }
        .orb:nth-child(2) { width: 40px; height: 40px; top: 40%; left: 80%; animation-delay: 3s; }
        .orb:nth-child(3) { width: 80px; height: 80px; top: 60%; left: 20%; animation-delay: 6s; }
        .orb:nth-child(4) { width: 50px; height: 50px; top: 80%; left: 70%; animation-delay: 9s; }
      `}</style>
      <div className="absolute inset-0">
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
        <div className="orb"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-3xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: [0.4, 0, 0.2, 1] }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white text-center mb-12 tracking-tight"
        >
          {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h1>

        {/* Accordion */}
        <div className="space-y-4">
          {t.items.map((faq, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover="hover"
              className="bg-gray-800/50 backdrop-blur-md rounded-xl border border-cyan-500/30 hover:border-blue-300/50 overflow-hidden transition-all duration-500"
            >
              <button
                onClick={() => toggleAccordion(index)}
                className="cursor-pointer w-full flex justify-between items-center p-6 text-left focus:outline-none"
              >
                <span className="text-lg sm:text-xl font-semibold text-white">{faq.question}</span>
                <motion.span
                  className="text-2xl text-cyan-300"
                  variants={iconVariants}
                  animate={openIndex === index ? 'open' : 'closed'}
                  transition={{ duration: 0.3, ease: [0.4, 0, 0.2, 1] }}
                >
                  {openIndex === index ? '−' : '+'}
                </motion.span>
              </button>
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    variants={accordionVariants}
                    initial="closed"
                    animate="open"
                    exit="closed"
                    className="overflow-hidden"
                  >
                    <div className="px-6 pb-6">
                      <p className="text-base sm:text-lg text-gray-300">{faq.answer}</p>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default FAQ;