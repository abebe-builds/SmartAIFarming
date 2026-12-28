# 🌱 SMART AI FARMING

An AI-powered agriculture platform that helps farmers make data-driven decisions through machine learning and deep learning models.

---

## 🚀 Features

- Crop Recommendation
- Disease Detection
- Fertilizer Recommendation
- Irrigation Recommendation
- Yield Prediction
- Authentication System

---

## 🛠️ Tech Stack

### Frontend
- React 19
- TypeScript
- Vite 8
- Tailwind CSS v4
- TanStack Start / TanStack Router / TanStack Query
- shadcn/ui
- Motion (`motion`)

### Backend
- Node.js (20+, built-in `crypto`)
- Express.js 5
- MySQL (`mysql2`)
- JWT (`jsonwebtoken`, HS256) & `bcryptjs`
- Nodemailer 11 *(optional — safely disabled by default)*

### AI / ML
- Python (3.15 for tabular services; 3.12 venv for `disease-model`)
- Flask & Flask-CORS
- TensorFlow / Keras *(disease detection)*
- Scikit-Learn, NumPy, Pandas, Joblib

---

## 🏗️ System Architecture

<!-- ADD YOUR ARCHITECTURE IMAGE HERE -->

<p align="center">
 <img width="1536" height="1024" alt="ChatGPT Image Jun 14, 2026, 05_55_22 PM" src="https://github.com/user-attachments/assets/733336c1-ab3b-44a7-87ef-58459d54df1b" />

</p>
---

## 📂 Project Structure

```text
SmartAIFarming
│
├── frontend/                   # Active React + TypeScript + TanStack Start UI
├── frontend-old/               # Legacy Vite frontend (archived)
├── backend/                    # Node.js + Express 5 API & AI proxy
│   └── database/schema.sql     # MySQL schema (smart_ai_farming)
├── crop-model/                 # Flask service (:8000)
├── disease-model/              # Flask + TensorFlow service (:8001) + requirements.txt
├── fertilizer-model/           # Flask service (:8002)
├── irrigation-model/           # Flask service (:8003)
├── yield_model/                # Flask service (:8004)
├── datasets/                   # Datasets (PlantVillage images are gitignored)
├── requirements.txt            # Python deps for the 4 tabular AI services
└── DEPLOYMENT.md               # Local, LAN/hotspot, and production guide
```

> **Note:** Trained model files (`*.pkl`, `*.h5`), `.env` files, `node_modules/`, Python `venv/`, and `datasets/PlantVillage/` are gitignored and not included in the repository.

---

## 🔑 Authentication Features

- User Registration & Login (`bcryptjs` + HS256 JWT)
- Protected Routes & Profile Management
- Cross-tab Session Sync (`AuthProvider`)
- Forgot Password & Reset Password *(SHA-256 hashed 10-minute tokens)*
  - **Email disabled by default:** If `EMAIL_USER` / `EMAIL_PASS` in `backend/.env` are blank or left as placeholders, `/api/auth/forgot-password` cleanly returns HTTP `503` (`"Password reset email is currently disabled"`) without attempting SMTP or writing reset tokens.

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
cp .env.example .env   # On Windows PowerShell: Copy-Item .env.example .env
npm install
npm run dev
```

Update `backend/.env` with your MySQL credentials (`DB_*`) and a strong random `JWT_SECRET`. You can leave `EMAIL_USER` and `EMAIL_PASS` as their placeholder defaults until you are ready to enable Gmail password-reset emails.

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

`disease-model` requires TensorFlow (not available on Python 3.15), so use an isolated **Python 3.12** virtual environment with `disease-model/requirements.txt`:

```bash
cd disease-model
py -3.12 -m venv venv
venv\Scripts\activate      # On macOS/Linux: source venv/bin/activate
pip install -r requirements.txt
```

Once trained `.pkl` / `.h5` model files are generated in each model folder, start each Flask service in its own terminal (all stay private behind the backend proxy on `127.0.0.1`):

```bash
cd crop-model       && python app.py   # port 8000
cd disease-model    && python app.py   # port 8001 (use disease-model/venv)
cd fertilizer-model && python app.py   # port 8002
cd irrigation-model && python app.py   # port 8003
cd yield_model      && python app.py   # port 8004
```

Check backend, MySQL, and AI service status at `http://localhost:5000/api/health`. For **same Wi-Fi / mobile hotspot** and **production HTTPS** instructions, see [DEPLOYMENT.md](DEPLOYMENT.md).

---

## 📸 Screenshots

### Landing Page
<img width="909" height="472" alt="Landing Page" src="https://github.com/user-attachments/assets/e888f9ae-12d9-4e1d-a535-ff645c9f628e" />

### Login Page
<img width="947" height="476" alt="Login Page" src="https://github.com/user-attachments/assets/5401a668-6f4e-4f06-a8ff-837954d2a6b0" />

### Dashboard
<img width="925" height="462" alt="Dashboard" src="https://github.com/user-attachments/assets/a2da9588-5b88-4ab7-ab5d-dddfbec04cbb" />

### Crop Recommendation
<img width="935" height="470" alt="Crop Recommendation" src="https://github.com/user-attachments/assets/5f649dd7-c9c2-460b-aa36-3a591b36d401" />

### Disease Detection
<img width="943" height="466" alt="Disease Detection" src="https://github.com/user-attachments/assets/20a82e18-ddad-4751-8c69-9aea1be3678a" />

### Fertilizer Recommendation
<img width="956" height="467" alt="Fertilizer Recommendation" src="https://github.com/user-attachments/assets/22d5517c-eb25-4a82-9893-2227ac837ffd" />

### Irrigation Recommendation
<img width="941" height="475" alt="Irrigation Recommendation" src="https://github.com/user-attachments/assets/c992050f-40f7-4606-9046-0726a813af4e" />

### Yield Prediction
<img width="952" height="462" alt="Yield Prediction" src="https://github.com/user-attachments/assets/a31c448c-010c-4473-a317-cf2926b49e28" />

### Profile Page
<img width="938" height="478" alt="Profile Page" src="https://github.com/user-attachments/assets/f3b25a9c-6228-4d91-8acc-7eb8c3c3326f" />

---
## ⚠️ Challenges Faced

During the development of Smart AI Farming, several technical challenges were encountered:

### Authentication & Security
- Migrated from MongoDB/Mongoose to MySQL (`mysql2` connection pool with parameterized queries).
- Implemented HS256 JWT authentication, SHA-256 hashed 10-minute password-reset tokens, and safe `503` handling when email credentials are disabled or left as placeholders.
- Protected frontend and backend routes and added cross-tab session synchronization.

### AI Model Integration
- Integrated multiple Flask-based machine learning services behind a unified Express proxy (`/api/ai/*`) and health endpoint (`/api/health`).
- Split Python environments between tabular models (`requirements.txt`, Python 3.15) and TensorFlow disease detection (`disease-model/requirements.txt`, Python 3.12).

### Disease Detection
- Trained and deployed a CNN-based disease detection model using plant leaf images.
- Handled image upload and prediction workflows.

### Data Processing
- Cleaned and preprocessed agricultural datasets for accurate predictions.
- Managed feature encoding and model compatibility.

### Deployment Challenges
- Configuring separate AI services and backend APIs.
- Handling environment variables and dependency management across modules.

### Frontend Development
- Building a responsive and modern user interface.
- Managing state, routing, and API integration across multiple modules.


## 👨‍💻 Credits & Repository

- **Repository:** https://github.com/abebe-builds/SmartAIFarming
- **Original Base Project:** Shaik Fahad Jahangir ([LinkedIn](https://www.linkedin.com/in/shaik-fahad-jahangir-3746b92b6/) · [GitHub](https://github.com/Fahad7177-jeh))
