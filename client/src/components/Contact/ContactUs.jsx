import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const sectionVariants = {
  hidden: { opacity: 0, y: 50 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const textVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.8,
      delay: 0.2,
      ease: [0.4, 0, 0.2, 1],
    },
  },
};

const ContactUs = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].contactUs;

  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          `url(https://res.cloudinary.com/dtwa3lxdk/image/upload/v1750716743/ContactBg_tmsgjx.jpg)`,
      }}
    >
      <style>{`
        .bg-container {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.15) 0%, rgba(17, 24, 39, 0.9) 70%);
          overflow: hidden;
        }
        .particle-stream {
          position: absolute;
          width: 3px;
          height: 10px;
          background: rgba(34, 211, 238, 0.6);
          border-radius: 2px;
          animation: stream 3s linear infinite;
        }
        .particle-stream:nth-child(1) { left: 10%; animation-delay: 0s; }
        .particle-stream:nth-child(2) { left: 30%; animation-delay: 0.5s; }
        .particle-stream:nth-child(3) { left: 50%; animation-delay: 1s; }
        .particle-stream:nth-child(4) { left: 70%; animation-delay: 1.5s; }
        .particle-stream:nth-child(5) { left: 90%; animation-delay: 2s; }
        .grid-overlay {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M0,0 H100 M0,10 H100 M0,20 H100 M0,30 H100 M0,40 H100 M0,50 H100 M0,60 H100 M0,70 H100 M0,80 H100 M0,90 H100 M0,0 V100 M10,0 V100 M20,0 V100 M30,0 V100 M40,0 V100 M50,0 V100 M60,0 V100 M70,0 V100 M80,0 V100 M90,0 V100' fill='none' stroke='rgba(34,211,238,0.1)' stroke-width='0.5'/%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3Cpath d='M20,20 V40 H80 V60' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 100px;
          opacity: 0.15;
          animation: gridScroll 20s linear infinite;
        }
        @keyframes stream {
          0% { transform: translateY(100vh); opacity: 0.6; }
          100% { transform: translateY(-10vh); opacity: 0; }
        }
        @keyframes gridScroll {
          0% { background-position: 0 0; }
          100% { background-position: 100px 0; }
        }
        .glass-container {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(4px);
          border: 1px solid rgba(34, 211, 238, 0.3);
        }
        .input-field {
          background: rgba(255, 255, 255, 0.1);
          border: 1px solid rgba(34, 211, 238, 0.3);
          color: white;
        }
        .input-field:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 0.8);
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
        }
        .submit-button {
          background: linear-gradient(to right, #22d3ee, #3b82f6);
        }
        .submit-button:hover {
          background: linear-gradient(to right, #06b6d4, #2563eb);
        }
      `}</style>
      <div className="bg-container">
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Gradient Overlay */}
      <div className="absolute inset-0 backdrop-blur-sm"></div>

      {/* Content */}
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center min-h-screen">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-center w-full"
        >
          <motion.h1
            variants={textVariants}
            className="text-6xl sm:text-7xl font-extrabold text-white mb-6 tracking-tight mt-20"
          >
            {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
          </motion.h1>
          <motion.p
            variants={textVariants}
            className="text-xl sm:text-3xl text-gray-300 max-w-5xl mx-auto leading-relaxed mb-12"
          >
            {t.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default ContactUs;