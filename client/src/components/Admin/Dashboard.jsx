import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaUsers, FaEnvelope, FaCog, FaSignOutAlt, FaCode, FaBriefcase, FaServicestack, FaNewspaper, FaLink, FaBars, FaTimes, FaMoneyBillWave } from 'react-icons/fa';
import { useNavigate, Outlet, NavLink } from 'react-router-dom';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { LuBotMessageSquare } from "react-icons/lu";

const sidebarVariants = {
  hidden: { x: -300, opacity: 0 },
  visible: {
    x: 0,
    opacity: 1,
    transition: { duration: 0.6, ease: [0.4, 0, 0.2, 1] },
  },
};

const linkVariants = {
  hover: {
    scale: 1.1,
    color: '#22d3ee',
    transition: { duration: 0.3 },
  },
};

const Dashboard = () => {
  const [admin, setAdmin] = useState(null);
  const [error, setError] = useState('');
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    const verifyToken = async () => {
      try {
        const token = localStorage.getItem('token');
        if (!token) {
          navigate('/');
          return;
        }

        const res = await axios.get(`${API_BASE_URL}/admin/verify`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setAdmin(res.data);
      } catch (err) {
        setError('Invalid or expired session. Please log in again.');
        localStorage.removeItem('token');
        navigate('/');
      }
    };
    verifyToken();
  }, [navigate]);

  const handleLogout = () => {
    localStorage.removeItem('token');
    navigate('/');
  };

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  if (error) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="alert alert-error">{error}</div>
      </div>
    );
  }

  if (!admin) {
    return (
      <div className="min-h-screen bg-gray-950 flex items-center justify-center">
        <div className="text-white text-xl">Loading...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-950 flex overflow-hidden">
      {/* Background Design */}
      <style>{`
        .bg-container {
          position: fixed;
          inset: 0;
          background: radial-gradient(circle at center, rgba(34, 211, 238, 0.2) 0%, rgba(17, 24, 39, 1) 70%);
          z-index: -1;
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
        @keyframes holoScroll {
          0% { background-position: 0 0; }
          100% { background-position: 80px 0; }
        }
        .glass-container {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(34, 211, 238, 0.4);
        }
        .nav-link {
          display: flex;
          align-items: center;
          gap: 1rem;
          padding: 0.75rem 1.5rem;
          color: #a0aec0;
          font-size: 1.1rem;
          border-left: 3px solid transparent;
          transition: all 0.3s ease;
        }
        .nav-link:hover, .nav-link.active {
          color: #22d3ee;
          border-left-color: #22d3ee;
          background: rgba(34, 211, 238, 0.1);
        }
        .logout-button {
          background: linear-gradient(45deg, #ef4444, #dc2626);
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
        }
        .logout-button:hover {
          background: linear-gradient(45deg, #dc2626, #b91c1c);
          box-shadow: 0 0 25px rgba(239, 68, 68, 0.8);
        }
        .alert-error {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid #ef4444;
          color: #ef4444;
          padding: 1rem;
          border-radius: 8px;
          position: fixed;
          top: 20px;
          right: 20px;
          z-index: 1000;
        }
        .hamburger-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
        }
        .hamburger-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.8);
        }
        .backdrop {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.5);
          z-index: 9;
        }
      `}</style>

      {/* Background Design */}
      <div className="bg-container">
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="constellation-particle"></div>
        <div className="holo-grid"></div>
      </div>

      {/* Hamburger Menu Button (Mobile Only) */}
      <motion.button
        className="md:hidden fixed top-4 left-4 z-20 hamburger-button p-3 rounded-lg text-white"
        onClick={toggleSidebar}
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.95 }}
      >
        {isSidebarOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
      </motion.button>

      {/* Sidebar */}
      <motion.aside
        initial="hidden"
        animate={isSidebarOpen || window.innerWidth >= 768 ? 'visible' : 'hidden'}
        variants={sidebarVariants}
        className={`glass-container w-64 h-screen fixed left-0 top-0 p-6 flex flex-col justify-between z-10 ${isSidebarOpen ? 'block' : 'hidden md:block'}`}
      >
        <div>
          <h2 className="text-2xl font-bold text-cyan-300 mb-8">Admin Panel</h2>
          <ul className="space-y-2">
            <li>
              <NavLink to="/dashboard/financial-records" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaMoneyBillWave className="text-xl" />
                Financial Records
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/techstack" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaCode className="text-xl" />
                Tech Stack
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/contact-messages" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaEnvelope className="text-xl" />
                Contact Messages
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/consultation" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <LuBotMessageSquare className="text-xl" />
                Consultations
              </NavLink>

            </li>
            <li>
              <NavLink to="/dashboard/projects" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaBriefcase className="text-xl" />
                Projects
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/services" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaServicestack className="text-xl" />
                Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/additional-services" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaServicestack className="text-xl" />
                Additional Services
              </NavLink>
            </li>
            <li>
              <NavLink to="/dashboard/newsletter" className="nav-link" onClick={() => setIsSidebarOpen(false)}>
                <FaNewspaper className="text-xl" />
                Newsletter
              </NavLink>
            </li>
         
          </ul>
        </div>
        <motion.button
          onClick={handleLogout}
          variants={linkVariants}
          whileHover="hover"
          className="cursor-pointer logout-button w-full px-4 py-2 text-white font-semibold rounded-lg flex items-center gap-2 mt-20 md:mt-50"
        >
          <FaSignOutAlt />
          Logout
        </motion.button>
      </motion.aside>

      {/* Backdrop for Mobile Sidebar */}
      {isSidebarOpen && (
        <div className="backdrop md:hidden" onClick={toggleSidebar}></div>
      )}

      {/* Main Content */}
      <main className={`flex-1 p-4 sm:p-8 ${isSidebarOpen ? 'ml-64 md:ml-64' : 'ml-0 md:ml-64'}`}>
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="glass-container p-4 sm:p-8 rounded-2xl min-h-[calc(100vh-2rem)] sm:min-h-[calc(100vh-4rem)]"
        >
          <h1 className="text-2xl sm:text-3xl font-bold text-white mb-6">Welcome, {admin.username}</h1>
          <Outlet />
        </motion.div>
      </main>
    </div>
  );
};

export default Dashboard;