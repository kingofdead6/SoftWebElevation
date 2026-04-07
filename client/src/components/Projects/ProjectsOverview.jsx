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

const ProjectsOverview = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].projectsOverview;

  return (
    <section
      className="relative min-h-screen bg-cover bg-center bg-fixed"
      style={{
        backgroundImage:
          `url(https://res.cloudinary.com/dtwa3lxdk/image/upload/v1750716785/ProjectsBg_cgfowd.jpg)`,
      }}
    >
      {/* Gradient Overlay */}
      <div className="absolute inset-0 backdrop-blur-md md:backdrop-blur-md"></div>

      {/* Content */}
      <div className="relative z-10 max-w-8xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center min-h-screen">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="text-center"
        >
          <motion.h1
            variants={textVariants}
            className="mt-20 text-7xl sm:text-5xl md:text-8xl font-extrabold text-white mb-6 tracking-tight"
          >
            {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
          </motion.h1>
          <motion.p
            variants={textVariants}
            className="text-xl sm:text-xl md:text-3xl text-gray-300 max-w-5xl mx-auto leading-relaxed mb-8"
          >
            {t.description}
          </motion.p>
        </motion.div>
      </div>
    </section>
  );
};

export default ProjectsOverview;