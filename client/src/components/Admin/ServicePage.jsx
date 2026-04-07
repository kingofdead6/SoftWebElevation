import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaEye, FaEyeSlash, FaEdit, FaSearch } from 'react-icons/fa';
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

const ServicePage = () => {
  const [services, setServices] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [isEditMode, setIsEditMode] = useState(false);
  const [editId, setEditId] = useState(null);
  const [form, setForm] = useState({
    emoji: '',
    title: '',
    idealFor: '',
    properties: '',
    price: '',
    showOnMainPage: false,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch services
  const fetchServices = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/services`);
      setServices(res.data || []);
    } catch (error) {
      setError('Failed to load services. Please try again.');
      console.error('Error fetching services:', error);
    }
  };

  // Fetch services on mount
  useEffect(() => {
    fetchServices();
  }, []);

  // Handle form submission (add or edit)
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.emoji) return setError('Emoji is required');
    if (!form.title) return setError('Title is required');
    if (!form.idealFor) return setError('Ideal For is required');
    if (!form.properties) return setError('Properties are required');
    if (!form.price) return setError('Price is required');

    const formData = {
      emoji: form.emoji,
      title: form.title,
      idealFor: form.idealFor,
      properties: form.properties,
      price: form.price,
      showOnMainPage: form.showOnMainPage.toString(),
    };

    try {
      const token = localStorage.getItem('token');
      if (isEditMode) {
        // Update existing service
        const res = await axios.put(`${API_BASE_URL}/services/${editId}`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setServices(services.map(service => (service._id === editId ? res.data : service)));
        setSuccess('Service updated successfully!');
      } else {
        // Add new service
        const res = await axios.post(`${API_BASE_URL}/services`, formData, {
          headers: { Authorization: `Bearer ${token}` },
        });
        setServices([...services, res.data]);
        setSuccess('Service added successfully!');
      }
      setForm({ emoji: '', title: '', idealFor: '', properties: '', price: '', showOnMainPage: false });
      setShowModal(false);
      setIsEditMode(false);
      setEditId(null);
    } catch (error) {
      console.error('Frontend error:', error.response?.data, error);
      setError(error.response?.data?.message || 'Failed to save service. Please try again.');
    }
  };

  // Handle edit button
  const handleEdit = (service) => {
    setForm({
      emoji: service.emoji,
      title: service.title,
      idealFor: service.idealFor,
      properties: service.properties.join(', '),
      price: service.price,
      showOnMainPage: service.showOnMainPage,
    });
    setEditId(service._id);
    setIsEditMode(true);
    setShowModal(true);
  };

  // Toggle showOnMainPage
  const handleToggle = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(`${API_BASE_URL}/services/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServices(services.map(service => (service._id === id ? res.data : service)));
    } catch (error) {
      setError('Failed to toggle visibility. Please try again.');
    }
  };

  // Delete service
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this service?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/services/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setServices(services.filter(service => service._id !== id));
      setSuccess('Service deleted successfully!');
    } catch (error) {
      setError('Failed to delete service. Please try again.');
    }
  };

  // Filter services by search term
  const filteredServices = services.filter(service =>
    service.title.toLowerCase().includes(searchTerm.toLowerCase())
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
        .edit-button {
          background: linear-gradient(45deg, #10b981, #059669);
          box-shadow: 0 0 15px rgba(16, 185, 129, 0.5);
        }
        .edit-button:hover {
          background: linear-gradient(45deg, #059669, #047857);
          box-shadow: 0 0 25px rgba(16, 185, 129, 0.8);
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
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 mb-4">Manage Services</h2>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full max-w-xs">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300" />
            <input
              type="text"
              placeholder="Search by title..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10 pr-4 py-2 rounded-lg text-white text-sm sm:text-base"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer neon-button px-4 py-2 text-white font-semibold rounded-lg flex items-center gap-2 text-sm sm:text-base"
            onClick={() => {
              setIsEditMode(false);
              setForm({ emoji: '', title: '', idealFor: '', properties: '', price: '', showOnMainPage: false });
              setShowModal(true);
            }}
          >
            <FaPlus />
            Add Service
          </motion.button>
        </div>
      </motion.div>

      {/* Alerts */}
      {success && (
        <div className="alert alert-success text-sm sm:text-base">{success}</div>
      )}
      {error && (
        <div className="alert alert-error text-sm sm:text-base">{error}</div>
      )}

      {/* Services List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 gap-4 sm:gap-6">
        {filteredServices.length === 0 ? (
          <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No services found.</p>
        ) : (
          filteredServices.map(service => (
            <motion.div
              key={service._id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="glass-card p-3 sm:p-4 rounded-lg flex flex-col"
            >
              <div className="flex items-center mb-2">
                <span className="text-2xl mr-2">{service.emoji}</span>
                <h3 className="text-base sm:text-lg font-semibold text-white">{service.title}</h3>
              </div>
              <p className="text-sm sm:text-base text-gray-400 mb-2">
                <span className="font-semibold text-cyan-300">Ideal For:</span> {service.idealFor}
              </p>
              <div className="text-sm sm:text-base text-gray-400 mb-3">
                <span className="font-semibold text-cyan-300">Features:</span>
                <ul className="list-disc list-inside">
                  {service.properties.map((prop, index) => (
                    <li key={index}>{prop}</li>
                  ))}
                </ul>
              </div>
              <p className="text-sm sm:text-base text-gray-400 mb-3">
                <span className="font-semibold text-cyan-300">Price:</span> {service.price}
              </p>
              <div className="flex gap-2 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer neon-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleToggle(service._id)}
                  title={service.showOnMainPage ? 'Hide from Main Page' : 'Show on Main Page'}
                >
                  {service.showOnMainPage ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer edit-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleEdit(service)}
                  title="Edit Service"
                >
                  <FaEdit size={16} />
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleDelete(service._id)}
                  title="Delete Service"
                >
                  <FaTrash size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Add/Edit Service Modal */}
      {showModal && (
        <div className="modal-overlay">
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            className="glass-card p-4 sm:p-6 rounded-lg w-11/12 max-w-md"
          >
            <h3 className="text-lg sm:text-xl font-bold text-cyan-300 mb-4">
              {isEditMode ? 'Edit Service' : 'Add New Service'}
            </h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Emoji</label>
                <input
                  type="text"
                  value={form.emoji}
                  onChange={(e) => setForm({ ...form, emoji: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  placeholder="e.g., 🚀"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Title</label>
                <input
                  type="text"
                  value={form.title}
                  onChange={(e) => setForm({ ...form, title: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Ideal For</label>
                <input
                  type="text"
                  value={form.idealFor}
                  onChange={(e) => setForm({ ...form, idealFor: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Properties (comma-separated)</label>
                <textarea
                  value={form.properties}
                  onChange={(e) => setForm({ ...form, properties: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  placeholder="e.g., Feature 1, Feature 2, Feature 3"
                  rows="3"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Price (DZD)</label>
                <input
                  type="text"
                  value={form.price}
                  onChange={(e) => setForm({ ...form, price: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  required
                />
              </div>
              <div className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={form.showOnMainPage}
                  onChange={(e) => setForm({ ...form, showOnMainPage: e.target.checked })}
                  className="cursor-pointer form-checkbox h-4 w-4 sm:h-5 sm:w-5 text-cyan-300"
                />
                <label className="text-gray-300 text-sm sm:text-base">Show on Main Page</label>
              </div>
              <div className="flex gap-2">
                <motion.button
                  type="submit"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer neon-button w-full px-3 py-2 sm:px-4 sm:py-2 text-white font-semibold rounded-lg text-sm sm:text-base"
                >
                  {isEditMode ? 'Update Service' : 'Add Service'}
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button w-full px-3 py-2 sm:px-4 sm:py-2 text-white font-semibold rounded-lg text-sm sm:text-base"
                  onClick={() => {
                    setShowModal(false);
                    setIsEditMode(false);
                    setForm({ emoji: '', title: '', idealFor: '', properties: '', price: '', showOnMainPage: false });
                    setEditId(null);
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

export default ServicePage;