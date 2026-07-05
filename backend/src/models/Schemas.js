import mongoose from 'mongoose';

const DriverSchema = new mongoose.Schema({
  id: { type: String, required: true, unique: true },
  name: { type: String, required: true },
  role: { type: String, required: true },
  age: { type: Number, required: true },
  photo: { type: String },
  drivingStyle: { type: String },
  favoriteMusic: { type: String },
  seatPosition: {
    height: Number,
    recline: Number,
    distance: Number
  },
  mirrorPosition: {
    left: Number,
    right: Number
  },
  climate: {
    temp: Number,
    fanSpeed: Number,
    mode: String
  },
  steeringWeight: { type: String },
  navigation: {
    home: String,
    work: String
  },
  chargingPreference: { type: String },
  riskProfile: { type: String },
  drivingScore: { type: Number },
  safetyScore: { type: Number },
  ecoScore: { type: Number },
  aggressiveScore: { type: Number },
  faceSignature: { type: String },
  voiceSignature: { type: String },
  theme: { type: String },
  biometricConfidence: { type: Number },
  authTime: { type: Number }
});

const TripSchema = new mongoose.Schema({
  driverId: { type: String, required: true },
  date: { type: String, required: true },
  distance: { type: Number, required: true },
  duration: { type: String, required: true },
  avgSpeed: { type: Number },
  fuelEfficiency: { type: String },
  batteryCons: { type: String },
  co2Saved: { type: String },
  score: { type: Number }
});

const MaintenanceSchema = new mongoose.Schema({
  batteryHealth: { type: Number, default: 100 },
  brakePadsHealth: { type: Number, default: 100 },
  tyresHealth: { type: Number, default: 100 },
  oilHealth: { type: Number, default: 100 },
  motorHealth: { type: Number, default: 100 },
  coolantHealth: { type: Number, default: 100 },
  predictions: {
    batteryFailureProb: { type: Number, default: 0 },
    brakePadsRUL: { type: String },
    tyresRUL: { type: String },
    oilChangeDue: { type: String },
    coolantFailureProb: { type: Number, default: 0 },
    motorRUL: { type: String }
  }
});

const LogSchema = new mongoose.Schema({
  timestamp: { type: String, required: true },
  type: { type: String, required: true },
  driverId: { type: String },
  message: { type: String, required: true },
  confidence: { type: Number },
  sensors: [String]
});

const LearningSchema = new mongoose.Schema({
  day: { type: String, required: true },
  focus: { type: String, required: true },
  accuracy: { type: Number, required: true },
  parametersLearned: { type: Number, required: true }
});

// Compile models only if they aren't registered yet
if (!mongoose.models.Driver) mongoose.model('Driver', DriverSchema);
if (!mongoose.models.Trip) mongoose.model('Trip', TripSchema);
if (!mongoose.models.Maintenance) mongoose.model('Maintenance', MaintenanceSchema);
if (!mongoose.models.Log) mongoose.model('Log', LogSchema);
if (!mongoose.models.Learning) mongoose.model('Learning', LearningSchema);

export default {
  Driver: mongoose.models.Driver,
  Trip: mongoose.models.Trip,
  Maintenance: mongoose.models.Maintenance,
  Log: mongoose.models.Log,
  Learning: mongoose.models.Learning
};
