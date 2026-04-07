import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEye, FaEyeSlash, FaTrash, FaSearch } from 'react-icons/fa';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const ContactUsMessages = () => {
  const [messages, setMessages] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch messages
  const fetchMessages = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/contactus`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(res.data || []);
    } catch (error) {
      setError('Failed to load messages. Please try again.');
    }
  };

  // Fetch messages on mount
  useEffect(() => {
    fetchMessages();
  }, []);

  // Toggle seen status
  const handleToggleSeen = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(`${API_BASE_URL}/contactus/${id}/toggle-seen`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(messages.map(message => message._id === id ? res.data : message));
    } catch (error) {
      setError('Failed to toggle seen status. Please try again.');
    }
  };

  // Delete message
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this message?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/contactus/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setMessages(messages.filter(message => message._id !== id));
      setSuccess('Message deleted successfully!');
    } catch (error) {
      setError('Failed to delete message. Please try again.');
    }
  };

  // Filter messages by search term
  const filteredMessages = (messages || []).filter(message =>
    message.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.email.toLowerCase().includes(searchTerm.toLowerCase()) ||
    message.message.toLowerCase().includes(searchTerm.toLowerCase())
  );

  return (
    <div className="relative p-4 sm:p-6">
      {/* Styles */}
      <style>{`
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

      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-6"
      >
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 mb-4">Manage Contact Messages</h2>
        <div className="relative w-full max-w-xs">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300" />
          <input
            type="text"
            placeholder="Search by name, email, or message..."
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

      {/* Messages List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {filteredMessages.length === 0 ? (
          <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No messages found.</p>
        ) : (
          filteredMessages.map(message => (
            <motion.div
              key={message._id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="glass-card p-3 sm:p-4 rounded-lg flex flex-col"
            >
              <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{message.name}</h3>
              <p className="text-sm sm:text-base text-gray-300 mb-1">{message.email}</p>
              <p className="text-sm sm:text-base text-gray-400 line-clamp-3 mb-3">{message.message}</p>
              <div className="flex gap-2 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer neon-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleToggleSeen(message._id)}
                  title={message.seen ? 'Mark as Unseen' : 'Mark as Seen'}
                >
                  {message.seen ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleDelete(message._id)}
                  title="Delete Message"
                >
                  <FaTrash size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>
    </div>
  );
};

export default ContactUsMessages;