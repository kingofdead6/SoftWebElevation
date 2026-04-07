import React, { useState, useEffect, memo } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FaEye, FaEyeSlash, FaTrash, FaSearch, FaTimes } from 'react-icons/fa';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.95 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3, ease: 'easeOut' } },
  exit: { opacity: 0, scale: 0.95, transition: { duration: 0.2, ease: 'easeIn' } },
};

const Modal = memo(({ consultation, onClose, onToggleSeen, onDelete }) => (
  <motion.div
    className="fixed inset-0 bg-black/50 backdrop-blur-sm flex items-center justify-center z-50"
    initial={{ opacity: 0 }}
    animate={{ opacity: 1 }}
    exit={{ opacity: 0 }}
    onClick={onClose}
  >
    <motion.div
      variants={modalVariants}
      initial="hidden"
      animate="visible"
      exit="exit"
      className="relative bg-gray-800/80 backdrop-blur-md rounded-xl border border-cyan-400/30 p-6 sm:p-8 max-w-lg w-full mx-4"
      onClick={(e) => e.stopPropagation()}
    >
      <div className="absolute inset-0 overflow-hidden">
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
      </div>
      <button
        className="absolute top-4 right-4 text-cyan-300 hover:text-cyan-400"
        onClick={onClose}
      >
        <FaTimes size={20} />
      </button>
      <h3 className="text-xl sm:text-2xl font-semibold text-white mb-4">{consultation.fullName}</h3>
      <div className="space-y-3 text-sm sm:text-base text-gray-300">
        <p><span className="font-semibold text-cyan-300">Email:</span> {consultation.email}</p>
        {consultation.phone && <p><span className="font-semibold text-cyan-300">Phone:</span> {consultation.phone}</p>}
        {consultation.company && <p><span className="font-semibold text-cyan-300">Company:</span> {consultation.company}</p>}
        <p><span className="font-semibold text-cyan-300">Project Type:</span> {consultation.projectType}</p>
        {consultation.otherProjectType && (
          <p><span className="font-semibold text-cyan-300">Other Project Type:</span> {consultation.otherProjectType}</p>
        )}
        <p><span className="font-semibold text-cyan-300">Timeline:</span> {consultation.timeline}</p>
        {consultation.description && (
          <p><span className="font-semibold text-cyan-300">Description:</span> {consultation.description}</p>
        )}
        <p><span className="font-semibold text-cyan-300">Submitted:</span> {new Date(consultation.createdAt).toLocaleDateString()}</p>
        <p><span className="font-semibold text-cyan-300">Status:</span> {consultation.seen ? 'Seen' : 'Unseen'}</p>
      </div>
      <div className="flex gap-3 mt-6">
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="neon-button p-3 rounded-full"
          onClick={() => onToggleSeen(consultation._id)}
          title={consultation.seen ? 'Mark as Unseen' : 'Mark as Seen'}
        >
          {consultation.seen ? <FaEye size= {16} /> : <FaEyeSlash size={16} />}
        </motion.button>
        <motion.button
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.95 }}
          className="delete-button p-3 rounded-full"
          onClick={() => onDelete(consultation._id)}
          title="Delete Consultation"
        >
          <FaTrash size={16} />
        </motion.button>
      </div>
    </motion.div>
  </motion.div>
));

const ConsultationMessages = () => {
  const [consultations, setConsultations] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [selectedConsultation, setSelectedConsultation] = useState(null);

  // Fetch consultations
  const fetchConsultations = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/consultations`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConsultations(res.data || []);
    } catch (error) {
      setError('Failed to load consultations. Please try again.');
    }
  };

  // Fetch consultations on mount
  useEffect(() => {
    fetchConsultations();
  }, []);

  // Toggle seen status
  const handleToggleSeen = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(`${API_BASE_URL}/consultations/${id}/toggle-seen`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConsultations(consultations.map(consultation => consultation._id === id ? res.data : consultation));
      if (selectedConsultation?._id === id) {
        setSelectedConsultation(res.data);
      }
    } catch (error) {
      setError('Failed to toggle seen status. Please try again.');
    }
  };

  // Delete consultation
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this consultation?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/consultations/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setConsultations(consultations.filter(consultation => consultation._id !== id));
      setSuccess('Consultation deleted successfully!');
      setSelectedConsultation(null);
    } catch (error) {
      setError('Failed to delete consultation. Please try again.');
    }
  };

  // Filter consultations by search term
  const filteredConsultations = (consultations || []).filter(consultation =>
    consultation.fullName.toLowerCase().includes(searchTerm.toLowerCase()) ||
    consultation.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (consultation.company || '').toLowerCase().includes(searchTerm.toLowerCase()) ||
    (consultation.description || '').toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative p-4 sm:p-6 overflow-hidden">
      {/* Styles */}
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
        @keyframes sparkle {
          0%, 100% { opacity: 0.4; transform: scale(1); }
          50% { opacity: 0.8; transform: scale(1.3); }
        }
        .glass-card {
          background: rgba(17, 24, 39, 0.7);
          backdrop-filter: blur(14px);
          border: 1px solid rgba(34, 211, 238, 0.4);
          transition: all 0.3s ease;
        }
        .glass-card:hover {
          box-shadow: 0 0 20px rgba(34, 211, 238, 0.5);
        }
        .neon-button {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.5);
        }
        .neon-button:hover {
          background: linear-gradient(45deg, #06b6d4, #2563eb);
          box-shadow: 0 0 25px rgba(34, 211, 238, 0.8);
        }
        .delete-button {
          background: linear-gradient(45deg, #ef4444, #dc2626);
          box-shadow: 0 0 15px rgba(239, 68, 68, 0.5);
        }
        .delete-button:hover {
          background: linear-gradient(45deg, #dc2626, #b91c1c);
          box-shadow: 0 0 25px rgba(239, 68, 68, 0.8);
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
        .alert {
          position: fixed;
          top: 20px;
          right: 20px;
          padding: 0.75rem 1rem;
          border-radius: 8px;
          z-index: 1001;
        }
        .alert-success {
          background: rgba(34, 211, 238, 0.2);
          border: 1px solid #22d3ee;
          color: #22d3ee;
        }
        .alert-error {
          background: rgba(239, 68, 68, 0.2);
          border: 1px solid #ef4444;
          color: #ef4444;
        }
      `}</style>

      {/* Background Effects */}
      <div className="absolute inset-0">
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="circuit-line"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
        <div className="micro-particle"></div>
      </div>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="relative mb-6 max-w-7xl mx-auto"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 mb-4 text-center">
          Manage Consultation Requests
        </h2>
        <div className="relative w-full max-w-xs mx-auto">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300" />
          <input
            type="text"
            placeholder="Search by name, email, company, or description..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field w-full pl-10 pr-4 py-2 rounded-lg text-white text-sm sm:text-base"
          />
        </div>
      </motion.div>

      {/* Alerts */}
      {success && (
        <div className="alert alert-success text-sm sm:text-base">{success}</div>
      )}
      {error && (
        <div className="alert alert-error text-sm sm:text-base">{error}</div>
      )}

      {/* Consultations List */}
      <div className="relative grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6 max-w-7xl mx-auto">
        {filteredConsultations.length === 0 ? (
          <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No consultations found.</p>
        ) : (
          filteredConsultations.map(consultation => (
            <motion.div
              key={consultation._id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="glass-card p-3 sm:p-4 rounded-lg flex flex-col cursor-pointer"
              onClick={() => setSelectedConsultation(consultation)}
            >
              <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{consultation.fullName}</h3>
              <p className="text-sm sm:text-base text-gray-400 mb-3">Project: {consultation.projectType}</p>
              <div className="flex gap-2 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="neon-button p-3 sm:p-2 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleToggleSeen(consultation._id);
                  }}
                  title={consultation.seen ? 'Mark as Unseen' : 'Mark as Seen'}
                >
                  {consultation.seen ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="delete-button p-3 sm:p-2 rounded-full"
                  onClick={(e) => {
                    e.stopPropagation();
                    handleDelete(consultation._id);
                  }}
                  title="Delete Consultation"
                >
                  <FaTrash size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Modal Popup */}
      <AnimatePresence>
        {selectedConsultation && (
          <Modal
            consultation={selectedConsultation}
            onClose={() => setSelectedConsultation(null)}
            onToggleSeen={handleToggleSeen}
            onDelete={handleDelete}
          />
        )}
      </AnimatePresence>
    </div>
  );
};

export default ConsultationMessages;