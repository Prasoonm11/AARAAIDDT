import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET maintenance parameters & predictions
router.get('/', async (req, res) => {
  try {
    const data = await db.maintenance.get();
    res.json(data);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST maintenance update (simulate wear and tear or servicing)
router.post('/update', async (req, res) => {
  try {
    const updated = await db.maintenance.update(req.body);
    
    await db.logs.insert({
      type: 'MAINTENANCE_UPDATE',
      message: `Vehicle subsystem health levels updated via telemetry.`,
      confidence: 100,
      sensors: ['OBD2_Scanner', 'Tire_Pressure_Monitor', 'Battery_BMS']
    });

    res.json({ success: true, data: updated });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
