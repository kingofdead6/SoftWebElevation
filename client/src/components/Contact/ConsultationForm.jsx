import React, { useState, useEffect, memo, useContext } from 'react';
import { motion } from 'framer-motion';
import { gsap } from 'gsap';
import { API_BASE_URL } from '../../../api';
import axios from 'axios';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';

const fieldVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      delay: i * 0.1,
      duration: 0.4,
      ease: 'easeOut',
    },
  }),
};

const buttonVariants = {
  hover: {
    scale: 1.05,
    boxShadow: '0 0 20px rgba(34, 211, 238, 0.6), 0 0 40px rgba(59, 130, 246, 0.4)',
    transition: {
      duration: 0.2,
      ease: 'easeOut',
    },
  },
};

const FormField = memo(({ label, name, value, onChange, type = 'text', required = false, options = null, rows = null, index }) => (
  <motion.div custom={index} initial="hidden" animate="visible" variants={fieldVariants}>
    <label className="block text-sm font-medium text-white mb-1">
      {label} {required && '*'}
    </label>
    {Array.isArray(options) ? (
      <select
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        className="w-full px-4 py-2 rounded-md bg-gray-700/50 text-white border border-cyan-400/50 focus:ring-2 focus:ring-cyan-400 outline-none backdrop-blur-sm"
      >
        {options.map((option, i) => (
          <option key={i} value={option.value}>{option.label}</option>
        ))}
      </select>
    ) : rows ? (
      <textarea
        name={name}
        value={value}
        onChange={onChange}
        rows={rows}
        placeholder={options?.placeholder || ''}
        className="w-full px-4 py-2 rounded-md bg-gray-700/50 text-white border border-cyan-400/50 focus:ring-2 focus:ring-cyan-400 outline-none backdrop-blur-sm"
      />
    ) : (
      <input
        type={type}
        name={name}
        value={value}
        onChange={onChange}
        required={required}
        placeholder={options?.placeholder || ''}
        className="w-full px-4 py-2 rounded-md bg-gray-700/50 text-white border border-cyan-400/50 focus:ring-2 focus:ring-cyan-400 outline-none backdrop-blur-sm"
      />
    )}
  </motion.div>
));

const ConsultationForm = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].consultationForm;
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    company: '',
    projectType: '',
    otherProjectType: '',
    timeline: '',
    description: '',
  });
  const [submitted, setSubmitted] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${API_BASE_URL}/consultations`, formData);
      setSubmitted(true);
    } catch (error) {
      console.error('Error submitting form:', error);
    }
  };

  useEffect(() => {
    if (!submitted) {
      const button = document.querySelector('.submit-button');
      gsap.to(button, {
        scale: 1.02,
        opacity: 0.9,
        duration: 0.8,
        ease: 'power1.inOut',
        repeat: -1,
        yoyo: true,
      });
      return () => {
        gsap.killTweensOf(button);
      };
    }
  }, [submitted]);

  const projectTypeOptions = t.projectTypes.map((type, index) => ({
    value: index === 0 ? '' : type.value,
    label: type.label,
  }));

  const timelineOptions = t.timelines.map((type, index) => ({
    value: index === 0 ? '' : type.value,
    label: type.label,
  }));

  return (
    <div className="min-h-screen bg-gray-900 flex items-center justify-center py-20 px-4 sm:px-6 lg:px-8 relative overflow-hidden">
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
        .circuit-line:nth-child(1) { top: 10%; left: 0; width: 50%; animation-delay: 0s; }
        .circuit-line:nth-child(2) { top: 30%; right: 0; width: 60%; animation-delay: 2s; }
        .circuit-line:nth-child(3) { top: 50%; left: 0; width: 70%; animation-delay: 4s; }
        .circuit-line:nth-child(4) { top: 70%; right: 0; width: 55%; animation-delay: 6s; }
        .micro-particle {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(34, 211, 238, 0.7);
          border-radius: 50%;
          animation: sparkle 5s ease-in-out infinite;
        }
        .micro-particle:nth-child(1) { top: 15%; left: 20%; animation-delay: 0s; }
        .micro-particle:nth-child(2) { top: 35%; left: 80%; animation-delay: 1s; }
        .micro-particle:nth-child(3) { top: 65%; left: 30%; animation-delay: 2s; }
        .micro-particle:nth-child(4) { top: 85%; left: 70%; animation-delay: 3s; }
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
        @keyframes hexagonFlow {
          0% { background-position: 0 0; }
          100% { background-position: 50px 0; }
        }
      `}</style>
      <div className="absolute inset-0">
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
        <div className="hexagon-pattern"></div>
      </div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.6, ease: 'easeOut' }}
        className="relative max-w-3xl w-full bg-gray-800/80 backdrop-blur-md rounded-xl shadow-xl p-10 border border-cyan-400/30"
      >
        <motion.h2
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="text-3xl sm:text-4xl font-extrabold text-white mb-6 text-center"
        >
          {t.title} <span className="bg-clip-text text-transparent bg-gradient-to-r from-cyan-300 to-blue-500">{t.titleHighlight}</span>
        </motion.h2>

        {submitted ? (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="text-center text-cyan-400"
          >
            <h3 className="text-2xl font-semibold mb-2">{t.successTitle}</h3>
            <p className="mb-4">{t.successMessage}</p>
            <a
              href="/"
              className="relative z-10 inline-block bg-gradient-to-r from-cyan-300 to-blue-500 text-white font-semibold text-lg py-2 px-8 rounded-full hover:from-cyan-400 hover:to-blue-600 transition-all duration-300"
            >
              {t.backButton}
            </a>
          </motion.div>
        ) : (
          <div className="space-y-4">
            <FormField
              label={t.fullNameLabel}
              name="fullName"
              value={formData.fullName}
              onChange={handleChange}
              required
              index={0}
              options={{ placeholder: t.fullNamePlaceholder }}
            />
            <FormField
              label={t.emailLabel}
              name="email"
              value={formData.email}
              onChange={handleChange}
              type="email"
              required
              index={1}
              options={{ placeholder: t.emailPlaceholder }}
            />
            <FormField
              label={t.phoneLabel}
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              type="tel"
              index={2}
              options={{ placeholder: t.phonePlaceholder }}
            />
            <FormField
              label={t.companyLabel}
              name="company"
              value={formData.company}
              onChange={handleChange}
              index={3}
              options={{ placeholder: t.companyPlaceholder }}
            />
            <FormField
              label={t.projectTypeLabel}
              name="projectType"
              value={formData.projectType}
              onChange={handleChange}
              required
              options={projectTypeOptions}
              index={4}
            />
            {formData.projectType === (lang === 'en' ? 'Other' : 'Autre') && (
              <FormField
                label={t.otherProjectTypeLabel}
                name="otherProjectType"
                value={formData.otherProjectType}
                onChange={handleChange}
                required
                index={5}
                options={{ placeholder: t.otherProjectTypePlaceholder }}
              />
            )}
            <FormField
              label={t.timelineLabel}
              name="timeline"
              value={formData.timeline}
              onChange={handleChange}
              required
              options={timelineOptions}
              index={6}
            />
            <FormField
              label={t.descriptionLabel}
              name="description"
              value={formData.description}
              onChange={handleChange}
              rows={4}
              index={7}
              options={{ placeholder: t.descriptionPlaceholder }}
            />
            <motion.button
              type="submit"
              onClick={handleSubmit}
              variants={buttonVariants}
              whileHover="hover"
              className="cursor-pointer submit-button w-full py-3 mt-4 text-white font-semibold bg-gradient-to-r from-cyan-500 to-blue-600 rounded-lg shadow-lg hover:from-blue-600 hover:to-cyan-500 transition-colors"
            >
              {t.submitButton}
            </motion.button>
          </div>
        )}
      </motion.div>
    </div>
  );
};

export default ConsultationForm;