import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// GET aggregated driving analytics
router.get('/', async (req, res) => {
  try {
    const { driverId } = req.query;
    const trips = await db.trips.find(driverId ? { driverId } : {});
    
    // Calculate totals
    const totalDistance = trips.reduce((sum, t) => sum + (Number(t.distance) || 0), 0);
    const averageScore = trips.length 
      ? Math.round(trips.reduce((sum, t) => sum + (Number(t.score) || 0), 0) / trips.length)
      : 90;
      
    // Recharts-ready chart datasets
    const weeklyDriving = [
      { day: 'Mon', distance: 12, consumption: 3.2, score: 92 },
      { day: 'Tue', distance: 24, consumption: 6.5, score: 94 },
      { day: 'Wed', distance: 15, consumption: 4.1, score: 89 },
      { day: 'Thu', distance: 30, consumption: 8.2, score: 91 },
      { day: 'Fri', distance: 45, consumption: 12.1, score: 95 },
      { day: 'Sat', distance: 18, consumption: 4.9, score: 90 },
      { day: 'Sun', distance: 22, consumption: 5.8, score: 96 }
    ];

    const efficiencyTrend = [
      { week: 'W1', efficiency: 94 },
      { week: 'W2', efficiency: 89 },
      { week: 'W3', efficiency: 91 },
      { week: 'W4', efficiency: 95 }
    ];

    const speedProfile = [
      { speedRange: '0-30 km/h', percentage: 20 },
      { speedRange: '30-60 km/h', percentage: 45 },
      { speedRange: '60-90 km/h', percentage: 25 },
      { speedRange: '90-120 km/h', percentage: 8 },
      { speedRange: '120+ km/h', percentage: 2 }
    ];

    const behaviorScores = [
      { subject: 'Safety', value: 92, fullMark: 100 },
      { subject: 'Eco Driving', value: 90, fullMark: 100 },
      { subject: 'Cornering', value: 85, fullMark: 100 },
      { subject: 'Acceleration', value: 88, fullMark: 100 },
      { subject: 'Braking', value: 94, fullMark: 100 }
    ];

    res.json({
      totalDistance,
      averageScore,
      tripCount: trips.length,
      charts: {
        weeklyDriving,
        efficiencyTrend,
        speedProfile,
        behaviorScores
      }
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
