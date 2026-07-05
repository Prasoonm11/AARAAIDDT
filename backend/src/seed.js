import mongoose from 'mongoose';
import dotenv from 'dotenv';
import { connectDB, isFallbackMode } from './db.js';
import './models/Schemas.js';

dotenv.config();

const INITIAL_DRIVERS = [
  {
    id: 'raj',
    name: 'Raj Kumar',
    role: 'Driver',
    age: 34,
    photo: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Eco-Friendly & Smooth',
    favoriteMusic: 'Chill Electronic / Ambient Synth',
    seatPosition: { height: 45, recline: 15, distance: 60 },
    mirrorPosition: { left: 12, right: 14 },
    climate: { temp: 21.5, fanSpeed: 3, mode: 'Auto Sync' },
    steeringWeight: 'Comfort',
    navigation: { home: 'Tata Tech Hinjewadi, Pune', work: 'Tata Motors Plant, Pimpri' },
    chargingPreference: 'Off-Peak Charging (10 PM - 6 AM)',
    riskProfile: 'Low Risk',
    drivingScore: 94,
    safetyScore: 95,
    ecoScore: 96,
    aggressiveScore: 10,
    faceSignature: 'face_raj_123',
    voiceSignature: 'voice_raj_99',
    theme: 'electric-blue',
    biometricConfidence: 98,
    authTime: 2.1
  },
  {
    id: 'aditi',
    name: 'Aditi Sharma',
    role: 'Engineer',
    age: 29,
    photo: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Sporty & Dynamic',
    favoriteMusic: 'Upbeat Rock / Indie Pop',
    seatPosition: { height: 30, recline: 10, distance: 45 },
    mirrorPosition: { left: 10, right: 10 },
    climate: { temp: 20.0, fanSpeed: 5, mode: 'Face Flow' },
    steeringWeight: 'Sport',
    navigation: { home: 'Baner, Pune', work: 'Engineering R&D Center' },
    chargingPreference: 'High-Performance DC Fast Charging',
    riskProfile: 'Medium Risk',
    drivingScore: 87,
    safetyScore: 85,
    ecoScore: 78,
    aggressiveScore: 35,
    faceSignature: 'face_aditi_456',
    voiceSignature: 'voice_aditi_88',
    theme: 'cyan-purple',
    biometricConfidence: 99,
    authTime: 1.8
  },
  {
    id: 'john',
    name: 'John Doe',
    role: 'Fleet Manager',
    age: 42,
    photo: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Defensive & Steady',
    favoriteMusic: 'Classic Rock & Podcasts',
    seatPosition: { height: 50, recline: 18, distance: 70 },
    mirrorPosition: { left: 15, right: 15 },
    climate: { temp: 22.0, fanSpeed: 2, mode: 'Floor Flow' },
    steeringWeight: 'Comfort',
    navigation: { home: 'Kalyani Nagar, Pune', work: 'Logistics Depot A' },
    chargingPreference: 'Daily Scheduled AC Slow Charging',
    riskProfile: 'Very Low Risk',
    drivingScore: 96,
    safetyScore: 98,
    ecoScore: 95,
    aggressiveScore: 5,
    faceSignature: 'face_john_789',
    voiceSignature: 'voice_john_77',
    theme: 'amber-orange',
    biometricConfidence: 97,
    authTime: 2.5
  },
  {
    id: 'priya',
    name: 'Priya Patel',
    role: 'Driver',
    age: 31,
    photo: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Balanced & Relaxed',
    favoriteMusic: 'Classical / Acoustic Jazz',
    seatPosition: { height: 40, recline: 12, distance: 50 },
    mirrorPosition: { left: 11, right: 12 },
    climate: { temp: 23.0, fanSpeed: 1, mode: 'Quiet Wind' },
    steeringWeight: 'Standard',
    navigation: { home: 'Wakad, Pune', work: 'TCS Sahyadri Park' },
    chargingPreference: 'Eco Mode Smart Charging',
    riskProfile: 'Low Risk',
    drivingScore: 91,
    safetyScore: 92,
    ecoScore: 90,
    aggressiveScore: 12,
    faceSignature: 'face_priya_101',
    voiceSignature: 'voice_priya_66',
    theme: 'emerald-green',
    biometricConfidence: 96,
    authTime: 2.2
  },
  {
    id: 'chauffeur',
    name: 'Chauffeur AI',
    role: 'Guest',
    age: 0,
    photo: 'https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Ultra-Smooth Autonomous',
    favoriteMusic: 'Lo-Fi Jazz / Calm Rain Binaural',
    seatPosition: { height: 55, recline: 25, distance: 80 },
    mirrorPosition: { left: 0, right: 0 },
    climate: { temp: 22.5, fanSpeed: 2, mode: 'Indirect Breeze' },
    steeringWeight: 'Autonomous',
    navigation: { home: 'Flexible Autonomous Roaming', work: 'Tata Tech HQ' },
    chargingPreference: 'Automatic Induction Charging',
    riskProfile: 'Zero Risk',
    drivingScore: 99,
    safetyScore: 100,
    ecoScore: 98,
    aggressiveScore: 1,
    faceSignature: 'chauffeur_face',
    voiceSignature: 'chauffeur_voice',
    theme: 'deep-purple',
    biometricConfidence: 100,
    authTime: 0.5
  },
  {
    id: 'alex',
    name: 'Prasoon Mathur',
    role: 'Admin',
    age: 36,
    photo: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?auto=format&fit=crop&q=80&w=200',
    drivingStyle: 'Custom & Technical',
    favoriteMusic: 'Synthwave / Cyberpunk Soundtrack',
    seatPosition: { height: 35, recline: 12, distance: 55 },
    mirrorPosition: { left: 11, right: 11 },
    climate: { temp: 19.5, fanSpeed: 4, mode: 'Max AC' },
    steeringWeight: 'Sport Dynamic',
    navigation: { home: 'Koregaon Park, Pune', work: 'Tata R&D Lab' },
    chargingPreference: 'Manual Override Fast Charge',
    riskProfile: 'Low Risk',
    drivingScore: 92,
    safetyScore: 91,
    ecoScore: 85,
    aggressiveScore: 18,
    faceSignature: 'face_alex_007',
    voiceSignature: 'voice_alex_07',
    theme: 'crimson-pink',
    biometricConfidence: 99,
    authTime: 1.5
  }
];

const INITIAL_TRIPS = INITIAL_DRIVERS.flatMap(d => [
  {
    driverId: d.id,
    date: '2026-07-04',
    distance: d.id === 'john' ? 110 : 25,
    duration: d.id === 'john' ? '2.5 hours' : '35 mins',
    avgSpeed: d.id === 'aditi' ? 54 : 42,
    fuelEfficiency: d.id === 'aditi' ? '14.1 km/l' : '17.8 km/l',
    batteryCons: '14.5 kWh',
    co2Saved: d.id === 'john' ? '15.5 kg' : '3.2 kg',
    score: d.drivingScore || 90
  },
  {
    driverId: d.id,
    date: '2026-07-03',
    distance: d.id === 'john' ? 85 : 18,
    duration: d.id === 'john' ? '2.0 hours' : '28 mins',
    avgSpeed: 40,
    fuelEfficiency: '18.1 km/l',
    batteryCons: '15.0 kWh',
    co2Saved: d.id === 'john' ? '11.8 kg' : '2.5 kg',
    score: (d.drivingScore || 90) - 2
  }
]);

const INITIAL_MAINTENANCE = {
  batteryHealth: 92,
  brakePadsHealth: 84,
  tyresHealth: 78,
  oilHealth: 95,
  motorHealth: 91,
  coolantHealth: 88,
  predictions: {
    batteryFailureProb: 2.1,
    brakePadsRUL: '12,500 km',
    tyresRUL: '8,400 km',
    oilChangeDue: '15,000 km',
    coolantFailureProb: 3.5,
    motorRUL: '240,000 km'
  }
};

const INITIAL_LEARNING = [
  { day: 'Day 1', focus: 'Seat Preference Calibration', accuracy: 82, parametersLearned: 3 },
  { day: 'Week 1', focus: 'Climate & Playlist Adaptations', accuracy: 88, parametersLearned: 8 },
  { day: 'Month 1', focus: 'Route Optimization & Range Forecasting', accuracy: 91, parametersLearned: 15 },
  { day: '6 Months', focus: 'Biometric Stress & Fatigue Correlates', accuracy: 95, parametersLearned: 27 },
  { day: '1 Year', focus: 'Comprehensive Cognitive Profile Fusion', accuracy: 98, parametersLearned: 45 }
];

async function seed() {
  await connectDB();

  if (isFallbackMode) {
    console.log('🌱 Seeding local JSON database completed successfully via automatic initialization.');
    process.exit(0);
  }

  try {
    const Driver = mongoose.model('Driver');
    const Trip = mongoose.model('Trip');
    const Maintenance = mongoose.model('Maintenance');
    const Learning = mongoose.model('Learning');

    console.log('🧹 Clearing existing collections...');
    await Driver.deleteMany({});
    await Trip.deleteMany({});
    await Maintenance.deleteMany({});
    await Learning.deleteMany({});

    console.log('🚀 Seeding Drivers...');
    await Driver.insertMany(INITIAL_DRIVERS);

    console.log('🚀 Seeding Trips...');
    await Trip.insertMany(INITIAL_TRIPS);

    console.log('🚀 Seeding Maintenance...');
    await Maintenance.create(INITIAL_MAINTENANCE);

    console.log('🚀 Seeding Learning History...');
    await Learning.insertMany(INITIAL_LEARNING);

    console.log('✅ MongoDB Database seeded successfully!');
    process.exit(0);
  } catch (error) {
    console.error('❌ Error during MongoDB seeding:', error);
    process.exit(1);
  }
}

seed();
