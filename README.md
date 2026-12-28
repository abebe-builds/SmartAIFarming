# 🌱 Smart AI Farming

An AI-powered precision agriculture platform that helps farmers make data-driven decisions through machine learning and deep learning models — featuring a redesigned dual-theme React workspace, a hardened Express 5 + MySQL backend with a unified AI proxy, and five Flask ML microservices.

---

## 🚀 Features

- **Crop Recommendation** — Random Forest classifier for soil N-P-K and climate inputs
- **Disease Detection** — CNN leaf-disease diagnosis (`multipart/form-data` image upload)
- **Fertilizer Recommendation** — optimal NPK mix matching soil, crop, and climate data
- **Irrigation Recommendation** — water-need classification (`Low`, `Medium`, `High`)
- **Yield Prediction** — Random Forest regressor forecasting harvest output (`hg/ha`)
- **Authentication & Security** — registration, login, HS256 JWT, protected routes, cross-tab session sync, and SHA-256 hashed 10-minute password-reset tokens *(email disabled safely by default)*
- **Dual-Theme Workspace & Preferences** — **Midnight Sapphire & Harvest Gold** (Dark) and **Porcelain Ivory & Royal Navy** (Light) themes, plus **Compact layout** and saved device preferences
- **Profile, Settings & About Me** — farmer profile view, workspace preferences, and architecture overview pages (`/about` & `/app/about`)

---

## 🛠️ Tech Stack

### Frontend
- **React 19** & **TypeScript**
- **Vite 8** & **TanStack Start / Router / Query**
- **Tailwind CSS v4** & **shadcn/ui**
- **Motion** (`motion`) & **Lucide Icons**

### Backend
- **Node.js 20+** *(built-in `crypto`)*
- **Express 5** *(REST API + `/api/ai/*` reverse proxy)*
- **MySQL** (`mysql2` connection pool with parameterized queries)
- **JWT** (`jsonwebtoken`, HS256) & **`bcryptjs`**
- **Nodemailer 11** *(optional — safely returns `503` when unconfigured)*

### AI / ML
- **Python** (`3.15` for tabular services; isolated `3.12` venv for TensorFlow `disease-model`)
- **Flask** & **Flask-CORS**
- **TensorFlow / Keras** *(plant leaf disease detection)*
- **Scikit-Learn**, **NumPy**, **Pandas**, **Joblib**

---

## 🏗️ System Architecture

```mermaid
flowchart LR
  User["Browser / Phone / Tablet"] --> FE["React 19 + TanStack Start\n(Dev: :8080/:8081)"]
  FE -->|"REST JSON / multipart\n/api/auth/* · /api/ai/* · /api/health"| BE["Node.js + Express 5\nAPI & AI Proxy (:5000)"]
  BE -->|"Parameterized pool (:3306)"| DB[("MySQL\nsmart_ai_farming")]
  BE -->|"Private loopback"| CROP["Crop Flask (:8000)"]
  BE -->|"Private loopback"| DIS["Disease Flask (:8001)\nTensorFlow / Keras"]
  BE -->|"Private loopback"| FERT["Fertilizer Flask (:8002)"]
  BE -->|"Private loopback"| IRR["Irrigation Flask (:8003)"]
  BE -->|"Private loopback"| YLD["Yield Flask (:8004)"]
  BE -.->|"Optional SMTP\n(503 when disabled)"| MAIL["Gmail SMTP"]
```

---

## 📂 Project Structure

```text
SmartAIFarming
│
├── frontend/                   # Active React 19 + TypeScript + TanStack Start UI
├── frontend-old/               # Legacy Vite frontend (archived)
├── backend/                    # Node.js + Express 5 API & AI proxy
│   ├── config/db.js            # MySQL pool configuration
│   ├── controller/             # Auth & password-reset logic
│   ├── database/schema.sql     # MySQL schema (smart_ai_farming)
│   ├── middleware/             # JWT protection (authMiddleWare.js)
│   ├── models/User.js          # Parameterized MySQL queries
│   ├── routes/                 # authRoutes, aiRoutes, dev-only testRoutes
│   └── utils/                  # LAN/CORS network helper & guarded sendEmail
├── crop-model/                 # Flask service (:8000)
├── disease-model/              # Flask + TensorFlow service (:8001) + requirements.txt
├── fertilizer-model/           # Flask service (:8002)
├── irrigation-model/           # Flask service (:8003)
├── yield_model/                # Flask service (:8004)
├── datasets/                   # Tabular CSVs (PlantVillage images are gitignored)
├── docs/screenshots/           # Current UI screenshots used in this README
└── requirements.txt            # Python deps for the 4 tabular AI services
```

> **Note:** Trained model files (`*.pkl`, `*.h5`), `.env` files, `node_modules/`, Python `venv/`, and `datasets/PlantVillage/` are gitignored and not included in the repository.

---

## 🔌 Backend API Overview

| Method | Endpoint | Auth | Description |
| --- | --- | --- | --- |
| `POST` | `/api/auth/register` | Public | Create a new user account |
| `POST` | `/api/auth/login` | Public | Authenticate and receive an HS256 JWT |
| `GET` | `/api/auth/profile` | JWT | Fetch the signed-in user profile |
| `POST` | `/api/auth/forgot-password` | Public | Sends reset link *(returns `503` when email is disabled/placeholder)* |
| `POST` | `/api/auth/reset-password/:token` | Public | Reset password with a 10-minute SHA-256 token |
| `POST` | `/api/ai/crop/predict` | Public | Proxy to `crop-model` (`:8000/predict`) |
| `POST` | `/api/ai/disease/predict` | Public | Multipart proxy to `disease-model` (`:8001/predict`, max 12 MB) |
| `POST` | `/api/ai/fertilizer/predict` | Public | Proxy to `fertilizer-model` (`:8002/predict`) |
| `POST` | `/api/ai/irrigation/predict` | Public | Proxy to `irrigation-model` (`:8003/predict`) |
| `POST` | `/api/ai/yield/predict` | Public | Proxy to `yield_model` (`:8004/predict`) |
| `GET` | `/api/health` | Public | Reports MySQL connectivity and AI service status |

---

## 🔑 Authentication & Email Safety

- Passwords hashed with **`bcryptjs`**; sessions signed with **HS256 JWT** and synchronized across browser tabs via `AuthProvider`.
- Reset tokens are **SHA-256 hashed** with a **10-minute expiry**.
- **Email disabled by default:** If `EMAIL_USER` / `EMAIL_PASS` in `backend/.env` are blank or left as placeholders (`your_gmail_address@gmail.com` / `your_gmail_app_password`), `/api/auth/forgot-password` returns HTTP `503` (`"Password reset email is currently disabled"`) before querying the DB or writing reset tokens.
- `GET /api/test/send-email` is mounted only when `NODE_ENV !== "production"`, requires JWT authentication, and enforces the same `503` guard with no hardcoded email address.

---

## ⚙️ Installation

### 1. Clone Repository

```bash
git clone https://github.com/abebe-builds/SmartAIFarming.git
cd SmartAIFarming
```

### 2. MySQL Database Setup

Start MySQL (e.g. via XAMPP) and import `backend/database/schema.sql` to create the `smart_ai_farming` database and `users` table.

### 3. Backend Setup

```bash
cd backend
cp .env.example .env   # Windows PowerShell: Copy-Item .env.example .env
npm install
npm run dev
```

Update `backend/.env` with your MySQL credentials (`DB_*`) and a strong random `JWT_SECRET`. Leave `EMAIL_USER` and `EMAIL_PASS` as their placeholder defaults until you are ready to configure a Gmail App Password.

### 4. Frontend Setup

```bash
cd frontend
npm install
npm run dev
```

*(Optional)* For production or custom backend URLs, copy `frontend/.env.example` to `frontend/.env` and set `VITE_API_URL`. In local/LAN dev mode, leave it blank — the frontend automatically targets `http://<current-hostname>:5000`.

### 5. AI Models Setup

The 4 tabular services (`crop-model`, `fertilizer-model`, `irrigation-model`, `yield_model`) use `requirements.txt` (verified on **Python 3.15.0**):

```bash
pip install -r requirements.txt
```

`disease-model` requires TensorFlow (not available on Python 3.15), so create an isolated **Python 3.12** virtual environment using `disease-model/requirements.txt`:

```bash
cd disease-model
py -3.12 -m venv venv
venv\Scripts\activate      # macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
```

Once trained `.pkl` / `.h5` model files are generated in each model folder, start each Flask service in its own terminal (each listens privately behind the backend proxy on `127.0.0.1`):

```bash
cd crop-model       && python app.py   # port 8000
cd disease-model    && python app.py   # port 8001 (use disease-model/venv)
cd fertilizer-model && python app.py   # port 8002
cd irrigation-model && python app.py   # port 8003
cd yield_model      && python app.py   # port 8004
```

Verify connectivity at `http://localhost:5000/api/health`.

---

## 📸 Screenshots

*(Captured from the revised frontend using a demo session.)*

### Landing Page
![Landing Page](docs/screenshots/landing.png)

### Login Page
![Login Page](docs/screenshots/login.png)

### Dashboard — Dark Theme (Midnight Sapphire & Harvest Gold)
![Dashboard Dark Theme](docs/screenshots/dashboard.png)

### Dashboard — Light Theme (Porcelain Ivory & Royal Navy)
![Dashboard Light Theme](docs/screenshots/dashboard-light.png)

### Crop Recommendation
![Crop Recommendation](docs/screenshots/crop.png)

### Disease Detection
![Disease Detection](docs/screenshots/disease.png)

### Fertilizer Recommendation
![Fertilizer Recommendation](docs/screenshots/fertilizer.png)

### Irrigation Recommendation
![Irrigation Recommendation](docs/screenshots/irrigation.png)

### Yield Prediction
![Yield Prediction](docs/screenshots/yield.png)

### Profile Page
![Profile Page](docs/screenshots/profile.png)

### About Me Page
![About Me Page](docs/screenshots/about.png)

### Settings Page
![Settings Page](docs/screenshots/settings.png)

---

## ⚠️ Key Engineering Challenges Solved

- **MySQL Migration & Security** — Replaced MongoDB/Mongoose with a parameterized `mysql2` pool, implemented HS256 JWT + `bcryptjs` auth, SHA-256 hashed 10-minute reset tokens, cross-tab session sync, and a safe `503` guard for unconfigured email credentials.
- **Unified AI Proxy** — Routed all 5 Flask ML services (`:8000–:8004`) through Express (`/api/ai/*`) with timeouts, multipart size limiting (12 MB), and a `/api/health` status endpoint so browsers never need direct access to model ports.
- **Split Python Environments** — Separated the 4 tabular scikit-learn services (`requirements.txt`, Python 3.15) from the TensorFlow CNN service (`disease-model/requirements.txt`, Python 3.12 venv).
- **Redesigned Dual-Theme UI** — Rebuilt the frontend in React 19, TanStack Start, Tailwind v4, and shadcn/ui with Midnight Sapphire & Harvest Gold (Dark), Porcelain Ivory & Royal Navy (Light), compact layout mode, and accessible motion.

---

## 👨‍💻 Credits & Repository

- **Repository:** https://github.com/abebe-builds/SmartAIFarming
- **Original Base Project:** Shaik Fahad Jahangir ([LinkedIn](https://www.linkedin.com/in/shaik-fahad-jahangir-3746b92b6/) · [GitHub](https://github.com/Fahad7177-jeh))
