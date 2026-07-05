import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET trips for a driver or all trips if admin/fleet manager
router.get('/', async (req, res) => {
  try {
    const { driverId } = req.query;
    const query = driverId ? { driverId } : {};
    const trips = await db.trips.find(query);
    res.json(trips);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST a new trip (simulated after a run)
router.post('/', async (req, res) => {
  try {
    const trip = req.body;
    const newTrip = await db.trips.insert(trip);
    
    // Log the event
    await db.logs.insert({
      type: 'TRIP_RECORDED',
      driverId: trip.driverId,
      message: `Trip recorded: ${trip.distance} km completed. Safety score: ${trip.score}/100`,
      confidence: 100,
      sensors: ['GPS', 'CAN_Bus', 'Odometer']
    });

    res.json({ success: true, trip: newTrip });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
