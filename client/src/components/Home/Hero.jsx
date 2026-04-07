import React, { useContext } from 'react';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const Hero = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].hero;

  return (
    <div className="relative h-screen w-full overflow-hidden">
      {/* Video Background */}
      <video
        autoPlay
        loop
        muted
        playsInline
        className="absolute inset-0 w-full h-full object-cover z-0 scale-105"
      >
        <source
          src="https://res.cloudinary.com/dtwa3lxdk/video/upload/v1750708855/HomeBack_wpxftl.mp4"
          type="video/mp4"
        />
        Your browser does not support the video tag.
      </video>

      {/* Overlay */}
      <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/50 to-transparent z-10"></div>
      {/* Content */}
      <div className="relative z-20 flex flex-col items-center justify-center h-full text-center px-6 sm:px-8">
        <h1 className="text-4xl sm:text-5xl md:text-7xl font-extrabold text-white mb-5 tracking-wide animate-slide-in">
          {t.title} <span className="text-cyan-300 bg-clip-text bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </h1>
        <p className="text-lg sm:text-xl md:text-2xl text-gray-100 max-w-3xl mb-10 leading-loose font-medium animate-slide-in-delay">
          {t.subtitle}
        </p>
        <div className="flex flex-col sm:flex-row gap-4 animate-slide-in-delay-2">
          <a
            href="/contact-us"
            className="px-8 py-4 bg-gradient-to-r from-cyan-500 to-blue-600 text-white font-semibold text-lg rounded-full hover:from-cyan-600 hover:to-blue-700 transition-all duration-500 transform hover:scale-110 shadow-xl hover:shadow-cyan-500/50"
          >
            {t.ctaPrimary}
          </a>
          <a
            href="/projects"
            className="px-8 py-4 border-2 border-cyan-400 text-cyan-300 font-semibold text-lg rounded-full hover:bg-cyan-400/10 hover:text-cyan-200 transition-all duration-500 transform hover:scale-110 shadow-xl"
          >
            {t.ctaSecondary}
          </a>
        </div>
      </div>
      <style jsx>{`
        @keyframes slide-in {
          from { opacity: 0; transform: translateY(30px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-delay {
          0%, 30% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        @keyframes slide-in-delay-2 {
          0%, 50% { opacity: 0; transform: translateY(30px); }
          100% { opacity: 1; transform: translateY(0); }
        }
        .animate-slide-in {
          animation: slide-in 1.2s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .animate-slide-in-delay {
          animation: slide-in-delay 1.4s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
        .animate-slide-in-delay-2 {
          animation: slide-in-delay-2 1.6s cubic-bezier(0.4, 0, 0.2, 1) forwards;
        }
      `}</style>
    </div>
  );
};

export default Hero;