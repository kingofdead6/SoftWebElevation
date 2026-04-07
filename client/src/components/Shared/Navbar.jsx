import React, { useState, useEffect, useContext } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const navItems = [
  { nameKey: 'aboutUs', path: '/about-us' },
  { nameKey: 'services', path: '/services' },
  { nameKey: 'projects', path: '/projects' },
  { nameKey: 'contactUs', path: '/contact-us' },
];

const Navbar = () => {
  const { lang, toggleLang } = useContext(LanguageContext);
  const t = translations[lang].navbar;
  const generalT = translations[lang].general;
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);

  const toggleMobileMenu = () => {
    setIsMobileMenuOpen(!isMobileMenuOpen);
  };

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 1000);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navVariants = {
    hidden: { opacity: 0, y: -20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.6,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  const linkVariants = {
    hover: {
      scale: 1.05,
      backgroundColor: 'rgba(34, 211, 238, 0.2)',
      boxShadow: '0 0 12px rgba(34, 211, 238, 0.5)',
      transition: {
        duration: 0.3,
        ease: [0.4, 0, 0.2, 1],
      },
    },
  };

  return (
    <motion.nav
      initial="hidden"
      animate="visible"
      variants={navVariants}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        isScrolled
          ? 'bg-gradient-to-r from-gray-900/90 to-blue-950/90 border-b border-cyan-500/30'
          : 'bg-transparent'
      } backdrop-blur-2xl shadow-lg`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Logo */}
          <div className="flex items-center -ml-4 md:-ml-30">
            <Link to="/" onClick={() => setIsMobileMenuOpen(false)} className="flex items-center">
              {/* Logo image */}
              <img
                src="https://res.cloudinary.com/dtwa3lxdk/image/upload/v1755524404/swelogo-removebg-preview_ljtrkm.png" 
                alt="Logo"
                className="h-20 w-20 mr-2 object-contain"
              />
              {/* Text */}
              <span className="text-2xl font-bold text-white bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500 hover:text-cyan-300 duration-300 transform-3d">
                SoftWebElevation
              </span>
            </Link>
          </div>
          {/* Desktop Menu */}
          <div className="hidden sm:flex space-x-4 items-center mr-0 md:-mr-30">
            {navItems.map((item) => (
              <motion.div key={item.nameKey} whileHover="hover" variants={linkVariants}>
                <Link
                  to={item.path}
                  className="text-gray-200 text-lg font-medium px-4 py-2 rounded-full bg-gray-800/30 transition-colors hover:text-cyan-300 duration-300 transform-3d"
                >
                  {t[item.nameKey]}
                </Link>
              </motion.div>
            ))}

            {/* Language Toggle */}
            <motion.button
              whileHover="hover"
              variants={linkVariants}
              onClick={toggleLang}
              className="cursor-pointer text-gray-200 text-lg font-medium px-4 py-2 rounded-full bg-gray-800/30 transition-colors hover:text-cyan-300 duration-300 transform-3d"
              aria-label={lang === 'en' ? generalT.switchToFrench : generalT.switchToEnglish}
            >
              {lang === 'en' ? 'FR' : 'EN'}
            </motion.button>
          </div>

          {/* Mobile Menu Button + Language */}
          <div className="sm:hidden flex items-center space-x-3">
            {/* Language Toggle */}
            <button
              onClick={toggleLang}
              className="text-gray-200 text-lg font-medium px-2 py-1 rounded-full bg-gray-800/30 transition-colors hover:text-cyan-300 duration-300"
              aria-label={lang === 'en' ? generalT.switchToFrench : generalT.switchToEnglish}
            >
              {lang === 'en' ? 'FR' : 'EN'}
            </button>

            {/* Hamburger Button */}
            <button
              onClick={toggleMobileMenu}
              className="text-gray-200 hover:text-cyan-300 focus:outline-none"
              aria-label="Toggle mobile menu"
            >
              <svg
                className="h-6 w-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
                xmlns="http://www.w3.org/2000/svg"
              >
                <motion.g
                  animate={isMobileMenuOpen ? 'open' : 'closed'}
                  initial="closed"
                  variants={{
                    open: { rotate: 0 },
                    closed: { rotate: 0 },
                  }}
                >
                  <motion.path
                    d="M4 6h16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    variants={{
                      open: {
                        d: 'M6 18L18 6',
                        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      },
                      closed: {
                        d: 'M4 6h16',
                        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      },
                    }}
                  />
                  <motion.path
                    d="M4 12h16"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    variants={{
                      open: { opacity: 0 },
                      closed: {
                        opacity: 1,
                        d: 'M4 12h16',
                        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      },
                    }}
                  />
                  <motion.path
                    d="M4 18h7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    variants={{
                      open: {
                        d: 'M6 6l12 12',
                        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      },
                      closed: {
                        d: 'M4 18h7',
                        transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
                      },
                    }}
                  />
                </motion.g>
              </svg>
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Menu */}
      {isMobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="sm:hidden bg-gradient-to-b from-gray-900/95 to-blue-950/95 backdrop-blur-2xl border-t border-cyan-500/30"
        >
          <div className="px-2 pt-2 pb-3 space-y-2">
            {navItems.map((item) => (
              <motion.div key={item.nameKey} whileHover="hover" variants={linkVariants}>
                <Link
                  to={item.path}
                  className="block px-4 py-3 text-gray-200 hover:text-white text-base font-medium bg-gray-800/30 hover:bg-cyan-500/20 rounded-lg transition-all duration-300"
                  onClick={toggleMobileMenu}
                >
                  {t[item.nameKey]}
                </Link>
              </motion.div>
            ))}
          </div>
        </motion.div>
      )}
    </motion.nav>
  );
};

export default Navbar;
