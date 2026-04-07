import React, { useContext } from 'react';
import { motion } from 'framer-motion';
import { FaArrowLeft } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const cardVariants = {
  hidden: { opacity: 0, y: 30 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
};

const NotFound = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].notFound;

  return (
    <div className="min-h-screen bg-gray-950 flex items-center justify-center p-4 sm:p-6 max-w-full overflow-x-hidden touch-manipulation">
      {/* Styles */}
      <style>{`
        .glass-card {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(10px);
          border: 1px solid rgba(34, 211, 238, 0.4);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.4);
        }
        .neon-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
          padding: 0.75rem 1.5rem;
          touch-action: manipulation;
        }
        .neon-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
        }
        .holo-grid {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M0,0 H100 M0,10 H100 M0,20 H100 M0,30 H100 M0,40 H100 M0,50 H100 M0,60 H100 M0,70 H100 M0,80 H100 M0,90 H100 M0,0 V100 M10,0 V100 M20,0 V100 M30,0 V100 M40,0 V100 M50,0 V100 M60,0 V100 M70,0 V100 M80,0 V100 M90,0 V100' fill='none' stroke='rgba(34,211,238,0.1)' stroke-width='0.5'/%3E%3C/svg%3E");
          background-size: 60px;
          opacity: 0.1;
          animation: holoScroll 20s linear infinite;
        }
        @keyframes holoScroll {
          0% { background-position: 0 0; }
          100% { background-position: 60px 0; }
        }
        @media (max-width: 640px) {
          .glass-card {
            padding: 1rem;
          }
          .neon-button {
            font-size: 0.875rem;
            padding: 0.75rem 1.25rem;
          }
          .text-5xl {
            font-size: 2.5rem;
          }
          .text-xl {
            font-size: 1.25rem;
          }
          .text-base {
            font-size: 0.875rem;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .glass-card, .neon-button {
            transition: none;
          }
          .glass-card:hover {
            box-shadow: none;
          }
        }
      `}</style>

      {/* Background */}
      <div className="holo-grid"></div>

      {/* Content */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="glass-card p-6 sm:p-8 rounded-lg text-center max-w-sm w-full"
      >
        <h1 className="text-5xl sm:text-6xl font-bold text-cyan-300 mb-4">404</h1>
        <h2 className="text-xl sm:text-2xl font-semibold text-white mb-3">{t.title}</h2>
        <p className="text-base sm:text-lg text-gray-300 mb-6">{t.description}</p>
        <Link to="/dashboard">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer neon-button text-white font-semibold rounded-lg flex items-center justify-center gap-2 mx-auto"
          >
            <FaArrowLeft size={16} />
            {t.backButton}
          </motion.button>
        </Link>
      </motion.div>
    </div>
  );
};

export default NotFound;