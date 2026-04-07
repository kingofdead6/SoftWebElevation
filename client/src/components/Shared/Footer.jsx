import React, { useState, useEffect, useContext } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaLinkedin, FaInstagram, FaArrowRight, FaGithub, FaWhatsapp } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const textVariants = {
  initial: { opacity: 0, y: 20 },
  animate: { opacity: 1, y: 0, transition: { duration: 0.5 } },
  exit: { opacity: 0, y: -20, transition: { duration: 0.5 } },
};

const inputVariants = {
  hover: {
    scale: 1.05,
    boxShadow: '0 0 20px rgba(34, 211, 238, 0.8)',
    transition: { duration: 0.3, ease: [0.6, 0.01, 0.05, 0.95] },
  },
};

const Footer = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].footer;
  const [email, setEmail] = useState('');
  const [currentActionIndex, setCurrentActionIndex] = useState(0);
  const [success, setSuccess] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentActionIndex((prevIndex) => (prevIndex + 1) % t.actionTexts.length);
    }, 8000);
    return () => clearInterval(interval);
  }, [t.actionTexts]);

  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  const handleSubscribe = async (e) => {
    e.preventDefault();
    setSuccess('');
    setError('');

    if (!email.trim()) {
      setError(t.errorEmptyEmail);
      return;
    }

    try {
      await axios.post(`${API_BASE_URL}/newsletters`, { email });
      setSuccess(t.successMessage);
      setEmail('');
    } catch (error) {
      console.error('Error subscribing:', error);
      setError(error.response?.data?.message || t.errorMessage);
    }
  };

  const isFormValid = email.trim();

  return (
    <footer className="relative bg-gray-950 text-white py-16 px-6 md:px-20 overflow-hidden">
      <motion.div
        className="hidden md:block absolute inset-0 bg-cyan-900/30"
        initial={{ clipPath: 'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)' }}
        animate={{
          clipPath: [
            'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
            'polygon(50% 0%, 100% 25%, 100% 75%, 50% 100%, 0% 75%, 0% 25%)',
          ],
          x: ['0%', '100%', '0%'],
          scale: [1, 1.2, 1],
        }}
        transition={{ duration: 10, ease: 'easeInOut', repeat: Infinity }}
      />

      <style>{`
        .nebula-bg {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at top center, rgba(34, 211, 238, 0.25) 0%, rgba(17, 24, 39, 1) 60%);
          overflow: hidden;
        }
        .glowing-orb {
          position: absolute;
          border-radius: 50%;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.9) 0%, rgba(34, 211, 238, 0) 70%);
          animation: orbit 10s ease-in-out infinite;
        }
        .glowing-orb:nth-child(1) { width: 80px; height: 80px; top: 10%; left: 20%; animation-delay: 0s; }
        .glowing-orb:nth-child(2) { width: 120px; height: 120px; top: 50%; left: 80%; animation-delay: 3s; }
        .glowing-orb:nth-child(3) { width: 60px; height: 60px; top: 70%; left: 40%; animation-delay: 6s; }
        .energy-stream {
          position: absolute;
          width: 2px;
          height: 50px;
          background: linear-gradient(to bottom, rgba(34, 211, 238, 0.9), rgba(34, 211, 238, 0));
          animation: energyFlow 3s linear infinite;
        }
        .energy-stream:nth-child(4) { left: 15%; top: 0; animation-delay: 0s; }
        .energy-stream:nth-child(5) { left: 45%; top: 0; animation-delay: 1s; }
        .energy-stream:nth-child(6) { left: 75%; top: 0; animation-delay: 2s; }
        .circuit-matrix {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90 M20,20 V40 H80 V60 M30,10 H50 V90' fill='none' stroke='rgba(34,211,238,0.2)' stroke-width='1'/%3E%3Ccircle cx='40' cy='30' r='2' fill='rgba(34,211,238,0.5)'/%3E%3Ccircle cx='70' cy='70' r='2' fill='rgba(34,211,238,0.5)'/%3E%3C/svg%3E");
          background-size: 50px;
          opacity: 0.25;
          animation: matrixScroll 30s linear infinite;
          transform: perspective(1200px) rotateX(25deg);
          transform-origin: top;
        }
        @keyframes orbit {
          0%, 100% { transform: translateY(0) scale(1); opacity: 0.4; }
          50% { transform: translateY(-20px) scale(1.2); opacity: 0.7; }
        }
        @keyframes energyFlow {
          0% { transform: translateY(-100%); opacity: 0.9; }
          100% { transform: translateY(100vh); opacity: 0; }
        }
        @keyframes matrixScroll {
          0% { background-position: 0 0; }
          100% { background-position: 50px 0; }
        }
        .glass-panel {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(34, 211, 238, 0.4);
          box-shadow: 0 4px 24px rgba(34, 211, 238, 0.3);
        }
        .input-field {
          background: rgba(255, 255, 255, 0.1);
          border: 2px solid rgba(34, 211, 238, 0.5);
          color: white;
          backdrop-filter: blur(4px);
          transition: all 0.3s ease;
        }
        .input-field:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 1);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.8);
        }
        .subscribe-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          border: 2px solid rgba(34, 211, 238, 0.5);
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.6);
        }
        .subscribe-button:hover:enabled {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 20px rgba(34, 211, 238, 1);
        }
        .subscribe-button:disabled {
          cursor: not-allowed;
          opacity: 0.6;
        }
        .social-link {
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .social-link:hover {
          transform: scale(1.3);
          color: #22d3ee;
        }
        .footer-link {
          position: relative;
          transition: color 0.3s ease;
        }
        .footer-link::after {
          content: '';
          position: absolute;
          width: 0;
          height: 2px;
          bottom: -2px;
          left: 0;
          background: #22d3ee;
          transition: width 0.3s ease;
        }
        .footer-link:hover::after {
          width: 100%;
        }
        .divider {
          border: 2px solid rgba(34, 211, 238, 0.5);
          border-radius: 9999px;
          background: linear-gradient(to right, rgba(34, 211, 238, 0.2), rgba(34, 211, 238, 0.5), rgba(34, 211, 238, 0.2));
        }
        .alert {
          position: fixed;
          bottom: 20px;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          z-index: 1001;
        }
        .alert-success {
          right: 20px;
          background: rgba(34, 211, 238, 0.2);
          border: 1px solid #22d3ee;
          color: #22d3ee;
        }
        .alert-error {
          left: 20px;
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid #ef4444;
          color: #ef4444;
        }
        .logo {
          max-width: 150px;
          height: auto;
        }
      `}</style>
      <div className="nebula-bg">
        <div className="glowing-orb"></div>
        <div className="glowing-orb"></div>
        <div className="glowing-orb"></div>
        <div className="energy-stream"></div>
        <div className="energy-stream"></div>
        <div className="energy-stream"></div>
        <div className="circuit-matrix"></div>
      </div>

      <div className="relative z-10 container mx-auto">
        {/* Alerts */}
        {success && (
          <div className="alert alert-success text-sm sm:text-base">{success}</div>
        )}
        {error && (
          <div className="alert alert-error text-sm sm:text-base">{error}</div>
        )}

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12 mt-16">
          <div className="text-left md:w-1/2">
            <AnimatePresence mode="wait">
              <motion.p
                key={t.actionTexts[currentActionIndex].newsletter}
                className="text-2xl md:text-4xl font-extrabold border-0 md:border-r-6 border-cyan-400 pr-4"
                variants={textVariants}
                initial="initial"
                animate="animate"
                exit="exit"
              >
                {t.actionTexts[currentActionIndex].newsletter}
                <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">
                  SoftWebElevation
                </span>
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="md:w-1/2 w-full">
            <form
              onSubmit={handleSubscribe}
              className="flex flex-col md:flex-row gap-4 justify-end text-lg font-semibold"
            >
              <motion.input
                type="email"
                placeholder={t.emailPlaceholder}
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="input-field w-full px-5 py-3 rounded-full text-white placeholder-white/60 shadow-md focus:outline-none focus:ring-2 focus:ring-cyan-500 transition-all duration-300"
                variants={inputVariants}
                whileHover="hover"
                required
              />
              <motion.button
                type="submit"
                className="cursor-pointer subscribe-button px-6 py-3 rounded-full text-white transition-all duration-300"
                disabled={!isFormValid}
                variants={inputVariants}
                whileHover={isFormValid ? "hover" : {}}
                whileTap={isFormValid ? { scale: 0.95 } : {}}
              >
                {t.subscribeButton}
              </motion.button>
            </form>
          </div>
        </div>

        <div className="divider my-8" />

        <div className="flex flex-col md:flex-row justify-between items-center gap-8 mb-12">
          <div className="flex flex-col md:flex-row md:items-center gap-4 text-left">
  {/* Logo */}
  <img 
    src="https://res.cloudinary.com/dtwa3lxdk/image/upload/v1757801324/Logo_yxe0ml.png" 
    alt="SoftWebElevation Logo" 
    className="logo w-32 h-32 rounded-full mx-auto md:mx-0"
  />

  {/* Text + socials */}
  <div className="flex flex-col items-center md:items-start text-center md:text-left">
    <p className="text-base md:text-lg mb-2">
       <a href="mailto:contact@softwebelevation.com" className="hover:text-cyan-300 duration-300 transform">contact@softwebelevation.com</a>
    </p>

    <div className="flex gap-4">
      <a
        href="https://wa.me/213553670046"
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        <FaWhatsapp className="text-green-500 hover:scale-110 transition" size={28} />
      </a>
      <a
        href="https://www.instagram.com/softwebelevation/"
        target="_blank"
        rel="noopener noreferrer"
        className="social-link"
      >
        <FaInstagram className="text-pink-500 hover:scale-110 transition" size={28} />
      </a>
    </div>
  </div>
</div>

          <div className="flex flex-row flex-wrap gap-6 md:gap-12 text-left text-sm md:text-base font-bold">
            <div className="flex flex-col space-y-2">
              <Link to="/" className="footer-link text-cyan-300 hover:text-cyan-100">
                {t.navLinks.home}
              </Link>
              <Link to="/about-us" className="footer-link text-cyan-300 hover:text-cyan-100">
                {t.navLinks.aboutUs}
              </Link>
            </div>
            <div className="flex flex-col space-y-2">
              <Link to="/services" className="footer-link text-cyan-300 hover:text-cyan-100">
                {t.navLinks.services}
              </Link>
              <Link to="/contact-us" className="footer-link text-cyan-300 hover:text-cyan-100">
                {t.navLinks.contactUs}
              </Link>
              <Link to="/projects" className="footer-link text-cyan-300 hover:text-cyan-100">
                {t.navLinks.projects}
              </Link>
            </div>
            <div className="flex flex-col space-y-2"></div>
          </div>
        </div>

        <div className="divider my-8" />
        <div className="text-center text-gray-400 text-sm">
          <a
            href="https://www.softwebelevation.com"
            className="hover:text-cyan-300 font-semibold"
            target="_blank"
            rel="noopener noreferrer"
          >
            SoftWebElevation © {new Date().getFullYear()} {t.copyright}
          </a>
        </div>
        <div className="divider mt-8 mb-4" />
      </div>
    </footer>
  );
};

export default Footer;