import express from 'express';
import Services from '../models/Services.js';
import auth from '../middleware/auth.js';

const router = express.Router();

// Add Service
router.post('/', auth, async (req, res) => {
  try {
    if (!req.body.emoji) return res.status(400).json({ message: 'Emoji is required' });
    if (!req.body.title) return res.status(400).json({ message: 'Title is required' });
    if (!req.body.idealFor) return res.status(400).json({ message: 'Ideal For is required' });
    if (!req.body.properties) return res.status(400).json({ message: 'Properties are required' });
    if (!req.body.price) return res.status(400).json({ message: 'Price is required' });

    const service = new Services({
      emoji: req.body.emoji,
      title: req.body.title,
      idealFor: req.body.idealFor,
      properties: req.body.properties.split(',').map(prop => prop.trim()),
      price: req.body.price,
      showOnMainPage: req.body.showOnMainPage === 'true',
    });
    await service.save();
    res.status(201).json(service);
  } catch (error) {
    console.error('Error adding service:', error);
    res.status(500).json({ message: error.message || 'Failed to add service' });
  }
});

// Get all Services
router.get('/', async (req, res) => {
  try {
    const services = await Services.find();
    res.json(services);
  } catch (error) {
    console.error('Error fetching services:', error);
    res.status(500).json({ message: error.message });
  }
});

// Remove Service
router.delete('/:id', auth, async (req, res) => {
  try {
    const service = await Services.findByIdAndDelete(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    res.json({ message: 'Service deleted' });
  } catch (error) {
    console.error('Error deleting service:', error);
    res.status(500).json({ message: error.message });
  }
});

// Toggle showOnMainPage
router.patch('/:id/toggle', auth, async (req, res) => {
  try {
    const service = await Services.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    service.showOnMainPage = !service.showOnMainPage;
    await service.save();
    res.json(service);
  } catch (error) {
    console.error('Error toggling service visibility:', error);
    res.status(500).json({ message: error.message });
  }
});

// Update Service
router.put('/:id', auth, async (req, res) => {
  try {
    const service = await Services.findById(req.params.id);
    if (!service) return res.status(404).json({ message: 'Service not found' });
    if (!req.body.emoji) return res.status(400).json({ message: 'Emoji is required' });
    if (!req.body.title) return res.status(400).json({ message: 'Title is required' });
    if (!req.body.idealFor) return res.status(400).json({ message: 'Ideal For is required' });
    if (!req.body.properties) return res.status(400).json({ message: 'Properties are required' });
    if (!req.body.price) return res.status(400).json({ message: 'Price is required' });

    service.emoji = req.body.emoji;
    service.title = req.body.title;
    service.idealFor = req.body.idealFor;
    service.properties = req.body.properties.split(',').map(prop => prop.trim());
    service.price = req.body.price;
    service.showOnMainPage = req.body.showOnMainPage === 'true';
    await service.save();
    res.json(service);
  } catch (error) {
    console.error('Error updating service:', error);
    res.status(500).json({ message: error.message || 'Failed to update service' });
  }
});

export default router;