import React, { useState, useEffect, useCallback, memo, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { gsap } from 'gsap';
import { API_BASE_URL } from '../../../api';
import { GiReturnArrow } from "react-icons/gi";
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';
const cardVariants = {
  hidden: { opacity: 0, y: 50, scale: 0.95 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    scale: 1,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
  hover: {
    scale: 1.03,
    boxShadow: '0 0 20px rgba(34, 211, 238, 0.6), 0 0 40px rgba(59, 130, 246, 0.4)',
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
};

const flipVariants = {
  front: { rotateY: 0, opacity: 1 },
  back: { rotateY: 180, opacity: 1 },
};

const ServiceCard = memo(({ service, index, flipped, toggleFlip }) => {
  return (
    <motion.div
      custom={index}
      initial="hidden"
      animate="visible"
      whileHover="hover"
      variants={cardVariants}
      onClick={() => toggleFlip(index)}
      className="relative bg-gray-800/50 backdrop-blur-md rounded-xl border border-cyan-500/30 hover:border-blue-300/50 transition-all duration-300 overflow-hidden cursor-pointer"
      style={{ perspective: '1200px', minHeight: '400px', willChange: 'transform' }}
    >
      <motion.div
        className="flip-card-inner"
        variants={flipVariants}
        animate={flipped ? 'back' : 'front'}
        transition={{ duration: 0.5, ease: 'easeInOut' }}
      >
        {/* Front Side */}
        <div className="flip-card-front rounded-xl">
          <div className="hexagon-pattern"></div>
          <div className="micro-particle front"></div>
          <div className="micro-particle front"></div>
          <div className="micro-particle front"></div>
          <div className="micro-particle front"></div>
          <div className="relative z-10 text-center">
            <span className="text-6xl">{service.emoji}</span>
            <h2 className="text-xl sm:text-2xl font-semibold text-white text-center mt-10 mb-10">{service.title}</h2>
            <button
              className={`mt-6 px-4 py-2 text-5xl font-medium text-white bg-transparent border border-cyan-300 rounded-md hover:bg-cyan-300/20 transition-colors flip-button-${index}`}
            >
              <GiReturnArrow />
            </button>
          </div>
        </div>

        {/* Back Side */}
        <div className="flip-card-back rounded-xl flex flex-col justify-between p-6">
          <div className="circuit-pattern"></div>
          <div className="micro-particle"></div>
          <div className="micro-particle"></div>
          <div className="micro-particle"></div>
          <div className="micro-particle"></div>
          <div className="relative z-10">
            <div className="flex items-center mb-4">
              <span className="text-4xl mr-3">{service.emoji}</span>
              <h2 className="text-xl sm:text-2xl font-semibold text-white">{service.title}</h2>
            </div>
            <p className="text-base text-gray-300 mb-4">
              <span className="font-semibold">Ideal for: </span>
              {service.idealFor}
            </p>
            <ul className="text-base text-gray-300 mb-6 space-y-2">
              {service.properties.map((feature, i) => (
                <li key={i} className="flex items-start">
                  <span className="text-cyan-300 mr-2">•</span>
                  <span>{feature}</span>
                </li>
              ))}
            </ul>
          </div>
          <div className="relative z-10">
            <Link
              to="/contact-us"
              onClick={(e) => e.stopPropagation()}
              className="block w-full text-center px-6 py-3 text-base font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-sm hover:bg-gradient-to-r hover:from-blue-600 hover:to-cyan-500 transition-colors duration-300"
            >
              Get Started
            </Link>
          </div>
        </div>
      </motion.div>
    </motion.div>
  );
});

const OurServices = () => {
  const [services, setServices] = useState([]);
  const [flipped, setFlipped] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].servicesOverview ;

  // Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/services`);
        const mainPageServices = res.data.filter(service => service.showOnMainPage);
        setServices(mainPageServices);
        setFlipped(mainPageServices.map(() => false));
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setError('Failed to load services. Please try again.');
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  // Handle automatic flip for the first card using GSAP
  useEffect(() => {
    if (services.length > 0 && !loading) {
      const timeline = gsap.timeline();
      const button = document.querySelector('.flip-button-0');

      // Flash button twice
      timeline
        .to(button, { opacity: 0.3, duration: 0.2, ease: 'power2.inOut' })
        .to(button, { opacity: 1, duration: 0.2, ease: 'power2.inOut' })
        .to(button, { opacity: 0.3, duration: 0.2, ease: 'power2.inOut' })
        .to(button, { opacity: 1, duration: 0.2, ease: 'power2.inOut' });

      // Flip card after flashing
      setTimeout(() => {
        setFlipped((prev) => {
          const newFlipped = [...prev];
          newFlipped[0] = true;
          return newFlipped;
        });
      }, 800);

      // Return card to front
      setTimeout(() => {
        setFlipped((prev) => {
          const newFlipped = [...prev];
          newFlipped[0] = false;
          return newFlipped;
        });
      }, 2500);

      return () => {
        timeline.kill();
      };
    }
  }, [services, loading]);

  const toggleFlip = useCallback((index) => {
    setFlipped((prev) => {
      const newFlipped = [...prev];
      newFlipped[index] = !newFlipped[index];
      return newFlipped;
    });
  }, []);

  return (
    <section className="relative overflow-hidden">
      {/* Circuit Lines Background */}
      <style>{`
        @keyframes pulse {
          0%, 100% { opacity: 0.3; transform: translateX(0); }
          50% { opacity: 0.6; transform: translateX(10px); }
        }
        .circuit-line {
          position: absolute;
          background: linear-gradient(to right, rgba(34, 211, 238, 0.3), rgba(34, 211, 238, 0));
          height: 2px;
          animation: pulse 8s ease-in-out infinite;
        }
        .circuit-line:nth-child(1) { top: 20%; left: 0; width: 50%; animation-delay: 0s; }
        .circuit-line:nth-child(2) { top: 40%; right: 0; width: 60%; animation-delay: 2s; }
        .circuit-line:nth-child(3) { top: 60%; left: 0; width: 70%; animation-delay: 4s; }
        .circuit-line:nth-child(4) { top: 80%; right: 0; width: 55%; animation-delay: 6s; }
        .flip-card-inner {
          position: relative;
          width: 100%;
          height: 100%;
          transform-style: preserve-3d;
          transition: transform 0.5s ease-in-out;
          will-change: transform;
        }
        .flip-card-front, .flip-card-back {
          position: absolute;
          width: 100%;
          height: 100%;
          backface-visibility: hidden;
          display: flex;
          flex-direction: column;
          justify-content: center;
          align-items: center;
          padding: 2rem;
        }
        .flip-card-front {
          background: linear-gradient(135deg, rgba(31, 41, 55, 0.5) 0%, rgba(17, 24, 39, 0.7) 100%);
          backdrop-filter: blur(12px);
          overflow: hidden;
        }
        .flip-card-back {
          transform: rotateY(180deg);
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.3) 0%, rgba(17, 24, 39, 0.8) 70%);
          backdrop-filter: blur(12px);
          position: relative;
          overflow: hidden;
        }
        .micro-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(34, 211, 238, 0.7);
          border-radius: 50%;
          animation: sparkle 5s ease-in-out infinite;
        }
        .micro-particle.front {
          width: 2px;
          height: 2px;
          animation: sparkle 4s ease-in-out infinite;
        }
        .micro-particle:nth-child(1) { top: 10%; left: 20%; animation-delay: 0s; }
        .micro-particle:nth-child(2) { top: 30%; left: 80%; animation-delay: 1s; }
        .micro-particle:nth-child(3) { top: 60%; left: 30%; animation-delay: 2s; }
        .micro-particle:nth-child(4) { top: 80%; left: 70%; animation-delay: 3s; }
        .circuit-pattern {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90' fill='none' stroke='rgba(34,211,238,0.2)' stroke-width='1'/%3E%3Cpath d='M20,20 V40 H80 V60' fill='none' stroke='rgba(34,211,238,0.2)' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 100px;
          opacity: 0.5;
          animation: circuitFlow 20s linear infinite;
        }
        .hexagon-pattern {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M50,10 L80,30 L80,70 L50,90 L20,70 L20,30 Z' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3Cpath d='M40,20 L60,20 L70,40 L60,60 L40,60 L30,40 Z' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 50px;
          opacity: 0.8;
          animation: hexagonFlow 15s linear infinite;
        }
        @keyframes sparkle {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        @keyframes circuitFlow {
          0% { background-position: 0 0; }
          100% { background-position: 100px 0; }
        }
        @keyframes hexagonFlow {
          0% { background-position: 0 0; }
          100% { background-position: 50px 0; }
        }
        .alert-error {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid #ef4444;
          color: #ef4444;
          z-index: 1001;
        }
      `}</style>
      <div className="absolute inset-0">
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
      </div>

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
        <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-4xl sm:text-5xl md:text-6xl font-extrabold text-white text-center mb-12 tracking-tight"
        >
          {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h1>

        {/* Error Message */}
        {error && (
          <div className="alert-error text-sm sm:text-base">{error}</div>
        )}

        {/* Flip Cards Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {loading ? (
            <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">Loading services...</p>
          ) : services.length === 0 ? (
            <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No services available.</p>
          ) : (
            services.map((service, index) => (
              <ServiceCard
                key={service._id}
                service={service}
                index={index}
                flipped={flipped[index]}
                toggleFlip={toggleFlip}
              />
            ))
          )}
        </div>
      </div>
    </section>
  );
};

export default OurServices;