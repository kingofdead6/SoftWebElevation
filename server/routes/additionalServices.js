import express from 'express';
import AdditionalServices from '../models/AdditionalServices.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Add AdditionalService
router.post('/', auth, async (req, res) => {
  try {
    if (!req.body.name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    if (!req.body.price) {
      return res.status(400).json({ message: 'Price is required' });
    }
    const additionalService = new AdditionalServices({
      name: req.body.name,
      price: req.body.price,
      showOnMainPage: req.body.showOnMainPage === 'true',
    });
    await additionalService.save();
    res.status(201).json(additionalService);
  } catch (error) {
    console.error('Error adding additional service:', error);
    res.status(500).json({ message: error.message || 'Failed to add additional service' });
  }
});

// Get all AdditionalServices
router.get('/', async (req, res) => {
  try {
    const additionalServices = await AdditionalServices.find();
    res.json(additionalServices);
  } catch (error) {
    console.error('Error fetching additional services:', error);
    res.status(500).json({ message: error.message });
  }
});

// Remove AdditionalService
router.delete('/:id', auth, async (req, res) => {
  try {
    const additionalService = await AdditionalServices.findByIdAndDelete(req.params.id);
    if (!additionalService) return res.status(404).json({ message: 'AdditionalService not found' });
    res.json({ message: 'AdditionalService deleted' });
  } catch (error) {
    console.error('Error deleting additional service:', error);
    res.status(500).json({ message: error.message });
  }
});

// Toggle showOnMainPage
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    const additionalService = await AdditionalServices.findById(req.params.id);
    if (!additionalService) return res.status(404).json({ message: 'AdditionalService not found' });
    additionalService.showOnMainPage = !additionalService.showOnMainPage;
    await additionalService.save();
    res.json(additionalService);
  } catch (error) {
    console.error('Error toggling additional service visibility:', error);
    res.status(500).json({ message: error.message });
  }
});

// Update AdditionalService
router.put('/:id', auth, async (req, res) => {
  try {
    const additionalService = await AdditionalServices.findById(req.params.id);
    if (!additionalService) return res.status(404).json({ message: 'AdditionalService not found' });
    if (!req.body.name) {
      return res.status(400).json({ message: 'Name is required' });
    }
    if (!req.body.price) {
      return res.status(400).json({ message: 'Price is required' });
    }
    additionalService.name = req.body.name;
    additionalService.price = req.body.price;
    additionalService.showOnMainPage = req.body.showOnMainPage === 'true';
    await additionalService.save();
    res.json(additionalService);
  } catch (error) {
    console.error('Error updating additional service:', error);
    res.status(500).json({ message: error.message || 'Failed to update additional service' });
  }
});

export default router;