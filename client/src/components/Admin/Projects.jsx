
import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaEye, FaEyeSlash, FaSearch } from 'react-icons/fa';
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

const ProjectsPage = () => {
  const [projects, setProjects] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [showModal, setShowModal] = useState(false);
  const [form, setForm] = useState({
    name: '',
    description: '',
    techUsed: '',
    liveSiteLink: '',
    picture: null,
    showOnMainPage: false,
  });
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');

  // Fetch projects
  const fetchProjects = async () => {
    try {
      const res = await axios.get(`${API_BASE_URL}/projects`);
      setProjects(res.data || []);
    } catch (error) {
      setError('Failed to load projects. Please try again.');
    }
  };

  // Fetch projects on mount
  useEffect(() => {
    fetchProjects();
  }, []);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    const formData = new FormData();
    formData.append('name', form.name);
    formData.append('description', form.description);
    formData.append('techUsed', form.techUsed);
    formData.append('liveSiteLink', form.liveSiteLink);
    if (form.picture) formData.append('picture', form.picture);
    formData.append('showOnMainPage', form.showOnMainPage.toString());

    // Log FormData for debugging
    for (let [key, value] of formData.entries()) {
      console.log(`${key}:`, value);
    }

    try {
      const token = localStorage.getItem('token');
      await axios.post(`${API_BASE_URL}/projects`, formData, {
        headers: { Authorization: `Bearer ${token}`, 'Content-Type': 'multipart/form-data' },
      });
      await fetchProjects();
      setSuccess('Project added successfully!');
      setForm({
        name: '',
        description: '',
        techUsed: '',
        liveSiteLink: '',
        picture: null,
        showOnMainPage: false,
      });
      setShowModal(false);
    } catch (error) {
      console.error('Frontend error:', error.response?.data, error);
      setError(error.response?.data?.message || 'Failed to add project. Please try again.');
    }
  };

  // Handle image upload
  const handleImageChange = (e) => {
    setForm({ ...form, picture: e.target.files[0] });
  };

  // Toggle showOnMainPage
  const handleToggle = async (id) => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.patch(`${API_BASE_URL}/projects/${id}/toggle`, {}, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(projects.map(project => project._id === id ? res.data : project));
    } catch (error) {
      setError('Failed to toggle visibility. Please try again.');
    }
  };

  // Delete project
  const handleDelete = async (id) => {
    if (!window.confirm('Are you sure you want to delete this project?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/projects/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setProjects(projects.filter(project => project._id !== id));
      setSuccess('Project deleted successfully!');
    } catch (error) {
      setError('Failed to delete project. Please try again.');
    }
  };

  // Filter projects by search term
  const filteredProjects = (projects || []).filter(project =>
    project.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
    project.techUsed.some(tech => tech.toLowerCase().includes(searchTerm.toLowerCase()))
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
        <h2 className="text-xl sm:text-2xl font-bold text-cyan-300 mb-4">Manage Projects</h2>
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
          <div className="relative w-full max-w-xs">
            <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-cyan-300" />
            <input
              type="text"
              placeholder="Search by name, description, or tech..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full pl-10 pr-4 py-2 rounded-lg text-white text-sm sm:text-base"
            />
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="cursor-pointer neon-button px-4 py-2 text-white font-semibold rounded-lg flex items-center gap-2 text-sm sm:text-base"
            onClick={() => setShowModal(true)}
          >
            <FaPlus />
            Add Project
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

      {/* Projects List */}
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 sm:gap-6">
        {filteredProjects.length === 0 ? (
          <p className="text-gray-300 col-span-full text-center text-sm sm:text-base">No projects found.</p>
        ) : (
          filteredProjects.map(project => (
            <motion.div
              key={project._id}
              variants={cardVariants}
              initial="hidden"
              animate="visible"
              className="glass-card p-3 sm:p-4 rounded-lg flex flex-col"
            >
              <img
                src={project.picture}
                alt={project.name}
                className="w-full h-32 sm:h-40 object-cover rounded-md mb-3"
              />
              <h3 className="text-base sm:text-lg font-semibold text-white mb-1">{project.name}</h3>
              <p className="text-sm sm:text-base text-gray-400 line-clamp-2 mb-2">{project.description}</p>
              <p className="text-sm text-gray-500 mb-2">Tech: {project.techUsed.join(', ')}</p>
              {project.liveSiteLink && (
                <a
                  href={project.liveSiteLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-sm text-cyan-300 hover:underline mb-3"
                >
                  Live Site
                </a>
              )}
              <div className="flex gap-2 mt-auto">
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer neon-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleToggle(project._id)}
                  title={project.showOnMainPage ? 'Hide from Main Page' : 'Show on Main Page'}
                >
                  {project.showOnMainPage ? <FaEye size={16} /> : <FaEyeSlash size={16} />}
                </motion.button>
                <motion.button
                  whileHover={{ scale: 1.1 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button p-3 sm:p-2 rounded-full"
                  onClick={() => handleDelete(project._id)}
                  title="Delete Project"
                >
                  <FaTrash size={16} />
                </motion.button>
              </div>
            </motion.div>
          ))
        )}
      </div>

      {/* Add Project Modal */}
      {showModal && (
        <div className="modal-overlay">
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            className="glass-card p-4 sm:p-6 rounded-lg w-11/12 max-w-md"
          >
            <h3 className="text-lg sm:text-xl font-bold text-cyan-300 mb-4">Add New Project</h3>
            <form onSubmit={handleSubmit} className="space-y-4">
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Name</label>
                <input
                  type="text"
                  value={form.name}
                  onChange={(e) => setForm({ ...form, name: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Description</label>
                <textarea
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  rows={4}
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Tech Used (comma-separated)</label>
                <input
                  type="text"
                  value={form.techUsed}
                  onChange={(e) => setForm({ ...form, techUsed: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                  placeholder="e.g., React, Node.js, MongoDB"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Live Site Link (optional)</label>
                <input
                  type="url"
                  value={form.liveSiteLink}
                  onChange={(e) => setForm({ ...form, liveSiteLink: e.target.value })}
                  className="input-field w-full px-3 py-2 sm:px-4 sm:py-2 rounded-lg text-sm sm:text-base"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-sm sm:text-base">Picture</label>
                <input
                  type="file"
                  accept="image/*"
                  onChange={handleImageChange}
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
                  Add Project
                </motion.button>
                <motion.button
                  type="button"
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="cursor-pointer delete-button w-full px-3 py-2 sm:px-4 sm:py-2 text-white font-semibold rounded-lg text-sm sm:text-base"
                  onClick={() => setShowModal(false)}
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

export default ProjectsPage;
