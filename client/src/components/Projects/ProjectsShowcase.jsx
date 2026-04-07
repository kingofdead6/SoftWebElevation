import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

// Animation variants
const sectionVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { duration: 1, ease: [0.6, 0.01, 0.05, 0.95] },
  },
};

const cardVariants = {
  stacked: (i) => ({
    x: i * 20,
    y: i * 20,
    rotate: i * 3,
    scale: 1 - i * 0.06,
    zIndex: 100 - i,
    opacity: 1 - i * 0.15,
    transition: { duration: 0.5, ease: [0.6, 0.01, 0.05, 0.95] },
  }),
  spread: (i) => ({
    x: 0,
    y: 0,
    rotate: 0,
    scale: 1,
    zIndex: i,
    opacity: 1,
    transition: { duration: 0.7, ease: [0.6, 0.01, 0.05, 0.95] },
  }),
  hover: {
    scale: 1.1,
    y: -20,
    boxShadow: '0 0 50px rgba(34, 211, 238, 1)',
    zIndex: 200,
    transition: { duration: 0.3 },
  },
};

const popupVariants = {
  hidden: { opacity: 0, scale: 0.8, y: 100 },
  visible: {
    opacity: 1,
    scale: 1,
    y: 0,
    transition: { duration: 0.5, ease: [0.6, 0.01, 0.05, 0.95] },
  },
};

const ProjectsShowcase = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].projectsShowcase;
  const [projects, setProjects] = useState([]);
  const [selectedProject, setSelectedProject] = useState(null);
  const [isSpread, setIsSpread] = useState(false);
  const [cardOrder, setCardOrder] = useState([]);
  const [error, setError] = useState('');

  // Fetch projects
  useEffect(() => {
    const fetchProjects = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/projects`);
        const mainPageProjects = res.data.filter(project => project.showOnMainPage);
        // Map backend fields and set projects
        const mappedProjects = mainPageProjects.map((project, index) => ({
          id: project._id,
          name: project.name, // Expected to be { en: "Name", fr: "Nom" }
          image: project.picture,
          description: project.description, // Expected to be { en: "Desc", fr: "Description" }
          technologies: project.techUsed,
          liveLink: project.liveSiteLink || '#', // Fallback if no link
        }));
        setProjects(mappedProjects);
        setCardOrder(mappedProjects.map((_, i) => i)); // Initialize card order
      } catch (error) {
        setError(t.errorMessage);
        console.error('Error fetching projects:', error);
      }
    };
    fetchProjects();
  }, [lang, t]);

  const cycleCard = () => {
    setCardOrder((prev) => {
      const newOrder = [...prev];
      const topCard = newOrder.shift();
      newOrder.push(topCard);
      return newOrder;
    });
  };

  return (
    <section className="relative min-h-screen bg-gray-950 overflow-auto flex items-center justify-center">
      {/* Background Effects */}
      <div className="absolute inset-0">
        <motion.div
          className="absolute inset-0 bg-gradient-to-r from-cyan-900/20 to-blue-900/20"
          animate={{
            backgroundPosition: ['0% 50%', '100% 50%', '0% 50%'],
          }}
          transition={{ duration: 15, repeat: Infinity, ease: 'linear' }}
        />
        <div className="cyber-grid"></div>
        <div className="circuit-flow"></div>
      </div>

      {/* Custom Styles */}
      <style>{`
        .cyber-grid {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='80' height='80' viewBox='0 0 80 80'%3E%3Cpath d='M0 40 H80 M40 0 V80' stroke='rgba(34,211,238,0.15)' stroke-width='0.5'/%3E%3C/svg%3E");
          background-size: 80px 80px;
          animation: gridScroll 40s linear infinite;
        }
        @keyframes gridScroll {
          0% { background-position: 0 0; }
          100% { background-position: 80px 80px; }
        }
        .circuit-flow {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90 M20,20 V40 H80 V60 M30,10 H50 V90' fill='none' stroke='rgba(34,211,238,0.1)' stroke-width='1'/%3E%3Ccircle cx='40' cy='30' r='2' fill='rgba(34,211,238,0.3)'/%3E%3Ccircle cx='70' cy='70' r='2' fill='rgba(34,211,238,0.3)'/%3E%3C/svg%3E");
          background-size: 50px 50px;
          animation: circuitScroll 30s linear infinite;
        }
        @keyframes circuitScroll {
          0% { background-position: 0 0; }
          100% { background-position: 50px 50px; }
        }
        .holo-particle {
          position: absolute;
          width: 6px;
          height: 6px;
          background: radial-gradient(circle, rgba(34, 211, 238, 0.9), transparent);
          border-radius: 50%;
          animation: pulse 6s ease-in-out infinite;
        }
        .holo-particle:nth-child(1) { top: 20%; left: 10%; animation-delay: 0s; }
        .holo-particle:nth-child(2) { top: 50%; left: 90%; animation-delay: 1.5s; }
        .holo-particle:nth-child(3) { top: 80%; left: 30%; animation-delay: 3s; }
        .holo-particle:nth-child(4) { top: 70%; left: 70%; animation-delay: 4.5s; }
        .holo-particle:nth-child(5) { top: 10%; left: 50%; animation-delay: 6s; }
        .holo-particle:nth-child(6) { top: 60%; left: 90%; animation-delay: 7.5s; }
        
        @keyframes pulse {
          0%, 100% { transform: scale(1); opacity: 0.3; }
          50% { transform: scale(2); opacity: 0.8; }
        }
        .project-card {
          background: rgba(17, 24, 39, 0.5);
          backdrop-filter: blur(10px);
          border: 2px solid rgba(34, 211, 238, 0.4);
          transform-style: preserve-3d;
          perspective: 1000px;
          cursor: pointer;
          user-select: none;
          width: 100%;
          height: 100%;
          display: flex;
          flex-direction: column;
        }
        .project-card:hover .project-image {
          transform: translateZ(30px) scale(1.05);
        }
        .project-image {
          transition: transform 0.4s ease;
        }
        .popup-content {
          background: linear-gradient(135deg, rgba(17, 24, 39, 0.9), rgba(34, 211, 238, 0.2));
          border: 3px solid transparent;
          border-image: linear-gradient(45deg, #22d3ee, #3b82f6) 1;
          box-shadow: 0 0 60px rgba(34, 211, 238, 0.9), inset 0 0 20px rgba(34, 211, 238, 0.3);
          padding: 0;
          overflow: hidden;
          position: relative;
        }
        .popup-content::before {
          content: '';
          position: absolute;
          inset: 0;
          background: linear-gradient(90deg, transparent, rgba(34, 211, 238, 0.2), transparent);
          animation: borderShine 3s linear infinite;
        }
        @keyframes borderShine {
          0% { background-position: -200%; }
          100% { background-position: 200%; }
        }
        .popup-header {
          background: linear-gradient(45deg, #1e3a8a, #1e40af);
          padding: 1rem 1.5rem;
          border-bottom: 2px solid rgba(34, 211, 238, 0.5);
          position: relative;
          overflow: hidden;
        }
        .popup-header::after {
          content: '';
          position: absolute;
          top: 0;
          left: -100%;
          width: 200%;
          height: 100%;
          background: linear-gradient(90deg, transparent, rgba(255,255,255,0.2), transparent);
          animation: headerShine 2s linear infinite;
        }
        @keyframes headerShine {
          0% { left: -100%; }
          100% { left: 100%; }
        }
        .tech-chip {
          background: rgba(34, 211, 238, 0.2);
          border: 1px solid rgba(34, 211, 238, 0.7);
          transition: all 0.3s ease;
          position: relative;
          overflow: hidden;
        }
        .tech-chip:hover {
          background: rgba(34, 211, 238, 0.4);
          transform: translateY(-3px);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
        }
        .tech-chip::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.3), transparent);
          transform: rotate(45deg);
          transition: transform 0.5s ease;
        }
        .tech-chip:hover::after {
          transform: rotate(45deg) translate(100%, 100%);
        }
        .live-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          border: 2px solid rgba(34, 211, 238, 0.6);
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.7);
          position: relative;
          overflow: hidden;
          transition: all 0.3s ease;
        }
        .live-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 30px rgba(34, 211, 238, 1);
          transform: translateY(-2px);
        }
        .live-button::after {
          content: '';
          position: absolute;
          top: -50%;
          left: -50%;
          width: 200%;
          height: 200%;
          background: radial-gradient(circle, rgba(255,255,255,0.4), transparent);
          transform: rotate(45deg);
          transition: transform 0.6s ease;
        }
        .live-button:hover::after {
          transform: rotate(45deg) translate(100%, 100%);
        }
        .control-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          border: 2px solid rgba(34, 211, 238, 0.6);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
          transition: all 0.3s ease;
        }
        .control-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 25px rgba(34, 211, 238, 1);
          transform: translateY(-2px);
        }
      `}</style>

      {/* Holographic Particles */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="holo-particle"></div>
        <div className="holo-particle"></div>
        <div className="holo-particle"></div>
        <div className="holo-particle"></div>
        <div className="holo-particle"></div>
        <div className="holo-particle"></div>
      </div>

      {/* Content */}
      <motion.div
        className="relative z-10 w-full min-h-screen flex flex-col items-center justify-center px-4 py-8"
        initial="hidden"
        animate="visible"
        variants={sectionVariants}
      >
        {/* Header and Card Stack */}
        <div className="flex flex-col items-center">
          <motion.h1
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-center text-white mb-4 mt-10"
            variants={sectionVariants}
          >
            {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
          </motion.h1>
          <motion.p
            className="text-base sm:text-lg md:text-xl text-gray-300 text-center max-w-2xl mb-8"
            variants={sectionVariants}
          >
            {t.subtitle}
          </motion.p>

          {/* Error Message */}
          {error && (
            <p className="text-red-500 text-center mb-4">{error}</p>
          )}

          {/* Card Stack */}
          {projects.length > 0 ? (
            <div className="relative w-full max-w-[400px] h-[min(500px,60vh)] perspective-1000 mb-4">
              {cardOrder.map((cardIndex, stackIndex) => {
                const project = projects[cardIndex];
                return (
                  !isSpread && (
                    <motion.div
                      key={project.id}
                      className="project-card rounded-xl overflow-hidden absolute"
                      variants={cardVariants}
                      animate="stacked"
                      custom={stackIndex}
                      whileHover="hover"
                      onClick={() => {
                        if (stackIndex === 0) {
                          cycleCard();
                        } else {
                          setSelectedProject(project);
                        }
                      }}
                      style={{
                        top: '10%',
                        transform: 'translate(-50%, -50%)',
                        width: 'min(400px, 90vw)',
                        height: 'min(360px, 60vh)',
                      }}
                    >
                      <div className="project-image">
                        <img
                          src={project.image}
                          alt={project.name}
                          className="w-full h-[200px] object-cover"
                        />
                      </div>
                      <div className="p-6 flex-1 flex flex-col justify-between">
                        <h3 className="text-lg sm:text-xl font-bold text-cyan-300 mb-4">{project.name}</h3>
                        <button
                          className="cursor-pointer live-button px-4 py-2 rounded-full text-white font-semibold text-sm"
                          onClick={(e) => {
                            e.stopPropagation();
                            setSelectedProject(project);
                          }}
                        >
                          {t.viewDetails}
                        </button>
                      </div>
                    </motion.div>
                  )
                );
              })}
            </div>
          ) : (
            <p className="text-gray-300 text-center">{t.noProjectsMessage}</p>
          )}

          {/* Spread Cards */}
          {isSpread && projects.length > 0 && (
            <div className="w-full max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4 px-4 mb-10 -mt-100">
              {cardOrder.map((cardIndex, stackIndex) => {
                const project = projects[cardIndex];
                return (
                  <motion.div
                    key={project.id}
                    className="project-card rounded-xl overflow-hidden relative"
                    variants={cardVariants}
                    animate="spread"
                    custom={stackIndex}
                    whileHover="hover"
                    onClick={() => setSelectedProject(project)}
                    style={{
                      width: 'min(400px, 100%)',
                      height: 'min(350px, 60vh)',
                    }}
                  >
                    <div className="project-image">
                      <img
                        src={project.image}
                        alt={project.name}
                        className="w-full h-[200px] object-cover"
                      />
                    </div>
                    <div className="p-6 flex-1 flex flex-col justify-between">
                      <h3 className="text-lg sm:text-xl font-bold text-cyan-300 mb-4">{project.name}</h3>
                      <button
                        className="cursor-pointer live-button px-4 py-2 rounded-full text-white font-semibold text-sm"
                        onClick={(e) => {
                          e.stopPropagation();
                          setSelectedProject(project);
                        }}
                      >
                        {t.viewDetails}
                      </button>
                    </div>
                  </motion.div>
                );
              })}
            </div>
          )}

          {/* Controls */}
          {projects.length > 0 && (
            <div className="flex gap-4 mt-4">
              <button
                className="cursor-pointer control-button px-4 sm:px-6 py-2 sm:py-3 rounded-full text-white font-semibold text-sm sm:text-base"
                onClick={() => setIsSpread(!isSpread)}
              >
                {isSpread ? t.stackCards : t.spreadCards}
              </button>
              {!isSpread && (
                <button
                  className="cursor-pointer control-button px-4 sm:px-6 py-2 sm:py-3 rounded-full text-white font-semibold text-sm sm:text-base"
                  onClick={cycleCard}
                >
                  {t.nextCard}
                </button>
              )}
            </div>
          )}
        </div>

        {/* Call to Action */}
        <motion.div
          className="text-center mt-8 mb-10"
          variants={sectionVariants}
        >
          <p className="text-base sm:text-lg text-gray-300 mb-4">
            {t.ctaText}
          </p>
          <Link
            to="https://portfolio-six-pied-99.vercel.app/"
            className="live-button inline-block px-4 sm:px-6 py-2 sm:py-3 rounded-full text-white font-semibold text-sm sm:text-base"
          >
            {t.ctaButton}
          </Link>
        </motion.div>
      </motion.div>

      {/* Popup Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            className="fixed inset-0 bg-[#0000007a] backdrop-blur-lg flex items-center justify-center z-50"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
          >
            <motion.div
              className="popup-content max-w-lg w-full mx-4"
              variants={popupVariants}
              initial="hidden"
              animate="visible"
              exit="hidden"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="popup-header">
                <h2 className="text-2xl sm:text-3xl font-bold text-white relative z-10">{selectedProject.name}</h2>
                <button
                  className="cursor-pointer absolute top-4 right-4 w-10 h-10 text-xl z-10 text-gray-300 hover:text-cyan-300 flex items-center justify-center hover:bg-gray-800/50 hover:backdrop-blur-sm hover:rounded-full hover:border-2 hover:border-cyan-300 transition-all duration-300 ease-in-out"
                  onClick={() => setSelectedProject(null)}
                >
                  ×
                </button>
              </div>
              <div className="p-6 sm:p-8">
                <img
                  src={selectedProject.image}
                  alt={selectedProject.name}
                  className="w-full h-40 sm:h-48 object-cover rounded-lg mb-6 shadow-lg"
                />
                <p className="text-gray-200 text-sm sm:text-base mb-6 leading-relaxed">{selectedProject.description}</p>
                <div className="flex flex-wrap gap-2 mb-6">
                  {selectedProject.technologies.map((tech, index) => (
                    <span
                      key={index}
                      className="tech-chip px-3 py-1 rounded-full text-xs sm:text-sm text-cyan-300"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <a
                  href={selectedProject.liveLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="live-button inline-block px-6 py-3 rounded-full text-white font-semibold w-full text-center text-base"
                >
                  {t.visitLiveSite}
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
};

export default ProjectsShowcase;