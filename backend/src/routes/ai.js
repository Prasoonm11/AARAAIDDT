import express from 'express';
import { db } from '../db.js';

const router = express.Router();

// 1. Voice Assistant ChatGPT-style command endpoint
router.post('/voice', async (req, res) => {
  try {
    const { command, driverId } = req.body;
    const cleanCommand = (command || '').trim().toLowerCase();
    
    let responseText = "I'm sorry, I didn't quite catch that. Could you repeat?";
    let actions = {};

    if (/\b(?:sleepy|tired|fatigue)\b/i.test(cleanCommand)) {
      responseText = "⚠️ Fatigue warning detected! I am increasing cabin air ventilation, setting ambient lighting to high-alert crimson, and starting an upbeat playlist. I recommend taking a break at the nearest Cafe Coffee Day (1.5 km away). Shall I route you there?";
      actions = {
        fatigueAlert: true,
        climate: { temp: 19.0, fanSpeed: 5, mode: 'Fresh Air Flow' },
        theme: 'crimson-pink',
        ambientColor: '#FF0055',
        music: 'UPBEAT ALERT BEATS - Safety Focus Mix',
        recommendCoffee: true,
        navigation: 'Cafe Coffee Day (1.5 km)'
      };
    } 
    // Dynamic Climate (AC and Fan Speed) Parsing
    else if (/\b(?:ac|temp|temperature|climate|fan|blower|cool|heat)\b/i.test(cleanCommand)) {
      let tempMatch = cleanCommand.match(/(?:temp|temperature)\s*(?:to|at)?\s*(\d+)/i) || cleanCommand.match(/(?:set to|at)\s*(\d+)/i);
      let fanMatch = cleanCommand.match(/(?:fan\s*speed|fan|blower|blower\s*speed|speed|level)\s*(?:to|at)?\s*(\d+)/i);
      
      let climate = {};
      let responseParts = [];

      if (tempMatch) {
        let targetTemp = parseFloat(tempMatch[1]);
        if (targetTemp < 16) targetTemp = 16;
        if (targetTemp > 30) targetTemp = 30;
        climate.temp = targetTemp;
        responseParts.push(`temperature to ${targetTemp.toFixed(1)}°C`);
      }

      if (fanMatch) {
        let targetFan = parseInt(fanMatch[1]);
        if (targetFan < 1) targetFan = 1;
        if (targetFan > 6) targetFan = 6;
        climate.fanSpeed = targetFan;
        responseParts.push(`Blower Level ${targetFan}`);
      }

      if (Object.keys(climate).length > 0) {
        actions = { climate };
        responseText = `❄️ Cabin cooling adjusted. Setting ${responseParts.join(' and ')}.`;
      } else {
        // Fallback if ac was typed but no specific values parsed
        responseText = "❄️ Cabin climate mode active. What temperature or fan speed level shall I set?";
        actions = { climateQuery: true };
      }

    }
    // Dynamic Ambient Light Parsing
    else if (/\b(?:light|ambient|ambiance|colour|color)\b/i.test(cleanCommand)) {
      let colorName = 'Sober Cyan';
      let colorHex = '#00b3cc';

      if (/\bblue\b/i.test(cleanCommand)) { colorName = 'Sober Blue'; colorHex = '#0066cc'; }
      else if (/\b(?:purple|violet)\b/i.test(cleanCommand)) { colorName = 'Sober Purple'; colorHex = '#7700cc'; }
      else if (/\b(?:red|crimson|rose)\b/i.test(cleanCommand)) { colorName = 'Sober Crimson'; colorHex = '#cc0044'; }
      else if (/\b(?:green|emerald)\b/i.test(cleanCommand)) { colorName = 'Sober Emerald'; colorHex = '#009944'; }
      else if (/\b(?:cyan|light blue)\b/i.test(cleanCommand)) { colorName = 'Sober Cyan'; colorHex = '#00b3cc'; }

      responseText = `🎨 Ambient lighting adjusted to ${colorName}. Cabin environment updated.`;
      actions = {
        ambientColor: colorHex
      };
    }
    // Dynamic Navigation Routing (School, Movie Hall, Home, Restaurant, Office)
    else if (/\b(?:navigate|direction|route|way|school|movie|theater|theatre|hall|office|work|home|restaurant|club)\b/i.test(cleanCommand)) {
      let destination = 'office';
      let destLabel = 'Hinjewadi Office Bypass';

      if (/\bschool\b/i.test(cleanCommand)) {
        destination = 'school';
        destLabel = "Kid's School Route";
      } else if (/\b(?:movie|theater|theatre|hall)\b/i.test(cleanCommand)) {
        destination = 'movie';
        destLabel = 'Movie Theatre Sector B';
      } else if (/\bhome\b/i.test(cleanCommand)) {
        destination = 'home';
        destLabel = 'Home via Expressway';
      } else if (/\b(?:restaurant|diner|food)\b/i.test(cleanCommand)) {
        destination = 'restaurant';
        destLabel = 'Restaurant Route A';
      } else if (/\b(?:club|night)\b/i.test(cleanCommand)) {
        destination = 'club';
        destLabel = 'Downtown Club District';
      } else if (/\b(?:office|work|tata)\b/i.test(cleanCommand)) {
        destination = 'office';
        destLabel = 'Hinjewadi Office Bypass';
      }

      responseText = `🌐 Routing navigation guidance to ${destLabel}. Guidance active on HUD recommended routes list.`;
      actions = {
        navigation: destination
      };
    }
    // Dynamic Music Tracks Playlist Selection
    else if (/\b(?:music|song|playlist|play)\b/i.test(cleanCommand)) {
      let track = 'Chill Acoustic Chillout - Calm Morning Mix';
      if (/\b(?:jazz|instrumental)\b/i.test(cleanCommand)) {
        track = 'Soft Instrumental Jazz - Relaxed Beats';
      } else if (/\b(?:upbeat|energetic|alert|focus)\b/i.test(cleanCommand)) {
        track = 'UPBEAT ALERT BEATS - Safety Focus Mix';
      } else if (/\b(?:acoustic|chill)\b/i.test(cleanCommand)) {
        track = 'Chill Acoustic Chillout - Calm Morning Mix';
      }

      responseText = `🎵 Launching personalized track: "${track}". Comfort acoustics synced.`;
      actions = {
        music: track
      };
    }
    // Battery Status Command
    else if (/\b(?:battery|range|charge)\b/i.test(cleanCommand)) {
      responseText = "🔋 Current High Voltage battery status is 88%. Estimated range is 385 km. Thermal management is optimal.";
      actions = {
        queryBattery: true,
        batterySoc: 88,
        rangeKm: 385
      };
    } 
    // EV Charger Search Command
    else if (/\b(?:charging|station|charger)\b/i.test(cleanCommand)) {
      responseText = "⚡ Searching for DC Fast Chargers. Found Tata Power EZ Charge Station (1.2 km). Setting navigation waypoint.";
      actions = {
        findCharging: true,
        navigation: 'Tata Power EZ Charge Station (1.2 km)'
      };
    } 
    // Maintenance Service Command
    else if (/\b(?:service|maintenance)\b/i.test(cleanCommand)) {
      responseText = "🛠️ Servicing recommended in 8,400 km. I have scheduled an inspection at Tata Motors Service Center tomorrow at 10:00 AM.";
      actions = {
        scheduleService: true,
        serviceScheduled: true
      };
    } 
    // Status Query Command
    else if (/\b(?:status|update)\b/i.test(cleanCommand)) {
      responseText = "📊 Telemetry status is nominal. Cabin climate is stabilized, and advanced adaptive driver assistance sensors are online.";
      actions = { queryStatus: true };
    } 
    // Greetings Command
    else if (/\b(?:hello|hi|hey)\b/i.test(cleanCommand)) {
      responseText = "👋 Hello! I am your Tata Technologies AI Cockpit Assistant. How can I help you adapt the cabin comfort today?";
      actions = { greeting: true };
    } 
    // Help Command
    else if (/\bhelp\b/i.test(cleanCommand)) {
      responseText = "ℹ️ I can adjust cabin cooling (AC), check battery status, navigate to work, find EV chargers, or monitor fatigue. Just tell me what you need.";
      actions = { help: true };
    }




    // Log the voice command
    await db.logs.insert({
      type: 'VOICE_ASSISTANT_COMMAND',
      driverId: driverId || 'raj',
      message: `Voice Command: "${command}" -> Response: "${responseText.substring(0, 40)}..."`,
      confidence: 96,
      sensors: ['Microphone_Array', 'Natural_Language_Processor']
    });

    res.json({ response: responseText, actions });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 2. AI Model Training Simulation Endpoint
router.post('/train', async (req, res) => {
  try {
    const epochs = parseInt(req.body.epochs || 10);
    const history = [];
    
    let accuracy = 0.82;
    let loss = 0.45;

    for (let i = 1; i <= epochs; i++) {
      accuracy += (1.0 - accuracy) * 0.15 + (Math.random() - 0.5) * 0.02;
      loss -= loss * 0.15 + (Math.random() - 0.5) * 0.02;
      history.push({
        epoch: i,
        accuracy: parseFloat(accuracy.toFixed(4)),
        loss: parseFloat(Math.max(0.01, loss).toFixed(4))
      });
    }

    // Log the training
    await db.logs.insert({
      type: 'MODEL_RE-TRAINING',
      message: `Edge AI Digital Twin model re-trained successfully. Epochs: ${epochs}, Final Accuracy: ${(accuracy * 100).toFixed(1)}%`,
      confidence: 100,
      sensors: ['Onboard_TPU_Engine']
    });

    res.json({
      success: true,
      history,
      finalAccuracy: parseFloat(accuracy.toFixed(4)),
      finalLoss: parseFloat(loss.toFixed(4))
    });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 3. Explainable AI logs
router.get('/xai', async (req, res) => {
  try {
    const xaiRecords = [
      {
        id: 'xai-1',
        title: 'Driver Authentication',
        decision: 'Recognized driver: Raj Kumar (Confidence: 98%)',
        reason: 'Face signature matched local hash face_raj_123. Voice pattern matched voice_raj_99. Connected BLE phone key detected with RSSI strength matching driver-seat proximity.',
        timestamp: new Date().toISOString(),
        sensors: ['Cabin_Camera', 'Mic_Array', 'BLE_Beacon']
      },
      {
        id: 'xai-2',
        title: 'Smart Route Recommendation',
        decision: 'Diverted to Route B (Hinjewadi Bypass)',
        reason: 'Heavy congestion detected on Main Road (Route A) via traffic telemetry. Route B saves 8 minutes of travel time and reduces regenerative braking battery wear by 1.2 kWh.',
        timestamp: new Date(Date.now() - 3600000).toISOString(),
        sensors: ['GPS_Sensor', 'Traffic_Cloud_API', 'Drive_Energy_Calculator']
      },
      {
        id: 'xai-3',
        title: 'Predictive Brake Pad Life',
        decision: 'Brake Pad wear remaining useful life: 12,500 km',
        reason: 'Acoustic vibration sensors detected high-frequency resonance at 3.8Hz during deceleration. Integration of braking temperature profiles and caliper pressure cycles indicates 4.2mm remaining lining thickness.',
        timestamp: new Date(Date.now() - 7200000).toISOString(),
        sensors: ['Brake_Caliper_Acoustics', 'Thermal_Sensors', 'ABS_Controller']
      },
      {
        id: 'xai-4',
        title: 'Fatigue Mitigation Alert',
        decision: 'Cabin air flow set to high/cool, warning buzzer activated',
        reason: 'Infrared gaze-tracking camera logged eye closure duration exceeding 820ms over a 2-second moving window. Concurrently, facial mesh detection logged two consecutive deep yawns within 30 seconds.',
        timestamp: new Date(Date.now() - 10800000).toISOString(),
        sensors: ['Infrared_Cabin_Camera', 'Driver_Microphone']
      }
    ];

    res.json(xaiRecords);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// 4. Retrieve generic system logs
router.get('/logs', async (req, res) => {
  try {
    const logs = await db.logs.find();
    res.json(logs);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// POST to insert custom system log (e.g. SOS, context trigger)
router.post('/logs', async (req, res) => {
  try {
    const newLog = await db.logs.insert(req.body);
    res.json({ success: true, log: newLog });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

export default router;
