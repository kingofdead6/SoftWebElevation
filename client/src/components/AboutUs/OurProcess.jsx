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
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const OurProcess = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].ourProcess;

  return (
    <section className="relative min-h-screen">
      {/* Particle Background */}
      <style>{`
        @keyframes float {
          0%, 100% { transform: translateY(0) translateX(0); opacity: 0.5; }
          50% { transform: translateY(-20px) translateX(20px); opacity: 0.8; }
        }
        .particle {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(34, 211, 238, 0.6);
          border-radius: 50%;
          animation: float 10s ease-in-out infinite;
        }
        .particle:nth-child(1) { top: 10%; left: 15%; animation-delay: 0s; }
        .particle:nth-child(2) { top: 30%; left: 40%; animation-delay: 2s; }
        .particle:nth-child(3) { top: 50%; left: 70%; animation-delay: 4s; }
        .particle:nth-child(4) { top: 70%; left: 25%; animation-delay: 6s; }
        .particle:nth-child(5) { top: 20%; left: 85%; animation-delay: 8s; }
        .timeline-dot {
          transition: all 0.3s ease;
        }
        .process-step:hover .timeline-dot {
          transform: scale(1.5);
          background: rgba(34, 211, 238, 1);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.8);
        }
      `}</style>
      <div className="absolute inset-0">
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
        <div className="particle"></div>
      </div>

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

        {/* Timeline Layout */}
        <div className="relative">
          {/* Vertical Line for Timeline */}
          <div className="lg:block absolute left-1/2 transform -translate-x-1/2 h-[1300px] w-1 bg-gradient-to-b from-cyan-500 to-blue-500 opacity-50"></div>

          {t.steps.map((step, index) => (
            <motion.div
              key={index}
              custom={index}
              initial="hidden"
              animate="visible"
              variants={cardVariants}
              whileHover="hover"
              className={`relative flex items-center mb-12 lg:mb-16 process-step ${
                index % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              {/* Card */}
              <div
                className={`w-full lg:w-5/12 bg-gray-800/50 backdrop-blur-md p-8 shadow-2xl rounded-xl border hover:shadow-cyan-300 border-cyan-500/30 transition-all duration-500 ${
                  index % 2 === 0 ? 'lg:mr-auto' : 'lg:ml-auto'
                }`}
              >
                <div className="flex items-center mb-4">
                  <span className="text-4xl mr-4">{step.icon}</span>
                  <h2 className="text-xl sm:text-2xl font-semibold text-white">{step.title}</h2>
                </div>
                <p className="text-base sm:text-lg text-gray-300">{step.description}</p>
              </div>

              {/* Timeline Dot */}
              <div className="hidden lg:block absolute left-1/2 transform -translate-x-1/2 w-4 h-4 bg-cyan-500 rounded-full border-2 border-blue-500 timeline-dot"></div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

export default OurProcess;