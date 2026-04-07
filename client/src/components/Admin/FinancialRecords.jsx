import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaPlus, FaTrash, FaChartBar } from 'react-icons/fa';
import axios from 'axios';
import { API_BASE_URL } from '../../../api';
import { Bar } from 'react-chartjs-2';
import { Chart as ChartJS, CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend } from 'chart.js';

ChartJS.register(CategoryScale, LinearScale, BarElement, Title, Tooltip, Legend);

const cardVariants = {
  hidden: { opacity: 0, y: 20 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.5 } },
};

const FinancialRecords = () => {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({ amount: '', description: '', date: '' });
  const [totalIncome, setTotalIncome] = useState(0);
  const [graphData, setGraphData] = useState({ labels: [], datasets: [] });
  const [period, setPeriod] = useState('month');
  const [error, setError] = useState('');
  const [success, setSuccess] = useState('');
  const [loading, setLoading] = useState(true);

  // Fetch records
  const fetchRecords = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/financial-records`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecords(res.data || []);
      const total = res.data.reduce((sum, record) => sum + record.amount, 0);
      setTotalIncome(total);
      setLoading(false);
    } catch (error) {
      console.error('Error fetching records:', error);
      setError('Failed to load records. Please try again.');
      setLoading(false);
    }
  };

  // Fetch aggregated data for graph
  const fetchGraphData = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get(`${API_BASE_URL}/financial-records/aggregate?period=${period}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const labels = period === 'month'
        ? res.data.map(d => `${d._id.month}/${d._id.year}`)
        : res.data.map(d => `${d._id.year}`);
      const data = res.data.map(d => d.total);

      setGraphData({
        labels,
        datasets: [{
          label: `Income (${period === 'month' ? 'Monthly' : 'Yearly'})`,
          data,
          backgroundColor: 'rgba(34, 211, 238, 0.6)',
          borderColor: 'rgba(34, 211, 238, 1)',
          borderWidth: 1,
        }],
      });
    } catch (error) {
      console.error('Error fetching graph data:', error);
      setError('Failed to load graph data.');
    }
  };

  useEffect(() => {
    fetchRecords();
    fetchGraphData();
  }, [period]);

  // Clear alerts after 3 seconds
  useEffect(() => {
    if (success || error) {
      const timer = setTimeout(() => {
        setSuccess('');
        setError('');
      }, 3000);
      return () => clearTimeout(timer);
    }
  }, [success, error]);

  // Handle form submission
  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setSuccess('');

    if (!form.amount || form.amount <= 0) return setError('Valid positive amount required.');
    if (!form.description) return setError('Description required.');
    if (!form.date) return setError('Date required.');

    try {
      const token = localStorage.getItem('token');
      const res = await axios.post(
        `${API_BASE_URL}/financial-records`,
        { ...form, amount: parseFloat(form.amount) },
        { headers: { Authorization: `Bearer ${token}` } }
      );
      setRecords([res.data, ...records]);
      setTotalIncome(totalIncome + parseFloat(form.amount));
      setForm({ amount: '', description: '', date: '' });
      setSuccess('Record added successfully!');
      fetchGraphData();
    } catch (error) {
      console.error('Error adding record:', error);
      setError(error.response?.data?.message || 'Failed to add record.');
    }
  };

  // Handle delete
  const handleDelete = async (id, amount) => {
    if (!window.confirm('Delete this record?')) return;
    try {
      const token = localStorage.getItem('token');
      await axios.delete(`${API_BASE_URL}/financial-records/${id}`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      setRecords(records.filter(record => record._id !== id));
      setTotalIncome(totalIncome - amount);
      setSuccess('Record deleted successfully!');
      fetchGraphData();
    } catch (error) {
      console.error('Error deleting record:', error);
      setError(error.response?.data?.message || 'Failed to delete record.');
    }
  };

  return (
    <div className="relative p-2 sm:p-4 md:p-6">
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
          min-height: 40px; /* Touch-friendly input size */
        }
        .input-field:focus {
          outline: none;
          border-color: rgba(34, 211, 238, 0.9);
          box-shadow: 0 0 15px rgba(34, 211, 238, 0.7);
        }
        .alert {
          position: fixed;
          top: 20px;
          right: 10px;
          padding: 0.5rem 0.75rem;
          border-radius: 8px;
          z-index: 1001;
          max-width: 90vw;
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
        .toggle-button {
          background: rgba(34, 211, 238, 0.1);
          border: 1px solid rgba(34, 211, 238, 0.4);
          color: #22d3ee;
        }
        .toggle-button.active {
          background: linear-gradient(45deg, #22d3ee, #3b82f6);
          color: white;
        }
        @media (max-width: 640px) {
          .glass-card {
            padding: 1rem;
          }
          .input-field {
            font-size: 0.875rem;
          }
          .neon-button, .toggle-button {
            font-size: 0.875rem;
            padding: 0.5rem 0.75rem;
          }
          .delete-button {
            padding: 0.5rem;
          }
          .record-item {
            flex-direction: column;
            align-items: flex-start;
            gap: 0.5rem;
          }
          .record-details {
            width: 100%;
          }
          .graph-container {
            height: 200px !important;
          }
        }
      `}</style>

      {/* Header */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        className="mb-4 sm:mb-6"
      >
        <h2 className="text-lg sm:text-xl md:text-2xl font-bold text-cyan-300 mb-2 sm:mb-4">Financial Records</h2>
      </motion.div>

      {/* Alerts */}
      {success && (
        <div className="alert alert-success text-xs sm:text-sm md:text-base">{success}</div>
      )}
      {error && (
        <div className="alert alert-error text-xs sm:text-sm md:text-base">{error}</div>
      )}

      {/* Main Layout */}
      <div className="flex flex-col lg:flex-row gap-4 sm:gap-6">
        {/* Records and Form */}
        <div className="flex-1">
          {/* Add Record Form */}
          <motion.div
            variants={cardVariants}
            initial="hidden"
            animate="visible"
            className="glass-card p-3 sm:p-4 md:p-6 rounded-lg mb-4 sm:mb-6"
          >
            <h3 className="text-base sm:text-lg md:text-xl font-bold text-cyan-300 mb-3 sm:mb-4">Add Income Record</h3>
            <form onSubmit={handleSubmit} className="space-y-3 sm:space-y-4">
              <div>
                <label className="block text-gray-300 mb-1 text-xs sm:text-sm md:text-base">Amount (DZD)</label>
                <input
                  type="number"
                  value={form.amount}
                  onChange={(e) => setForm({ ...form, amount: e.target.value })}
                  className="input-field w-full px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm md:text-base"
                  placeholder="Enter amount"
                  required
                  min="0"
                  step="0.01"
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-xs sm:text-sm md:text-base">Description</label>
                <input
                  type="text"
                  value={form.description}
                  onChange={(e) => setForm({ ...form, description: e.target.value })}
                  className="input-field w-full px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm md:text-base"
                  placeholder="Enter description"
                  required
                />
              </div>
              <div>
                <label className="block text-gray-300 mb-1 text-xs sm:text-sm md:text-base">Date</label>
                <input
                  type="date"
                  value={form.date}
                  onChange={(e) => setForm({ ...form, date: e.target.value })}
                  className="input-field w-full px-2 sm:px-3 py-1 sm:py-2 rounded-lg text-xs sm:text-sm md:text-base"
                  required
                />
              </div>
              <motion.button
                type="submit"
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                className="cursor-pointer neon-button w-full px-3 sm:px-4 py-1 sm:py-2 text-white font-semibold rounded-lg flex items-center justify-center gap-2 text-xs sm:text-sm md:text-base"
              >
                <FaPlus />
                Add Record
              </motion.button>
            </form>
          </motion.div>

          {/* Records List */}
          <div className="space-y-3 sm:space-y-4">
            {loading ? (
              <p className="text-gray-300 text-center text-xs sm:text-sm md:text-base">Loading records...</p>
            ) : records.length === 0 ? (
              <p className="text-gray-300 text-center text-xs sm:text-sm md:text-base">No records found.</p>
            ) : (
              records.map(record => (
                <motion.div
                  key={record._id}
                  variants={cardVariants}
                  initial="hidden"
                  animate="visible"
                  className="glass-card p-2 sm:p-3 md:p-4 rounded-lg flex items-center justify-between record-item"
                >
                  <div className="flex flex-col record-details">
                    <span className="text-xs sm:text-sm md:text-base text-white">{(record.amount)} DZD</span>
                    <span className="text-xs sm:text-xs md:text-sm text-gray-300">{record.description}</span>
                    <span className="text-xs text-gray-400">{new Date(record.date).toLocaleDateString()}</span>
                  </div>
                  <motion.button
                    whileHover={{ scale: 1.1 }}
                    whileTap={{ scale: 0.95 }}
                    className="cursor-pointer delete-button p-1 sm:p-2 rounded-full"
                    onClick={() => handleDelete(record._id, record.amount)}
                    title="Delete Record"
                  >
                    <FaTrash size={14} sm:size={16} />
                  </motion.button>
                </motion.div>
              ))
            )}
          </div>
        </div>

        {/* Total Income Sidebar */}
        <motion.div
          variants={cardVariants}
          initial="hidden"
          animate="visible"
          className="glass-card p-3 sm:p-4 md:p-6 rounded-lg lg:w-64 w-full mt-4 sm:mt-0"
        >
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-cyan-300 mb-3 sm:mb-4">Total Income</h3>
          <p className="text-xl sm:text-2xl md:text-3xl font-bold text-white">{(totalIncome)} DZD</p>
        </motion.div>
      </div>

      {/* Graph */}
      <motion.div
        variants={cardVariants}
        initial="hidden"
        animate="visible"
        className="glass-card p-3 sm:p-4 md:p-6 rounded-lg mt-4 sm:mt-6"
      >
        <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center mb-3 sm:mb-4">
          <h3 className="text-base sm:text-lg md:text-xl font-bold text-cyan-300">Income Trends</h3>
          <div className="flex gap-2 mt-2 sm:mt-0">
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer toggle-button px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm md:text-base ${period === 'month' ? 'active' : ''}`}
              onClick={() => setPeriod('month')}
            >
              Monthly
            </motion.button>
            <motion.button
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className={`cursor-pointer toggle-button px-2 sm:px-3 py-0.5 sm:py-1 rounded-lg text-xs sm:text-sm md:text-base ${period === 'year' ? 'active' : ''}`}
              onClick={() => setPeriod('year')}
            >
              Yearly
            </motion.button>
          </div>
        </div>
        <div className="graph-container h-48 sm:h-64 md:h-80">
          <Bar
            data={graphData}
            options={{
              responsive: true,
              maintainAspectRatio: false,
              plugins: {
                legend: { labels: { color: '#a0aec0', font: { size: 10 } } }, // Smaller font for mobile
                title: { display: false },
              },
              scales: {
                x: { 
                  ticks: { color: '#a0aec0', font: { size: 10 } }, // Smaller font for mobile
                  grid: { color: 'rgba(34, 211, 238, 0.1)' },
                },
                y: {
                  ticks: { 
                    color: '#a0aec0', 
                    font: { size: 10 }, // Smaller font for mobile
                    callback: function(value) {
                      return value.toLocaleString(); // Format large numbers
                    }
                  },
                  grid: { color: 'rgba(34, 211, 238, 0.1)' },
                },
              },
            }}
          />
        </div>
      </motion.div>
    </div>
  );
};

export default FinancialRecords;