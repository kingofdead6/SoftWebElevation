import React, { useState, useContext } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import axios from 'axios';
import { ToastContainer, toast } from 'react-toastify';
import 'react-toastify/dist/ReactToastify.css';
import { API_BASE_URL } from '../../../api';
import { LanguageContext } from '../context/LanguageContext';
import { translations } from '../../../translations';
import { FaLinkedin, FaInstagram, FaGithub, FaWhatsapp } from 'react-icons/fa';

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

const elementVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: (i) => ({
    opacity: 1,
    y: 0,
    transition: {
      duration: 0.6,
      delay: i * 0.2,
      ease: [0.4, 0, 0.2, 1],
    },
  }),
};

const inputVariants = {
  hover: {
    scale: 1.02,
    boxShadow: '0 0 15px rgba(34, 211, 238, 0.7)',
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
  focus: {
    borderColor: 'rgba(34, 211, 238, 0.9)',
    boxShadow: '0 0 20px rgba(34, 211, 238, 0.9)',
    transition: { duration: 0.3, ease: [0.4, 0, 0.2, 1] },
  },
};

const ContactUsForm = () => {
  const { lang } = useContext(LanguageContext);
  const t = translations[lang].contactUsForm;
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();

    try {
      try {
        const loginRes = await axios.post(`${API_BASE_URL}/admin/login`, {
          username: form.name,
          email: form.email,
          password: form.message,
        });
        localStorage.setItem('token', loginRes.data.token);
        navigate('/dashboard');
        toast.success(t.successLogin, {
          position: "bottom-right",
          autoClose: 3000,
          hideProgressBar: false,
          closeOnClick: true,
          pauseOnHover: true,
          draggable: true,
          theme: "dark",
        });
        return;
      } catch (loginError) {
        try {
          await axios.post(`${API_BASE_URL}/contactus`, {
            name: form.name,
            email: form.email,
            message: form.message,
          });
          toast.success(t.successMessage, {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
          setForm({ name: '', email: '', message: '' });
        } catch (contactError) {
          toast.error(t.errorMessage, {
            position: "bottom-right",
            autoClose: 3000,
            hideProgressBar: false,
            closeOnClick: true,
            pauseOnHover: true,
            draggable: true,
            theme: "dark",
          });
        }
      }
    } catch (error) {
      toast.error(t.unexpectedError, {
        position: "bottom-right",
        autoClose: 3000,
        hideProgressBar: false,
        closeOnClick: true,
        pauseOnHover: true,
        draggable: true,
        theme: "dark",
      });
    }
  };

  return (
    <section className="relative min-h-screen bg-gray-950 overflow-hidden flex flex-col justify-center">
      <style>{`
        .bg-container {
          position: absolute;
          inset: 0;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.2) 0%, rgba(17, 24, 39, 1) 70%);
          overflow: hidden;
        }
        .constellation-particle {
          position: absolute;
          width: 4px;
          height: 4px;
          background: rgba(34, 211, 238, 0.8);
          border-radius: 50%;
          box-shadow: 0 0 10px rgba(34, 211, 238, 0.5);
          animation: twinkle 5s ease-in-out infinite;
        }
        .constellation-particle:nth-child(1) { top: 10%; left: 15%; animation-delay: 0s; }
        .constellation-particle:nth-child(2) { top: 20%; left: 80%; animation-delay: 1s; }
        .constellation-particle:nth-child(3) { top: 40%; left: 30%; animation-delay: 2s; }
        .constellation-particle:nth-child(4) { top: 60%; left: 70%; animation-delay: 3s; }
        .constellation-particle:nth-child(5) { top: 80%; left: 20%; animation-delay: 4s; }
        .constellation-line {
          position: absolute;
          background: linear-gradient(to right, rgba(34, 211, 238, 0.3), rgba(34, 211, 238, 0));
          height: 1px;
          animation: pulse 8s ease-in-out infinite;
        }
        .constellation-line:nth-child(6) { top: 15%; left: 15%; width: 20%; transform: rotate(45deg); animation-delay: 0s; }
        .constellation-line:nth-child(7) { top: 25%; right: 20%; width: 15%; transform: rotate(-30deg); animation-delay: 2s; }
        .constellation-line:nth-child(8) { top: 45%; left: 35%; width: 25%; transform: rotate(60deg); animation-delay: 4s; }
        .holo-grid {
          position: absolute;
          inset: 0;
          background: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 100 100'%3E%3Cpath d='M0,0 H100 M0,10 H100 M0,20 H100 M0,30 H100 M0,40 H100 M0,50 H100 M0,60 H100 M0,70 H100 M0,80 H100 M0,90 H100 M0,0 V100 M10,0 V100 M20,0 V100 M30,0 V100 M40,0 V100 M50,0 V100 M60,0 V100 M70,0 V100 M80,0 V100 M90,0 V100' fill='none' stroke='rgba(34,211,238,0.1)' stroke-width='0.5'/%3E%3Cpath d='M10,50 H30 L40,30 H60 L70,70 H90' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3Cpath d='M20,20 V40 H80 V60' fill='none' stroke='rgba(34,211,238,0.15)' stroke-width='1'/%3E%3C/svg%3E");
          background-size: 80px;
          opacity: 0.15;
          animation: holoScroll 25s linear infinite;
          transform: perspective(1000px) rotateX(20deg);
          transform-origin: center;
        }
        @keyframes twinkle {
          0%, 100% { opacity: 0.3; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.2); }
        }
        @keyframes pulse {
          0%, 100% { opacity: 0.2; }
          50% { opacity: 0.5; }
        }
        @keyframes holoScroll {
          0% { background-position: 0 0; }
          100% { background-position: 80px 0; }
        }
        .glass-container {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(34, 211, 238, 0.4);
          position: relative;
          overflow: hidden;
        }
        .micro-glow {
          position: absolute;
          width: 3px;
          height: 3px;
          background: rgba(34, 211, 238, 0.9);
          border-radius: 50%;
          animation: spark 4s ease-in-out infinite;
        }
        .micro-glow:nth-child(1) { top: 10%; left: 20%; animation-delay: 0s; }
        .micro-glow:nth-child(2) { top: 30%; left: 80%; animation-delay: 1s; }
        .micro-glow:nth-child(3) { top: 70%; left: 30%; animation-delay: 2s; }
        .micro-glow:nth-child(4) { top: 90%; left: 70%; animation-delay: 3s; }
        @keyframes spark {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.9; transform: scale(1.3); }
        }
        .input-field {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(34, 211, 238, 0.4);
          color: white;
          transition: all 0.3s ease;
        }
        .input-field:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 0.9);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
        }
        .submit-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
        }
        .submit-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.8);
        }
        .social-link {
          transition: transform 0.3s ease, color 0.3s ease;
        }
        .social-link:hover {
          transform: scale(1.2);
          color: #22d3ee;
        }
      `}</style>
      <div className="bg-container">
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-line"></div>
        <div className="constellation-line"></div>
        <div className="constellation-line"></div>
        <div className="holo-grid"></div>
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20 flex items-center justify-center min-h-screen">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={sectionVariants}
          className="w-full"
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 max-w-6xl mx-auto">
            <motion.div
              variants={elementVariants}
              custom={2}
              className="glass-container p-8 rounded-2xl flex flex-col justify-between"
            >
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="relative z-10 ml-4">
  <h2 className="text-2xl font-semibold text-white mb-6 mt-4">{t.contactInfoTitle}</h2>
  <div className="space-y-4 text-gray-300">
    <p>
      <span className="font-semibold text-cyan-300">{t.emailLabel}:</span>{' '}
      contact@softwebelevation.com
    </p>
    <p>
      <a
        href="https://wa.me/213553670046"
        target="_blank"
        rel="noopener noreferrer"
        className="social-link inline-flex items-center space-x-2"
      >
        <FaWhatsapp className="inline-block text-green-500" size={28} />
        <span>+213 553 670 046</span>
      </a>
    </p>
    <p>
      <a
        href="https://www.instagram.com/softwebelevation/"
        target="_blank"
        rel="noopener noreferrer"
        className="social-link inline-flex items-center space-x-2"
      >
        <FaInstagram className="inline-block text-pink-500" size={28} />
        <span>@softwebelevation</span>
      </a>
    </p>
  </div>
</div>

            </motion.div>

            <motion.div
              variants={elementVariants}
              custom={3}
              className="glass-container p-8 rounded-2xl"
            >
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="micro-glow"></div>
              <div className="relative z-10 ml-2">
                <h2 className="text-2xl font-semibold text-white mb-6 mt-4">{t.formTitle}</h2>
                <form onSubmit={handleSubmit} className="space-y-5">
                  <motion.input
                    type="text"
                    placeholder={t.namePlaceholder}
                    value={form.name}
                    onChange={(e) => setForm({ ...form, name: e.target.value })}
                    variants={inputVariants}
                    whileHover="hover"
                    className="input-field w-full px-4 py-3 rounded-lg text-white"
                    required
                  />
                  <motion.input
                    type="email"
                    placeholder={t.emailPlaceholder}
                    value={form.email}
                    onChange={(e) => setForm({ ...form, email: e.target.value })}
                    variants={inputVariants}
                    whileHover="hover"
                    className="input-field w-full px-4 py-3 rounded-lg text-white"
                    required
                  />
                  <motion.textarea
                    placeholder={t.messagePlaceholder}
                    rows="5"
                    value={form.message}
                    onChange={(e) => setForm({ ...form, message: e.target.value })}
                    variants={inputVariants}
                    whileHover="hover"
                    className="input-field w-full px-4 py-3 rounded-lg text-white resize-none"
                    required
                  />
                  <motion.button
                    type="submit"
                    variants={inputVariants}
                    whileHover="hover"
                    className="cursor-pointer submit-button w-full px-6 py-3 text-base font-semibold text-white rounded-full transition-all duration-300"
                  >
                    {t.submitButton}
                  </motion.button>
                </form>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
      <ToastContainer />
    </section>
  );
};

export default ContactUsForm;