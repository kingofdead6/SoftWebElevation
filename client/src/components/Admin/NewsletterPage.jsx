import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaEnvelope, FaTrash, FaSearch, FaPaperPlane, FaCheckSquare, FaSquare } from 'react-icons/fa';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const modalVariants = {
  hidden: { opacity: 0, scale: 0.8 },
  visible: { opacity: 1, scale: 1, transition: { duration: 0.3 } },
};

const NewsletterPage = () => {
  const [emails, setEmails] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedEmails, setSelectedEmails] = useState([]);
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({ subject: '', message: '' });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch emails
  const fetchEmails = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/newsletters`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setEmails(res.data || []);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching emails:', error);
      setError('Failed to load subscriptions. Please try again.');
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmails();
  }, []);
  useEffect(() => {
  if (success || error) {
    const timer = setTimeout(() => {
      setSuccess('');
      setError('');
    }, 3000);
    return () => clearTimeout(timer);
  }
}, [success, error]);

  // Handle select all
  const handleSelectAll = () => {
    if (selectedEmails.length === filteredEmails.length) {
      setSelectedEmails([]);
    } else {
      setSelectedEmails(filteredEmails.map(email => email._id));
    }
  };

  // Handle individual selection
  const handleSelectEmail = (id) => {
    setSelectedEmails(prev =>
      prev.includes(id) ? prev.filter(emailId => emailId !== id) : [...prev, id]
    );
  };

  // Handle delete selected
  const handleDeleteSelected = async () => {
    if (!selectedEmails.length) {
      setError('No emails selected for deletion.');
      return;
    }
    if (!window.confirm(`Delete ${selectedEmails.length} subscription(s)?`)) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/newsletters`, {
        headers: { Authorization: `Bearer ${token}` },
        data: { ids: selectedEmails },
      });
      setEmails(emails.filter(email => !selectedEmails.includes(email._id)));
      setSelectedEmails([]);
      setSuccess('Selected subscriptions deleted successfully!');
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete subscriptions.');
    }
  };

  // Handle send email
  const handleSendEmail = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!selectedEmails.length) return setError('Select at least one email.');
    if (!form.subject) return setError('Subject is required.');
    if (!form.message) return setError('Message is required.');

    try {
      const token = localStorage.getItem('token');
      const selectedEmailAddresses = emails
        .filter(email => selectedEmails.includes(email._id))
        .map(email => email.email);
      await axios.post(
        `${API_BASE_URL}/newsletters/send-email`,
        {
          emails: selectedEmailAddresses,
          subject: form.subject,
          message: form.message,
        },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setSuccess('Emails sent successfully!');
      setForm({ subject: '', message: '' });
      setShowModal(false);
      setSelectedEmails([]);
    } catch (error) {
      console.error('Error sending emails:', error);
      setError(error.response?.data?.message || 'Failed to send emails.');
    }
  };

  // Filter emails by search term
  const filteredEmails = emails.filter(email =>
    email.email.toLowerCase().includes(searchTerm.toLowerCase())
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
        .input-field, .textarea-field {
          background: rgba(255, 255, 255, 0.05);
          border: 1px solid rgba(34, 211, 238, 0.4);
          color: white;
          transition: all 0.3s ease;
        }
        .input-field:focus, .textarea-field:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 0.9);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
        }
        .modal-overlay {
          position: fixed;
          inset: 0;
          background: rgba(0, 0, 0, 0.8);
          z-index: 1000;
          display: flex;
          align-items: center;
          justify-content: center;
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
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 mb-4">Manage Newsletter Subscriptions</h2>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full max-w-xs">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300" />
            <input
              type="text"
              placeholder="Search by email..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10 pr-4 py-2 rounded-lg text-white text-sm sm:text-base"
            />
          </div>
          <div className="flex gap-2">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer neon-button px-4 py-2 text-white font-semibold rounded-lg flex items-center gap-2 text-sm sm:text-base"
              onClick={() => setShowModal(true)}
            >
              <FaPaperPlane />
              Send Email
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="cursor-pointer delete-button px-4 py-2 text-white font-semibold rounded-lg flex items-center gap-2 text-sm sm:text-base"
              onClick={handleDeleteSelected}
            >
              <FaTrash />
              Delete Selected
            </motion.button>
          </div>
        </div>
      </motion.div>

      {/* Alerts */}
      {success && (
        <div className="alert alert-success text-sm sm:text-base">{success}</div>
      )}
      {error && (
        <div className="alert alert-error text-sm sm:text-base">{error}</div>
      )}

      {/* Emails List */}
<div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
  {loading ? (
    <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">Loading subscriptions...</p>
  ) : filteredEmails.length === 0 ? (
    <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No subscriptions found.</p>
  ) : (
    <>
      <div className="flex items-center mb-2 col-span-full">
        <motion.button
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleSelectAll}
          className="cursor-pointer neon-button p-2 rounded-full"
          title={selectedEmails.length === filteredEmails.length ? 'Deselect All' : 'Select All'}
        >
          {selectedEmails.length === filteredEmails.length ? <FaCheckSquare size={20} /> : <FaSquare size={20} />}
        </motion.button>
        <span className="text-gray-300 ml-2 text-sm sm:text-base">
          {selectedEmails.length} of {filteredEmails.length} selected
        </span>
      </div>
      {filteredEmails.map(email => (
        <motion.div
          key={email._id}
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="glass-card p-3 sm:p-4 rounded-lg flex items-center"
        >
          <div className="flex items-center gap-3 w-full">
            <input
              type="checkbox"
              checked={selectedEmails.includes(email._id)}
              onChange={() => handleSelectEmail(email._id)}
              className="cursor-pointer h-4 w-4 sm:h-5 sm:w-5 text-cyan-300 accent-cyan-300"
            />
            <div className="flex items-center gap-2 flex-grow">
              <FaEnvelope className="text-cyan-300" />
              <span className="text-sm sm:text-base text-white">{email.email}</span>
            </div>
          </div>
        </motion.div>
      ))}
    </>
  )}
</div>

      {/* Send Email Modal */}
      {showModal && (
        <div className="modal-overlay">
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            className="glass-card p-4 sm:p-6 rounded-lg w-11/12 max-w-lg"
          >
            <h3 className="text-lg sm:text-xl font-bold text-cyan-300 mb-4">Send Custom Email</h3>
            <form onSubmit={handleSendEmail} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Subject</label>
                <input
                  type="text"
                  value={form.subject}
                  onChange={(e) => setForm({ ...form, subject: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  placeholder="Enter email subject"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Message (HTML supported)</label>
                <textarea
                  value={form.message}
                  onChange={(e) => setForm({ ...form, message: e.target.value })}
                  className="textarea-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  placeholder="Enter your message"
                  rows="6"
                  required
                />
              </div>
              <div className="flex gap-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer neon-button w-full px-3 py-2 sm:px-4 sm:py-2 text-white font-semibold rounded-lg text-sm sm:text-base"
                >
                  Send Email
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button w-full px-3 py-2 sm:px-4 sm:py-2 text-white font-semibold rounded-lg text-sm sm:text-base"
                  onClick={() => {
                    setShowModal(false);
                    setForm({ subject: '', message: '' });
                  }}
                >
                  Cancel
                </motion.button>
              </div>
            </form>
          </motion.div>
        </div>
      )}
    </div>
  );
};

export default NewsletterPage;
