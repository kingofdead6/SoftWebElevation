import express from 'express';
import FinancialRecord from '../models/FinancialRecord.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Add a record (admin)
router.post('/', auth, async (req, res) => {
  try {
    const { amount, description, date } = req.body;
    if (!amount || amount <= 0) return res.status(400).json({ message: 'Valid positive amount required' });
    if (!description) return res.status(400).json({ message: 'Description required' });
    if (!date || isNaN(Date.parse(date))) return res.status(400).json({ message: 'Valid date required' });

    const record = new FinancialRecord({
      amount,
      description,
      date: new Date(date),
      adminId: req.user._id,
    });
    await record.save();
    res.status(201).json(record);
  } catch (error) {
    console.error('Error adding record:', error);
    res.status(500).json({ message: error.message || 'Failed to add record' });
  }
});

// Get all records (admin)
router.get('/', auth, async (req, res) => {
  try {
    const {
      page = 1,
      limit = 10,
      sortBy = 'date',
      sortOrder = 'desc',
    } = req.query;
    const skip = (parseInt(page) - 1) * parseInt(limit);

    const records = await FinancialRecord.find({ adminId: req.user._id })
      .sort({ [sortBy]: sortOrder === 'desc' ? -1 : 1 })
      .skip(skip)
      .limit(parseInt(limit));
    res.json(records);
  } catch (error) {
    console.error('Error fetching records:', error);
    res.status(500).json({ message: 'Failed to load records' });
  }
});

// Delete record (admin)
router.delete('/:id', auth, async (req, res) => {
  try {
    const record = await FinancialRecord.findOneAndDelete({
      _id: req.params.id,
      adminId: req.user._id,
    });
    if (!record) return res.status(404).json({ message: 'Record not found' });
    res.json({ message: 'Record deleted' });
  } catch (error) {
    console.error('Error deleting record:', error);
    res.status(500).json({ message: error.message });
  }
});

// Get aggregated income (admin)
router.get('/aggregate', auth, async (req, res) => {
  try {
    const { period = 'month' } = req.query; // 'month' or 'year'
    const groupBy = period === 'month'
      ? {
          $group: {
            _id: {
              year: { $year: '$date' },
              month: { $month: '$date' },
            },
            total: { $sum: '$amount' },
          },
        }
      : {
          $group: {
            _id: { year: { $year: '$date' } },
            total: { $sum: '$amount' },
          },
        };

    const data = await FinancialRecord.aggregate([
      { $match: { adminId: req.user._id } },
      groupBy,
      { $sort: { '_id.year': 1, '_id.month': 1 } },
    ]);

    res.json(data);
  } catch (error) {
    console.error('Error aggregating income:', error);
    res.status(500).json({ message: 'Failed to aggregate income' });
  }
});

export default router;
