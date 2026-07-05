import { create } from 'zustand';
import { toast } from 'sonner';




export interface DriverProfile {
  id: string;
  name: string;
  role: string;
  age: number;
  photo: string;
  drivingStyle: string;
  favoriteMusic: string;
  seatPosition: { height: number; recline: number; distance: number };
  mirrorPosition: { left: number; right: number };
  climate: { temp: number; fanSpeed: number; mode: string };
  steeringWeight: string;
  navigation: { home: string; work: string };
  chargingPreference: string;
  riskProfile: string;
  drivingScore: number;
  safetyScore: number;
  ecoScore: number;
  aggressiveScore: number;
  theme: string;
  biometricConfidence?: number;
  authTime?: number;
  recentTrips?: any[];
}

export interface SimulationState {
  activeDemo: 'none' | 'calm-morning' | 'aggressive-evening' | 'fun-night' | 'manual';
  timing: 'Morning' | 'Evening' | 'Night' | 'Afternoon';
  style: 'Calm' | 'Aggressive' | 'Fun';
  urgency: 'Not urgent' | 'Moderate' | 'Urgent';
  fatigue: 'Low' | 'Medium' | 'High';
  speed: number;
  isBraking: boolean;
  accelerationState: 'idle' | 'accelerating' | 'cruise' | 'braking';
  recommendedRoutes: { name: string; info: string; timeMinutes: number; selected: boolean }[];
  ambientColor: string;
  ambientBrightness: number; // 0-100
  musicTrack: string;
  logs: string[];
  lastTimeReduction: number; // timestamp in ms
  climateTemp: number;
  climateFanSpeed: number;
}



interface AlertMessage {
  id: string;
  type: 'FATIGUE' | 'SAFETY' | 'MAINTENANCE' | 'SYSTEM' | 'EMERGENCY';
  message: string;
  timestamp: string;
  critical: boolean;
}

interface DriverState {
  // Auth
  isAuthenticated: boolean;
  userRole: string;
  token: string | null;

  // Drivers
  drivers: DriverProfile[];
  activeDriver: DriverProfile | null;
  
  // Real-time Drive Simulation (replacing old cockpit store)
  simulation: SimulationState;
  
  // Warnings & Voice
  alerts: AlertMessage[];
  voiceDialogue: { role: 'user' | 'assistant'; text: string }[];
  isVoiceSpeaking: boolean;

  // Learning Engine State
  learningEngine: {
    isTraining: boolean;
    epochs: number;
    history: { epoch: number; accuracy: number; loss: number }[];
    currentAccuracy: number;
    currentLoss: number;
  };

  // Actions
  login: (token: string, user: { role: string; name: string; driverId: string; photo: string }) => void;
  logout: () => void;
  setDrivers: (drivers: DriverProfile[]) => void;
  setActiveDriver: (driverId: string) => void;
  
  // Simulation Actions
  startDemo: (demoType: 'calm-morning' | 'aggressive-evening' | 'fun-night') => void;
  startManualDemo: () => void;
  updateSimulationParam: (params: Partial<Pick<SimulationState, 'timing' | 'style' | 'urgency' | 'fatigue'>>) => void;
  stopSimulation: () => void;
  tickSimulation: () => void;
  addSimLog: (log: string) => void;
  applyAdaptations: () => void;

  
  // Warnings/Alerts actions
  addAlert: (alert: Omit<AlertMessage, 'id' | 'timestamp'>) => void;
  clearAlerts: () => void;
  removeAlert: (id: string) => void;
  addVoiceMessage: (msg: { role: 'user' | 'assistant'; text: string }) => void;
  setVoiceSpeaking: (speaking: boolean) => void;
  startTraining: (epochs: number) => Promise<void>;
}

const DEFAULT_SIMULATION: SimulationState = {
  activeDemo: 'none',
  timing: 'Morning',
  style: 'Calm',
  urgency: 'Not urgent',
  fatigue: 'Low',
  speed: 0,
  isBraking: false,
  accelerationState: 'idle',
  recommendedRoutes: [],
  ambientColor: '#0066cc',
  ambientBrightness: 50,
  musicTrack: 'System standby - no media playing',
  logs: ['[SYSTEM] Ignition standby. Select a drive preset or customize parameters.'],
  lastTimeReduction: 0,
  climateTemp: 22.0,
  climateFanSpeed: 3
};



let simInterval: NodeJS.Timeout | null = null;
let cycleCounter = 0;

export const useDriverStore = create<DriverState>((set, get) => ({
  // Initial states
  isAuthenticated: false,
  userRole: 'Guest',
  token: null,
  drivers: [],
  activeDriver: null,
  simulation: DEFAULT_SIMULATION,
  alerts: [],
  voiceDialogue: [
    { role: 'assistant', text: 'Tata Technologies Edge cockpit online. Select a drive mode to begin telemetry mapping.' }
  ],
  isVoiceSpeaking: false,
  learningEngine: {
    isTraining: false,
    epochs: 0,
    history: [],
    currentAccuracy: 95.0,
    currentLoss: 0.045
  },

  // Auth Setters
  login: (token, user) => {
    set({
      isAuthenticated: true,
      userRole: user.role,
      token
    });
    get().setActiveDriver(user.driverId);
  },
  logout: () => {
    get().stopSimulation();
    set({
      isAuthenticated: false,
      userRole: 'Guest',
      token: null,
      activeDriver: null,
      alerts: []
    });
  },

  setDrivers: (drivers) => set({ drivers }),
  setActiveDriver: (driverId) => {
    const drivers = get().drivers;
    const driver = drivers.find(d => d.id === driverId) || null;
    if (driver) {
      set({ activeDriver: driver });
    }
  },

  // Simulation Actions
  startDemo: (demoType) => {
    get().stopSimulation();
    cycleCounter = 0;

    let params: Partial<SimulationState> = {};
    if (demoType === 'calm-morning') {
      params = {
        activeDemo: 'calm-morning',
        timing: 'Morning',
        style: 'Calm',
        urgency: 'Not urgent',
        fatigue: 'Low'
      };
    } else if (demoType === 'aggressive-evening') {
      params = {
        activeDemo: 'aggressive-evening',
        timing: 'Evening',
        style: 'Aggressive',
        urgency: 'Urgent',
        fatigue: 'High'
      };
    } else if (demoType === 'fun-night') {
      params = {
        activeDemo: 'fun-night',
        timing: 'Night',
        style: 'Fun',
        urgency: 'Moderate',
        fatigue: 'Medium'
      };
    }

    set((state) => ({
      simulation: {
        ...state.simulation,
        ...params,
        speed: 0,
        isBraking: false,
        accelerationState: 'accelerating',
        logs: [`[SYSTEM] Starting ${demoType.replace('-', ' ').toUpperCase()}...`],
        lastTimeReduction: Date.now()
      }
    }));

    get().applyAdaptations();

    // Launch ticker
    simInterval = setInterval(() => {
      get().tickSimulation();
    }, 400);
  },

  startManualDemo: () => {
    get().stopSimulation();
    cycleCounter = 0;

    set((state) => ({
      simulation: {
        ...state.simulation,
        activeDemo: 'manual',
        speed: 0,
        isBraking: false,
        accelerationState: 'accelerating',
        logs: ['[SYSTEM] Starting Custom Manual Drive simulation...'],
        lastTimeReduction: Date.now()
      }
    }));


    get().applyAdaptations();

    simInterval = setInterval(() => {
      get().tickSimulation();
    }, 400);
  },

  updateSimulationParam: (params) => {
    set((state) => ({
      simulation: {
        ...state.simulation,
        ...params,
        speed: 0,
        accelerationState: 'accelerating',
        lastTimeReduction: Date.now()
      }
    }));

    get().addSimLog(`[PARAM_CHANGE] ${Object.entries(params).map(([k, v]) => `${k.toUpperCase()}=${v}`).join(', ')}`);
    get().applyAdaptations();
  },

  stopSimulation: () => {
    if (simInterval) {
      clearInterval(simInterval);
      simInterval = null;
    }
    set((state) => ({
      simulation: {
        ...state.simulation,
        activeDemo: 'none',
        speed: 0,
        isBraking: false,
        accelerationState: 'idle'
      }
    }));
    get().clearAlerts();
  },

  addSimLog: (log) => {
    const time = new Date().toLocaleTimeString();
    set((state) => ({
      simulation: {
        ...state.simulation,
        logs: [`[${time}] ${log}`, ...state.simulation.logs].slice(0, 30)
      }
    }));
  },

  // Core adaptation rules based on user inputs
  applyAdaptations: () => {
    const { timing, urgency, fatigue, style } = get().simulation;
    const updates: Partial<SimulationState> = {};

    // 1. Timing -> Recommended Routes (exactly 2 options)
    let routes: SimulationState['recommendedRoutes'] = [];
    if (timing === 'Morning') {
      routes = [
        { name: "Hinjewadi Office Bypass", info: urgency === 'Urgent' ? "Fastest (Rough roads)" : urgency === 'Moderate' ? "Recommended route" : "Heavy traffic", timeMinutes: urgency === 'Urgent' ? 14 : urgency === 'Moderate' ? 20 : 32, selected: urgency === 'Urgent' || urgency === 'Moderate' },
        { name: "Kid's School & Office Route", info: "Scenic path (Good roads)", timeMinutes: 35, selected: urgency === 'Not urgent' }
      ];
    } else if (timing === 'Evening') {
      routes = [
        { name: "Home via Expressway", info: urgency === 'Urgent' ? "Fastest (Toll road)" : urgency === 'Moderate' ? "Standard route" : "Heavy traffic", timeMinutes: urgency === 'Urgent' ? 16 : urgency === 'Moderate' ? 24 : 30, selected: urgency === 'Urgent' || urgency === 'Moderate' },
        { name: "Restaurant Route A", info: "Scenic river path (Good roads)", timeMinutes: 30, selected: urgency === 'Not urgent' }
      ];
    } else if (timing === 'Night') {
      routes = [
        { name: "Downtown Club District", info: urgency === 'Urgent' ? "Fastest path" : urgency === 'Moderate' ? "Standard route" : "Leisure path", timeMinutes: urgency === 'Urgent' ? 8 : urgency === 'Moderate' ? 12 : 20, selected: urgency === 'Urgent' || urgency === 'Moderate' },
        { name: "Movie Theatre Sector B", info: "Scenic city road (Good roads)", timeMinutes: 22, selected: urgency === 'Not urgent' }
      ];
    } else if (timing === 'Afternoon') {
      routes = [
        { name: "Kid's School Gate 2", info: urgency === 'Urgent' ? "Fast lane route" : urgency === 'Moderate' ? "Recommended path" : "Normal street", timeMinutes: urgency === 'Urgent' ? 9 : urgency === 'Moderate' ? 12 : 16, selected: urgency === 'Urgent' || urgency === 'Moderate' },
        { name: "Grocery Mega Mart", info: "Standard suburban road (Good roads)", timeMinutes: 20, selected: urgency === 'Not urgent' }
      ];
    }
    updates.recommendedRoutes = routes;


    // 2. Fatigue Level -> Ambient Color, Brightness & Music
    if (fatigue === 'Low') {
      updates.musicTrack = 'Chill Acoustic Chillout - Calm Morning Mix';
      updates.ambientColor = '#0066cc'; // SOBER Blue
      updates.ambientBrightness = 40; // Normal ambient
      get().clearAlerts();
    } else if (fatigue === 'Medium') {
      updates.musicTrack = 'Soft Instrumental Jazz - Relaxed Beats';
      updates.ambientColor = '#00b3cc'; // SOBER Cyan
      updates.ambientBrightness = 85; // Bright ambient
      get().clearAlerts();
    } else if (fatigue === 'High') {
      updates.musicTrack = 'UPBEAT ALERT BEATS - Safety Focus Mix';
      updates.ambientColor = '#7700cc'; // SOBER Purple / Deep Amber alternative
      updates.ambientBrightness = 20; // Low ambient
      
      // Auto trigger warning alert
      get().addAlert({
        type: 'FATIGUE',
        message: '⚠️ High Fatigue Level! Active focus dim ambient engaged. Upbeat audio active.',
        critical: true
      });
      get().addVoiceMessage({
        role: 'assistant',
        text: 'Warning: High drowsiness indices detected. I have set cabin lighting to alert dim and started an active playlist to assist focus.'
      });
    }

    // 3. Timing & Style -> Climate (AC Temp & Fan Speed)
    let temp = 22.0;
    let fanSpeed = 3;
    
    if (timing === 'Morning') {
      if (style === 'Calm') { temp = 22.0; fanSpeed = 2; }
      else if (style === 'Aggressive') { temp = 19.0; fanSpeed = 5; }
      else { temp = 21.0; fanSpeed = 3; }
    } else if (timing === 'Afternoon') {
      if (style === 'Calm') { temp = 21.0; fanSpeed = 3; }
      else if (style === 'Aggressive') { temp = 18.0; fanSpeed = 6; }
      else { temp = 20.0; fanSpeed = 4; }
    } else if (timing === 'Evening') {
      if (style === 'Calm') { temp = 22.5; fanSpeed = 1; }
      else if (style === 'Aggressive') { temp = 20.0; fanSpeed = 4; }
      else { temp = 21.5; fanSpeed = 2; }
    } else { // Night
      if (style === 'Calm') { temp = 23.0; fanSpeed = 1; }
      else if (style === 'Aggressive') { temp = 21.0; fanSpeed = 3; }
      else { temp = 22.0; fanSpeed = 2; }
    }

    if (fatigue === 'High') {
      temp = Math.max(17, temp - 2.5);
      fanSpeed = Math.min(6, fanSpeed + 2);
    }

    updates.climateTemp = temp;
    updates.climateFanSpeed = fanSpeed;

    set((state) => ({

      simulation: {
        ...state.simulation,
        ...updates
      }
    }));

    get().addSimLog(`[ADAPTATION] Route: "${routes.find(r => r.selected)?.name || 'None'}", Music: "${updates.musicTrack}"`);
  },

  // Telemetry loop ticks every 400ms
  tickSimulation: () => {
    const { style, speed, accelerationState, fatigue, lastTimeReduction, activeDemo } = get().simulation;
    let nextSpeed = speed;
    let nextState = accelerationState;
    let isBraking = false;

    // Check 15-second timer for ETA reduction
    const now = Date.now();
    let timeReduced = false;
    let nextLastReduction = lastTimeReduction;
    let nextRoutes = get().simulation.recommendedRoutes;

    if (activeDemo !== 'none' && now - lastTimeReduction >= 15000) {
      timeReduced = true;
      nextLastReduction = now;
      nextRoutes = get().simulation.recommendedRoutes.map(r => ({
        ...r,
        timeMinutes: Math.max(2, r.timeMinutes - 1)
      }));
    }

    // Set speed limits based on driving style approved ranges
    // Calm: 45-60 km/h (target 54)
    // Aggressive: 70-90 km/h (target 84)
    // Fun: 70-90 km/h (target 80)
    const targetSpeed = style === 'Calm' ? 54 : style === 'Aggressive' ? 84 : 80;
    const accelRate = style === 'Calm' ? 3 : 8; // Normal vs fast acceleration

    cycleCounter++;

    // 1. Acceleration Logic
    if (accelerationState === 'accelerating') {
      nextSpeed += accelRate;
      if (nextSpeed >= targetSpeed) {
        nextSpeed = targetSpeed;
        nextState = 'cruise';
        get().addSimLog(`[CRUISE] Target speed of ${targetSpeed} km/h reached. Stabilizing velocity.`);
      }
    } 
    // 2. Cruise & Braking Cycles
    else if (accelerationState === 'cruise') {
      // Simulate micro road speed fluctuation
      nextSpeed += (Math.random() - 0.5) * 2.5;
      nextSpeed = Math.max(nextSpeed, targetSpeed - 3);
      nextSpeed = Math.min(nextSpeed, targetSpeed + 3);

      // Periodically trigger braking events
      // Aggressive: Instant braking event every 12 ticks
      if (style === 'Aggressive' && cycleCounter % 12 === 0) {
        nextState = 'braking';
        get().addSimLog('🚨 [TELEMETRY] Critical event detected! Triggering INSTANT BRAKING.');
        get().addAlert({
          type: 'SAFETY',
          message: '🚨 Safety Alert: Instant Deceleration event registered (> 8.2 m/s²)',
          critical: true
        });
      }
      // Calm/Fun: gentle micro braking adjust every 16 ticks
      else if (cycleCounter % 16 === 0) {
        nextState = 'braking';
        get().addSimLog('[TELEMETRY] Adjusting cruise headway: Normal braking initiated.');
      }
    } 
    // 3. Braking execution
    else if (accelerationState === 'braking') {
      const brakeRate = style === 'Aggressive' ? 24 : 6; // Instant vs normal braking drop
      nextSpeed -= brakeRate;
      isBraking = true;

      const stopSpeed = style === 'Aggressive' ? 18 : targetSpeed - 12;
      if (nextSpeed <= stopSpeed) {
        nextSpeed = Math.max(5, stopSpeed);
        nextState = 'accelerating';
        isBraking = false;
        get().addSimLog(`[TELEMETRY] Brake release. Accelerating back to target range.`);
        // Remove braking safety alerts
        set(state => ({
          alerts: state.alerts.filter(a => !a.message.includes('Deceleration'))
        }));
      }
    }

    set((state) => ({
      simulation: {
        ...state.simulation,
        speed: parseFloat(nextSpeed.toFixed(1)),
        accelerationState: nextState,
        isBraking,
        recommendedRoutes: nextRoutes,
        lastTimeReduction: nextLastReduction
      }
    }));

    if (timeReduced) {
      get().addSimLog(`[NAV] Traffic update: Estimated time to reach reduced by 1 minute.`);
    }
  },


  // Warnings Alerts
  addAlert: (alert) => {
    const id = `alert-${Date.now()}`;
    const timestamp = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', second: '2-digit' });
    set((state) => ({
      alerts: [
        { ...alert, id, timestamp },
        ...state.alerts.filter(a => a.message !== alert.message)
      ]
    }));
  },
  clearAlerts: () => set({ alerts: [] }),
  removeAlert: (id) => set((state) => ({
    alerts: state.alerts.filter(a => a.id !== id)
  })),

  // Voice chatbot interactions
  addVoiceMessage: (msg) => {
    set((state) => ({
      voiceDialogue: [...state.voiceDialogue, msg],
      isVoiceSpeaking: msg.role === 'assistant'
    }));
    if (msg.role === 'assistant') {
      setTimeout(() => {
        set({ isVoiceSpeaking: false });
      }, 4000);
    }
  },
  setVoiceSpeaking: (speaking) => set({ isVoiceSpeaking: speaking }),

  // AI model training simulation
  startTraining: async (epochs) => {
    set((state) => ({
      learningEngine: { ...state.learningEngine, isTraining: true, epochs }
    }));

    try {
      const API_BASE = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:5000';
      const response = await fetch(`${API_BASE}/api/ai/train`, {

        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ epochs })
      });
      const data = await response.json();
      
      if (data.success) {
        for (let i = 0; i < data.history.length; i++) {
          const step = data.history[i];
          await new Promise((res) => setTimeout(res, 200));
          set((state) => ({
            learningEngine: {
              ...state.learningEngine,
              history: [...state.learningEngine.history, step].slice(-20),
              currentAccuracy: step.accuracy * 100,
              currentLoss: step.loss
            }
          }));
        }
      }
    } catch (err) {
      // Local training fallback loop
      for (let i = 1; i <= epochs; i++) {
        await new Promise((res) => setTimeout(res, 150));
        const fakeAcc = 95.0 + (i / epochs) * 3;
        const fakeLoss = 0.045 - (i / epochs) * 0.03;
        set((state) => ({
          learningEngine: {
            ...state.learningEngine,
            currentAccuracy: Math.min(99.9, fakeAcc),
            currentLoss: Math.max(0.005, fakeLoss),
            history: [...state.learningEngine.history, { epoch: i, accuracy: fakeAcc / 100, loss: fakeLoss }]
          }
        }));
      }
    } finally {
      set((state) => ({
        learningEngine: { ...state.learningEngine, isTraining: false }
      }));
      toast.success('🧠 Model weights optimization complete.');
    }
  }
}));
