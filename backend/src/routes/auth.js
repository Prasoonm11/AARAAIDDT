import express from 'express';
import jwt from 'jsonwebtoken';
import { db } from '../db.js';

const router = express.Router();
const JWT_SECRET = process.env.JWT_SECRET || 'hackathon_secret_twin_key_2026';

router.post('/login', async (req, res) => {
  const { role, driverId } = req.body;
  
  let targetDriverId = driverId || 'raj';
  if (role === 'Owner (Female)') targetDriverId = 'aditi';
  if (role === 'Owner (Male)') targetDriverId = 'alex';


  const driver = await db.drivers.findOne({ id: targetDriverId });
  const name = driver ? driver.name : 'Raj Kumar';

  // Create token with role, name and driverId context
  const token = jwt.sign(
    { role: role || 'Driver', name, driverId: targetDriverId },
    JWT_SECRET,
    { expiresIn: '24h' }
  );

  res.json({
    success: true,
    token,
    user: {
      role: role || 'Driver',
      name,
      driverId: targetDriverId,
      email: `${targetDriverId}@tatatechnologies.com`,
      photo: driver ? driver.photo : ''
    }
  });
});

export default router;
