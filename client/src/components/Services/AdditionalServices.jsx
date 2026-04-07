import React, { useRef, useState, useEffect, useContext } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const cardVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: (i) => ({
    opacity: 1,
    scale: 0.9,
    transition: {
      duration: 0.3,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
  hover: {
    scale: 1,
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
};

const AdditionalServices = () => {
  const sliderRef = useRef(null);
  const [services, setServices] = useState([]);
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(true);
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].additionalServices ;

  const settings = {
    dots: false,
    infinite: true,
    speed: 5000,
    slidesToShow: 5,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 0,
    cssEase: 'linear',
    pauseOnHover: true,
    arrows: false,
    centerMode: true,
    centerPadding: '0px',
    responsive: [
      {
        breakpoint: 1024,
        settings: {
          slidesToShow: 3,
        },
      },
      {
        breakpoint: 640,
        settings: {
          slidesToShow: 1,
        },
      },
    ],
  };

  // Fetch services
  useEffect(() => {
    const fetchServices = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/additionalservices`);
        const mainPageServices = res.data.filter(service => service.showOnMainPage);
        setServices(mainPageServices);
        setLoading(false);
      } catch (error) {
        console.error('Error fetching services:', error);
        setError('Failed to load services. Please try again.');
        setLoading(false);
      }
    };
    fetchServices();
  }, []);

  const handleMouseEnter = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPause();
    }
  };

  const handleMouseLeave = () => {
    if (sliderRef.current) {
      sliderRef.current.slickPlay();
    }
  };


  return (
    <section className="relative bg-gray-950 overflow-hidden flex flex-col justify-center">
      {/* Enhanced Background */}
      <style>{`
        .bg-container {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.15) 0%, rgba(17, 24, 39, 0.95) 70%);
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
        .card-container {
          position: relative;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.2) 0%, rgba(17, 24, 39, 0.7) 70%);
          backdrop-filter: blur(12px);
          overflow: hidden;
        }
        .micro-spark {
          position: absolute;
          width: 2px;
          height: 2px;
          background: rgba(34, 211, 238, 0.8);
          border-radius: 50%;
          animation: spark 4s ease-in-out infinite;
        }
        .micro-spark:nth-child(1) { top: 15%; left: 25%; animation-delay: 0s; }
        .micro-spark:nth-child(2) { top: 35%; left: 75%; animation-delay: 1s; }
        .micro-spark:nth-child(3) { top: 65%; left: 20%; animation-delay: 2s; }
        .micro-spark:nth-child(4) { top: 80%; left: 70%; animation-delay: 3s; }
        .circuit-overlay {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3Cpath d='M20,20 V40 H80 V60' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 80px;
          opacity: 0.2;
          animation: circuitScroll 15s linear infinite;
        }
        @keyframes spark {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        @keyframes circuitScroll {
          0% { background-position: 0 0; }
          100% { background-position: 80px 0; }
        }
        @keyframes glowPulse {
          0%, 100% { opacity: 0.5; transform: scale(1); }
          50% { opacity: 0.7; transform: scale(1.1); }
        }
        .fade-edge-left {
          position: absolute;
          top: 0;
          bottom: 0;
          left: 0;
          width: 100px;
          background: linear-gradient(to right, rgba(17, 24, 39, 0.9), transparent);
          pointer-events: none;
          z-index: 10;
        }
        .fade-edge-right {
          position: absolute;
          top: 0;
          bottom: 0;
          right: 0;
          width: 100px;
          background: linear-gradient(to left, rgba(17, 24, 39, 0.9), transparent);
          pointer-events: none;
          z-index: 10;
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
      <div className="bg-container">
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="particle-stream"></div>
        <div className="grid-overlay"></div>
      </div>

      {/* Content */}
      <div className="relative z-20 flex flex-col justify-center py-12">
       <motion.h1
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: [0.4, 0, 0.2, 1] }}
          className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white text-center mb-12 tracking-tight px-4"
        >
          {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h1>

        {/* Error Message */}
        {error && (
          <div className="alert-error text-sm sm:text-base">{error}</div>
        )}

        {/* Full-Screen Carousel */}
        <div
          onMouseEnter={handleMouseEnter}
          onMouseLeave={handleMouseLeave}
          className="relative w-full z-10"
        >
          <div className="fade-edge-left"></div>
          <div className="fade-edge-right"></div>

          {loading ? (
            <p className="text-gray-300 text-center text-sm sm:text-base">Loading services...</p>
          ) : services.length === 0 ? (
            <p className="text-gray-300 text-center text-sm sm:text-base">No services available.</p>
          ) : (
            <Slider ref={sliderRef} {...settings}>
              {services.map((service, index) => (
                <motion.div
                  key={service._id}
                  variants={cardVariants}
                  custom={index}
                  initial="hidden"
                  animate="visible"
                  whileHover="hover"
                  className="px-2"
                >
                  <div className="card-container p-6 rounded-xl border border-cyan-500/30 hover:border-blue-300/50 transition-all duration-500 flex flex-col items-center justify-between h-64">
                    <div className="circuit-overlay"></div>
                    <div className="micro-spark"></div>
                    <div className="micro-spark"></div>
                    <div className="micro-spark"></div>
                    <div className="micro-spark"></div>
                    <div className="relative z-10 flex flex-col items-center justify-between h-full">
                      <h2 className="text-2xl sm:text-xl font-semibold text-white text-center mt-8">
                        {service.name}
                      </h2>
                      <p className="text-xl font-bold text-white text-center mb-4">
                        Price: <span className="text-cyan-300">{(service.price)} </span> 
                      </p>
                      <Link
                        to="/contact-us"
                        className="block w-full text-center px-4 py-2 text-lg font-semibold text-white bg-gradient-to-r from-cyan-500 to-blue-500 rounded-full hover:bg-gradient-to-r hover:from-cyan-400 hover:to-blue-400 transition-all duration-300"
                      >
                        {t.getStarted}
                      </Link>
                    </div>
                  </div>
                </motion.div>
              ))}
            </Slider>
          )}
        </div>
      </div>
    </section>
  );
};

export default AdditionalServices;
