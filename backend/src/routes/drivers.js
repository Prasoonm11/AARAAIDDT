import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET all drivers
router.get('/', async (req, res) => {
  try {
    const drivers = await db.drivers.find();
    res.json(drivers);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// GET driver by ID
router.get('/:id', async (req, res) => {
  try {
    const driver = await db.drivers.findOne({ id: req.params.id });
    if (!driver) return res.status(404).json({ message: 'Driver not found' });
    res.json(driver);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// Update driver personalization settings (seat, mirror, climate, etc.)
router.put('/:id', async (req, res) => {
  try {
    const update = req.body;
    const result = await db.drivers.updateOne({ id: req.params.id }, { $set: update });
    
    // Log the adjustment action to explainable AI
    await db.logs.insert({
      type: 'PERSONALIZATION_UPDATE',
      driverId: req.params.id,
      message: `Cockpit configuration manual override: ${Object.keys(update).join(', ')}`,
      confidence: 100,
      sensors: ['HMI_Input']
    });

    res.json({ success: true, message: 'Personalization settings updated successfully', result });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
