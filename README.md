# Automatic Driver Recognition & AI Powered Driver Digital Twin

A fully functional, high-fidelity hackathon prototype demonstrating an AI-powered in-vehicle personalization platform tailored for Tata Technologies.

The platform simulates an intelligent automotive environment that automatically identifies the driver using biometric fusion (face recognition, voice signatures, and BLE proximity) and dynamically adapts the vehicle cockpit (seat position, mirrors, HVAC, and ambient themes) to their personalized Digital Twin.

---

## 🛠️ Technology Stack

- **Frontend:** Next.js 15, TypeScript, Tailwind CSS, Framer Motion, React Query, Zustand, Recharts
- **Backend:** Node.js, Express, JWT Authentication
- **Database:** MongoDB (with an automatic local JSON file database fallback if MongoDB is unreachable)
- **Deployment:** Docker Support (Docker Compose)

---

## 🗺️ System Architecture

```
                                    +-----------------------------------------+
                                    |         Next.js 15 Dashboard            |
                                    |     (Theme: Electric Blue / Purple)     |
                                    +-----------------------------------------+
                                                         |
                                        HTTP / REST / JWT Auth / WebSockets
                                                         |
                                                         v
                                    +-----------------------------------------+
                                    |          Express Node Gateway           |
                                    |          (Local Port: 5000)             |
                                    +-----------------------------------------+
                                                         |
                                         +---------------+---------------+
                                         | Check MongoDB                 |
                                         v                               v
                         +-------------------------------+  +-------------------------------+
                         |      MongoDB Database         |  |   JSON Database Fallback      |
                         |      (Connection OK)          |  |   (Offline / No Server)       |
                         +-------------------------------+  +-------------------------------+
```

---

## 🚀 Quick Start (Local Run)

The repository comes pre-packaged with a root-level script engine that installs, seeds, and launches both frontend and backend automatically.

### Prerequisites

- Node.js (v18+)
- npm (v9+)

### Installation & Run

1. Clone or copy the project files to your workspace directory.
2. In the root directory, install all dependencies:
   ```bash
   npm run install:all
   ```
3. Run the development environment (launches Express on `5000` and Next.js on `3000` concurrently):
   ```bash
   npm run dev
   ```
4. Access the dashboard console in your browser:
   [http://localhost:3000](http://localhost:3000)

---

## 🐋 Running with Docker

Alternatively, launch the entire stack (including a dedicated MongoDB container) using Docker:

```bash
docker-compose up --build
```

---

## 🔑 Demo Access Credentials

The prototype features a **One-Click Demo Login** screen with preconfigured profile tokens:

| Role | Profile | Biometric Signature | Primary Theme |
| :--- | :--- | :--- | :--- |
| **Driver** | Raj Kumar | `face_raj_123` | Electric Blue |
| **Engineer** | Aditi Sharma | `face_aditi_456` | Cyan & Purple |
| **Fleet Manager** | John Doe | `face_john_789` | Amber Glow |
| **Admin** | Alex Mercer | `face_alex_007` | Crimson Pink |
| **Guest** | Chauffeur AI | `chauffeur_face` | Deep Purple |

---

## 🌐 API Reference

### 🔐 Authentication
- `POST /api/auth/login` - Authenticates user and returns JWT + user profile mapping.

### 🚗 Drivers & Settings
- `GET /api/drivers` - Lists all 6 profiles and their biometric configurations.
- `GET /api/drivers/:id` - Fetch details for a specific driver.
- `PUT /api/drivers/:id` - Update vehicle personalization settings (seat, mirror coordinates, HVAC).

### 🛠️ Maintenance & Telemetry
- `GET /api/maintenance` - Retrieves real-time wear and remaining useful life (RUL) predictions.
- `POST /api/maintenance/update` - Push simulated wear levels to diagnostics.

### 🧠 Edge AI Simulator
- `POST /api/ai/voice` - Dialog NLP parser (e.g., "I feel sleepy" triggers fatigue response and HVAC cold air).
- `POST /api/ai/train` - Simulates TPU neural network optimization loops.
- `GET /api/ai/xai` - Retrieves Explainable AI model reason records.
- `GET /api/ai/logs` - Retrieves system log traces.
