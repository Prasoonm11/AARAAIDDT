# Autonomous Driver Recognition & AI Powered Driver Digital Twin

A fully functional, high-fidelity hackathon prototype demonstrating an AI-powered in-vehicle personalization platform tailored for Tata Technologies.

The platform simulates an intelligent automotive environment that automatically identifies the driver using biometric fusion (face recognition, voice signatures, and BLE proximity) and dynamically adapts the vehicle cockpit (seat position, mirrors, HVAC, and ambient themes) to their personalized Digital Twin.

---

## 🛠️ Technology Stack

- **Frontend:** Next.js 15 (App Router), TypeScript, Tailwind CSS, Framer Motion, React Query, Zustand, Recharts, Lucide Icons
- **Backend:** Node.js, Express, mongoose, JWT Authentication
- **Database:** MongoDB Atlas (Cloud) / MongoDB Local, with a fully automatic local JSON file database fallback (`backend/local_db.json`) if MongoDB is unreachable.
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

## 💾 MongoDB Configuration & Seeding

The application connects to MongoDB using Mongoose. To configure your own MongoDB connection:

1. Create a `backend/.env` file with the following variable:
   ```env
   PORT=5000
   MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/<dbname>?retryWrites=true&w=majority
   ```
   > [!IMPORTANT]
   > If your password contains special characters (like `@`, `:`, `/`), you **MUST** percent-encode them to prevent connection failures. For example, `@` becomes `%40`.
   >
   

2. Seed your MongoDB database with default driver profiles and training histories:
   ```bash
   npm run seed --prefix backend
   ```

---

## 🐋 Running with Docker

Alternatively, launch the entire stack (including a dedicated MongoDB container) using Docker:

```bash
docker-compose up --build
```

---

## 🔑 Demo Access Credentials

The prototype features a **One-Click Demo Login** screen with preconfigured profile tokens:

| Role | Profile Name | Biometric ID | Primary Cockpit Theme |
| :--- | :--- | :--- | :--- |
| **Driver** | Raj Kumar | `face_raj_123` | Electric Blue |
| **Owner (Male)** | Prasoon Mathur | `face_alex_007` | Crimson Pink |
| **Owner (Female)** | Aditi Sharma | `face_aditi_456` | Cyan & Purple |

---

## 🧠 Interactive Voice Controls (NLP)

The cockpit includes a natural language processing assistant. We utilize a **regex word boundary parser (`\b`)** to prevent command collisions (e.g. avoiding `"theatre"` triggering `"heat"` climate controls).

### Sample Commands:
- **Climate:** *"set AC temperature to 27"*, *"set blower level to 5"*, *"make it cool"*
- **Lighting:** *"change ambient color to purple"*, *"set light to green"*
- **Music:** *"play jazz music"*, *"play upbeat alert track"*
- **Navigation:** *"navigate to school"*, *"get directions to movie theatre sector b"*
- **Status:** *"check battery status"*, *"vehicle status update"*

---

## 🌐 API Reference

### 🔐 Authentication
- `POST /api/auth/login` - Authenticates user and returns JWT + user profile mapping.

### 🚗 Drivers & Settings
- `GET /api/drivers` - Lists all 3 profiles and their biometric configurations.
- `GET /api/drivers/:id` - Fetch details for a specific driver.
- `PUT /api/drivers/:id` - Update vehicle personalization settings (seat, mirror coordinates, HVAC).

### 🧠 Edge AI Simulator & Logs
- `POST /api/ai/voice` - Dialog NLP parser.
- `POST /api/ai/train` - Simulates TPU neural network optimization loops.
- `GET /api/ai/xai` - Retrieves Explainable AI model reason records.
- `GET /api/ai/logs` - Retrieves system log traces.
