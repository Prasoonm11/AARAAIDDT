# Tata Technologies Cockpit Simulator - Next.js Frontend

This is the premium web frontend interface for the Tata Technologies Driver Recognition and AI Digital Twin platform. Built with **Next.js 15 (App Router)** and styled as a futuristic black cyber-cockpit inspired by Mercedes MBUX and Tesla dashboards.

---

## 🎨 Design & Animation Aesthetics
- **Grid Layout:** Futuristic dashboard widgets aligned into columns detailing real-time driver state and CAN-Bus telemetry.
- **Glassmorphism:** Frosted slate cards with subtle neon glow filters and border indicators.
- **Micro-Animations:** Fluid layout transitions managed by `framer-motion` during authentication checks, presets loading, and dialogue logs updates.
- **Typography:** Standard modern Outfit / Geist fonts coupled with glowing HUD telemetry labels.

---

## 🛠️ Technology Stack
- **Framework:** Next.js 15 (App Router)
- **State Management:** Zustand (governs centralized cockpit states, speed ticks, and climate values)
- **Animations:** Framer Motion
- **Graphs & Charts:** Recharts (renders neural network accuracy training logs and telemetry grids)
- **API Fetching:** React Query & Axios
- **Icons:** Lucide React

---

## 📂 Project Directory Structure

```
src/
├── app/                  # Application Routes
│   ├── admin/            # Telemetry Logs Registry Screen (Settings)
│   ├── analytics/        # Driver Scorecard & Biometric Analysis
│   ├── dashboard/        # Main Cockpit Simulator Grid
│   ├── digital-twin/    # Neural Network Training and TPU Diagnostics
│   ├── login/            # Biometric Role Selection Portal
│   ├── globals.css       # Core HSL token styling & scanning line animations
│   ├── layout.tsx        # Base Document Wrapper & Providers injection
│   └── page.tsx          # Main Landing Page & Visual User Tutorial
├── components/           # Dashboard Cockpit Widgets
│   ├── Speedometer.tsx   # Visual Telemetry HUD Speed Dial
│   ├── VoiceAssistant.tsx# Mic & Text NLP Chat Logger
│   ├── CabinCustomizer.tsx# Climate controls (AC & Blower) & ambient light palettes
│   ├── EdgeAIVisualizer.tsx# Neural Network layer graphs
│   ├── FatigueSimulator.tsx# Gaze tracker & drowsiness trigger widgets
│   └── Header.tsx        # Global HUD nav bar & user status profile
├── hooks/
│   └── useApi.ts         # React Query queries & mutations bound to Node backend
└── store/
    └── driverStore.ts    # Zustand global store managing speed ticks & AC state
```

---

## ⚙️ Running the Frontend Independently

To run the Next.js frontend developer server independently (bypassing the root-level concurrently runner):

1. Install dependencies inside the `frontend` folder:
   ```bash
   npm install
   ```
2. Run the development server:
   ```bash
   npm run dev
   ```
3. Open [http://localhost:3000](http://localhost:3000) to view the cockpit dashboard.

> [!NOTE]
> If the Express backend server (running on port `5000`) is down, the frontend automatically falls back to local in-memory stores and default mockup arrays to ensure the presentation remains fully interactive.
