import mongoose from 'mongoose';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const LOCAL_DB_PATH = path.join(__dirname, '../local_db.json');

export let isFallbackMode = false;

// Mock database state
let localData = {
  drivers: [],
  trips: [],
  maintenance: {},
  logs: [],
  learningHistory: []
};

// Seed dataset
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
    authTime: 2.1,
    recentTrips: [
      { id: 'trip-1', date: '2026-07-04', distance: 28, duration: '42 mins', avgSpeed: 40, fuelEfficiency: '18.2 km/l', batteryCons: '14.5 kWh', co2Saved: '3.8 kg', score: 95 },
      { id: 'trip-2', date: '2026-07-03', distance: 15, duration: '25 mins', avgSpeed: 36, fuelEfficiency: '17.5 km/l', batteryCons: '15.1 kWh', co2Saved: '2.1 kg', score: 92 }
    ]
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
    authTime: 1.8,
    recentTrips: [
      { id: 'trip-3', date: '2026-07-04', distance: 45, duration: '50 mins', avgSpeed: 54, fuelEfficiency: '14.1 km/l', batteryCons: '18.2 kWh', co2Saved: '5.2 kg', score: 86 },
      { id: 'trip-4', date: '2026-07-02', distance: 30, duration: '35 mins', avgSpeed: 51, fuelEfficiency: '15.0 km/l', batteryCons: '17.5 kWh', co2Saved: '3.6 kg', score: 88 }
    ]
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
    authTime: 2.5,
    recentTrips: [
      { id: 'trip-5', date: '2026-07-04', distance: 110, duration: '2.5 hours', avgSpeed: 44, fuelEfficiency: '19.5 km/l', batteryCons: '13.1 kWh', co2Saved: '15.5 kg', score: 97 },
      { id: 'trip-6', date: '2026-07-03', distance: 85, duration: '2.0 hours', avgSpeed: 42, fuelEfficiency: '18.8 km/l', batteryCons: '13.6 kWh', co2Saved: '11.8 kg', score: 95 }
    ]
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
    authTime: 2.2,
    recentTrips: [
      { id: 'trip-7', date: '2026-07-04', distance: 18, duration: '30 mins', avgSpeed: 36, fuelEfficiency: '16.8 km/l', batteryCons: '15.8 kWh', co2Saved: '2.4 kg', score: 90 },
      { id: 'trip-8', date: '2026-07-03', distance: 20, duration: '32 mins', avgSpeed: 37, fuelEfficiency: '17.0 km/l', batteryCons: '15.5 kWh', co2Saved: '2.8 kg', score: 92 }
    ]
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
    authTime: 0.5,
    recentTrips: [
      { id: 'trip-9', date: '2026-07-04', distance: 50, duration: '60 mins', avgSpeed: 50, fuelEfficiency: '20.0 km/l', batteryCons: '12.0 kWh', co2Saved: '7.1 kg', score: 99 }
    ]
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
    authTime: 1.5,
    recentTrips: [
      { id: 'trip-10', date: '2026-07-04', distance: 35, duration: '40 mins', avgSpeed: 52, fuelEfficiency: '15.5 km/l', batteryCons: '16.8 kWh', co2Saved: '4.5 kg', score: 93 }
    ]
  }
];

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

const INITIAL_LEARNING_HISTORY = [
  { day: 'Day 1', focus: 'Seat Preference Calibration', accuracy: 82, parametersLearned: 3 },
  { day: 'Week 1', focus: 'Climate & Playlist Adaptations', accuracy: 88, parametersLearned: 8 },
  { day: 'Month 1', focus: 'Route Optimization & Range Forecasting', accuracy: 91, parametersLearned: 15 },
  { day: '6 Months', focus: 'Biometric Stress & Fatigue Correlates', accuracy: 95, parametersLearned: 27 },
  { day: '1 Year', focus: 'Comprehensive Cognitive Profile Fusion', accuracy: 98, parametersLearned: 45 }
];

// Helper to save JSON DB
function saveLocalDb() {
  fs.writeFileSync(LOCAL_DB_PATH, JSON.stringify(localData, null, 2), 'utf-8');
}

// Load local JSON DB
function loadLocalDb() {
  if (fs.existsSync(LOCAL_DB_PATH)) {
    try {
      localData = JSON.parse(fs.readFileSync(LOCAL_DB_PATH, 'utf-8'));
    } catch (e) {
      console.error('Error reading local DB, re-seeding...', e);
      localData = {
        drivers: INITIAL_DRIVERS,
        trips: INITIAL_DRIVERS.flatMap(d => d.recentTrips.map(t => ({ ...t, driverId: d.id }))),
        maintenance: INITIAL_MAINTENANCE,
        logs: [],
        learningHistory: INITIAL_LEARNING_HISTORY
      };
      saveLocalDb();
    }
  } else {
    localData = {
      drivers: INITIAL_DRIVERS,
      trips: INITIAL_DRIVERS.flatMap(d => d.recentTrips.map(t => ({ ...t, driverId: d.id }))),
      maintenance: INITIAL_MAINTENANCE,
      logs: [],
      learningHistory: INITIAL_LEARNING_HISTORY
    };
    saveLocalDb();
  }
}

export async function connectDB() {
  const mongoUri = process.env.MONGODB_URI;
  if (!mongoUri) {
    console.warn('⚠️ No MONGODB_URI found in environment variables. Falling back to local file database.');
    isFallbackMode = true;
    loadLocalDb();
    return;
  }

  try {
    mongoose.set('strictQuery', true);
    await mongoose.connect(mongoUri, {
      serverSelectionTimeoutMS: 3000
    });
    console.log('✅ Connected to MongoDB server successfully.');
  } catch (error) {
    console.error('❌ MongoDB Connection failed:', error.message);
    console.warn('⚠️ Falling back to local JSON file database manager.');
    isFallbackMode = true;
    loadLocalDb();
  }
}

// Unified Database API wrapper
export const db = {
  // Drivers API
  drivers: {
    find: async () => {
      if (isFallbackMode) return localData.drivers;
      // If MongoDB, we would use driver model
      return mongoose.model('Driver').find({});
    },
    findOne: async (query) => {
      if (isFallbackMode) {
        const key = Object.keys(query)[0];
        return localData.drivers.find(d => String(d[key]) === String(query[key])) || null;
      }
      return mongoose.model('Driver').findOne(query);
    },
    updateOne: async (query, update) => {
      if (isFallbackMode) {
        const key = Object.keys(query)[0];
        const driverIndex = localData.drivers.findIndex(d => String(d[key]) === String(query[key]));
        if (driverIndex > -1) {
          const actualUpdate = update.$set || update;
          localData.drivers[driverIndex] = {
            ...localData.drivers[driverIndex],
            ...actualUpdate
          };
          saveLocalDb();
          return { nModified: 1 };
        }
        return { nModified: 0 };
      }
      return mongoose.model('Driver').updateOne(query, update);
    }
  },

  // Trips API
  trips: {
    find: async (query = {}) => {
      if (isFallbackMode) {
        if (query.driverId) {
          return localData.trips.filter(t => t.driverId === query.driverId);
        }
        return localData.trips;
      }
      return mongoose.model('Trip').find(query);
    },
    insert: async (trip) => {
      if (isFallbackMode) {
        const newTrip = { id: `trip-${Date.now()}`, ...trip };
        localData.trips.push(newTrip);
        saveLocalDb();
        return newTrip;
      }
      return mongoose.model('Trip').create(trip);
    }
  },

  // Maintenance API
  maintenance: {
    get: async () => {
      if (isFallbackMode) return localData.maintenance;
      return mongoose.model('Maintenance').findOne({});
    },
    update: async (update) => {
      if (isFallbackMode) {
        localData.maintenance = { ...localData.maintenance, ...update };
        saveLocalDb();
        return localData.maintenance;
      }
      return mongoose.model('Maintenance').findOneAndUpdate({}, update, { new: true, upsert: true });
    }
  },

  // Logs API
  logs: {
    find: async () => {
      if (isFallbackMode) return localData.logs;
      return mongoose.model('Log').find({}).sort({ timestamp: -1 });
    },
    insert: async (log) => {
      const newLog = { timestamp: new Date().toISOString(), ...log };
      if (isFallbackMode) {
        newLog.id = `log-${Date.now()}`;
        localData.logs.unshift(newLog);
        if (localData.logs.length > 100) localData.logs.pop(); // Keep last 100 logs
        saveLocalDb();
        return newLog;
      }
      return mongoose.model('Log').create(newLog);
    }
  },


  // Learning History API
  learning: {
    find: async () => {
      if (isFallbackMode) return localData.learningHistory;
      return mongoose.model('Learning').find({});
    },
    insert: async (item) => {
      if (isFallbackMode) {
        localData.learningHistory.push(item);
        saveLocalDb();
        return item;
      }
      return mongoose.model('Learning').create(item);
    }
  }
};
