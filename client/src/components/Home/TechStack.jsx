import React, { useRef, useState, useEffect, useContext } from 'react';
import Slider from 'react-slick';
import 'slick-carousel/slick/slick.css';
import 'slick-carousel/slick/slick-theme.css';
import { motion } from 'framer-motion';
import { API_BASE_URL } from '../../../api';
import axios from 'axios';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const TechStack = () => {
  const sliderRef = useRef(null);
  const [techStack, setTechStack] = useState([]);
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].techStack;

  useEffect(() => {
    const fetchTechStacks = async () => {
      try {
        const res = await axios.get(`${API_BASE_URL}/techstack`);
        // Filter for techs with showOnMainPage: true
        const mainPageTechs = res.data.filter(tech => tech.showOnMainPage);
        setTechStack(mainPageTechs);
      } catch (error) {
        console.error('Error fetching tech stacks:', error);
      }
    };

    fetchTechStacks();
  }, []);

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
          slidesToShow: 2,
        },
      },
    ],
  };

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
    <section className="relative overflow-hidden mt-0 -md:mt-50 pb-10">
      {/* Heading */}
      <motion.div
        variants={{
          hidden: { opacity: 0, y: -20 },
          visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: 'easeOut' } },
        }}
        initial="hidden"
        animate="visible"
        className="text-center relative px-4 mb-16 z-10"
      >
        <h2 className="text-5xl sm:text-6xl md:text-6xl font-extrabold text-white">
          {t.title} <span className="text-cyan-300 bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </h2>
      </motion.div>

      {/* Tech Stack Carousel */}
      <div
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        className="relative max-w-full mx-auto z-10"
      >
        <div className="absolute inset-y-0 left-0 w-24 bg-gradient-to-r from-black/60 to-transparent pointer-events-none" />
        <div className="absolute inset-y-0 right-0 w-24 bg-gradient-to-l from-black/60 to-transparent pointer-events-none" />

        <Slider ref={sliderRef} {...settings}>
          {techStack.map((tech, index) => (
            <motion.div
              key={index}
              className="px-4"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4 }}
            >
              <div className="mx-auto flex flex-col justify-center items-center max-w-xs">
                <div className="w-32 h-32 rounded-lg overflow-hidden mb-2 transition-transform duration-200 hover:scale-105p-4">
                  <img
                    src={tech.picture}
                    alt={`${tech.name} logo`}
                    className="w-full h-full object-contain"
                    onError={(e) => {
                      e.target.src = 'https://via.placeholder.com/128?text=Logo';
                    }}
                  />
                </div>
                <p className="text-xl font-semibold text-white text-center">{tech.name}</p>
              </div>
            </motion.div>
          ))}
        </Slider>
      </div>
    </section>
  );
};

export default TechStack;