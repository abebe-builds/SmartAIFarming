# Smart AI Farming — Network & Deployment Guide

This guide explains how to run the **AI-Driven Smart Agriculture Platform** on:
1. Your PC (`localhost`)
2. Other devices on the **same Wi-Fi network or mobile hotspot**
3. Different networks / mobile data over the **internet (production)**

> No hosting accounts, domains, or public deployments were created automatically. Everything in the Production section is ready for you to use whenever you choose to deploy.

---

## 1. Network Architecture

All browsers (PC, Android phone, tablet, or remote users) communicate with only **two** public origins: the **Frontend** and the **Node.js Backend**. MySQL and all 5 Python Flask AI services stay **private** behind the backend.

```mermaid
flowchart LR
  User["Browser / Phone / Tablet"] --> FE["React + Vite Frontend\n(Dev: :8080/:8081 | Prod: HTTPS domain)"]
  FE -->|"API_BASE_URL\n/api/auth/* & /api/ai/* & /api/health"| BE["Node.js + Express Backend\n(Dev: :5000 | Prod: api.domain.com)"]
  BE -->|"Private only\n(:3306 / managed SSL)"| DB[("MySQL\nsmart_ai_farming")]
  BE -->|"Private loopback / internal DNS"| CROP["Crop Flask (:8000)"]
  BE -->|"Private"| DIS["Disease Flask (:8001)"]
  BE -->|"Private"| FERT["Fertilizer Flask (:8002)"]
  BE -->|"Private"| IRR["Irrigation Flask (:8003)"]
  BE -->|"Private"| YLD["Yield Flask (:8004)"]
  BE -->|"SMTP (465/TLS)"| MAIL["Gmail SMTP"]
```

### Why requests go through the backend
- Remote devices do **not** need access to ports `8000–8004` or MySQL port `3306`.
- Only **one** URL (`API_BASE_URL`) needs to change between local development, LAN/hotspot, and production HTTPS.
- Backend proxy routes preserve the exact existing request/response contracts:
  - `POST /api/ai/crop/predict` → `${CROP_MODEL_URL}/predict` (JSON)
  - `POST /api/ai/disease/predict` → `${DISEASE_MODEL_URL}/predict` (`multipart/form-data`, max 12 MB)
  - `POST /api/ai/fertilizer/predict` → `${FERTILIZER_MODEL_URL}/predict` (JSON)
  - `POST /api/ai/irrigation/predict` → `${IRRIGATION_MODEL_URL}/predict` (JSON)
  - `POST /api/ai/yield/predict` → `${YIELD_MODEL_URL}/predict` (JSON)
  - `GET /api/health` → reports MySQL connectivity and online/offline status for all 5 AI services (no secrets exposed)

---

## 2. Local PC / Same Wi-Fi / Mobile Hotspot Mode

### One-time requirements
1. **XAMPP:** Start **Apache** and **MySQL** (green in XAMPP Control Panel). Ensure `backend/database/schema.sql` is imported into `smart_ai_farming`.
2. **`backend/.env`:** Copy from [backend/.env.example](backend/.env.example) and fill in your real values (`DB_*`, `JWT_SECRET`, `EMAIL_USER`, `EMAIL_PASS`).
   - Keep `NODE_ENV=development`.
   - **Dynamic IP tip:** Leave `FRONTEND_URL=` and `CORS_ORIGINS=` **blank** if you frequently switch between Wi-Fi routers and phone hotspots — the backend automatically allows `localhost` and private IPv4 LAN origins (`10.x.x.x`, `172.16–31.x.x`, `192.168.x.x`) and generates reset email links matching whichever address you opened the app on.
   - If you request a reset email **from your PC** (`http://localhost:8081`) and want to open that link **on your phone**, set `FRONTEND_URL=http://<YOUR_LAN_IP>:8081` (e.g. `http://10.118.91.127:8081`) and restart the backend.
3. **`frontend/.env`:** Not needed for local/LAN mode — [frontend/src/lib/api.ts](frontend/src/lib/api.ts) automatically targets `http://<current-hostname>:5000`.
4. **Trained AI model files:** The `.pkl` and `.h5` model files are gitignored and not included in the repository. Run each model's training notebook once to generate them inside its folder (Disease Detection also requires `datasets/PlantVillage/`).

### Windows Firewall (Private Wi-Fi / Hotspot ONLY)
Do **not** open port `3306` (MySQL) or ports `8000–8004` (Python AI services).

Run in **Administrator Command Prompt (`cmd.exe`)**:
```cmd
netsh advfirewall firewall add rule name="Smart AI Farming Frontend (LAN)" dir=in action=allow protocol=TCP localport=8080,8081 profile=private
netsh advfirewall firewall add rule name="Smart AI Farming Backend (LAN)" dir=in action=allow protocol=TCP localport=5000 profile=private
```
Also verify your PC's Wi-Fi profile is set to **Private** (Windows Settings → Network & internet → Wi-Fi → network properties → **Private network**).

### Startup commands (each in its own terminal)

**Terminal 1 — Backend** (inside `backend/`):
```powershell
cd backend
npm run dev
```

**Terminal 2 — Frontend** (inside `frontend/`):
```powershell
cd frontend
npm run dev
```
Note the `Network: http://<YOUR_LAN_IP>:<PORT>/` line printed by Vite (port is `8080` by default, or `8081` if `8080` is busy).

**Terminals 3–7 — Python AI services** (optional until trained `.pkl`/`.h5` files exist; each stays local on `127.0.0.1`):
```powershell
cd crop-model;       python app.py   # port 8000
cd disease-model;    python app.py   # port 8001
cd fertilizer-model; python app.py   # port 8002
cd irrigation-model; python app.py   # port 8003
cd yield_model;      python app.py   # port 8004
```

### Checking from another device on the same network
1. Find your PC's current IPv4 address (run `ipconfig` on Windows and look at your active Wi-Fi adapter).
2. On your Android phone, tablet, or second computer connected to the **same Wi-Fi / phone hotspot**, open:
   - `http://<YOUR_LAN_IP>:5000/api/health` → shows `"database": "connected"` and status of each AI service.
   - `http://<YOUR_LAN_IP>:8081` *(or `8080`, matching Vite's output)* → opens the app.

### Mobile hotspot & Wi-Fi client-isolation limitations
- **Same hotspot:** Usually works when the phone shares its hotspot with your PC (e.g., PC IP `10.118.91.127`), though some phones/carriers enable **AP / Client Isolation** that blocks device-to-device traffic between two *other* connected clients.
- **Public / campus / hotel Wi-Fi:** Almost always blocks device-to-device connections and may assign a **Public** Windows network profile. Use your phone hotspot or a home router instead, or deploy to HTTPS for cross-network access.
- **Different Wi-Fi / mobile data:** LAN IPs (`10.x.x.x`, `192.168.x.x`) are **not** reachable across the internet — use Production mode below.

---

## 3. Internet / Production Mode (Different Networks, HTTPS, Domain)

### Recommended hosting architecture
| Component | Good Hosting Options | Exposure |
|---|---|---|
| React + Vite Frontend | Vercel, Netlify, Cloudflare Pages | Public HTTPS (`https://app.yourdomain.com`) |
| Node.js + Express Backend | Render, Railway, Fly.io, or VPS behind Nginx/Caddy | Public HTTPS (`https://api.yourdomain.com`) |
| MySQL Database | Railway MySQL, PlanetScale/Aiven/Managed MySQL, or private VPS MySQL | **Private network / TLS only** (never public `3306`) |
| 5 Python AI Services | Private services on Railway/Render/Fly.io or internal Docker network, served with **Gunicorn** (e.g. `gunicorn -w 1 -b 0.0.0.0:8000 app:app`) | **Private internal DNS only** (not public) |

*(Note: `disease-model` uses TensorFlow and needs significantly more RAM than the 4 scikit-learn services — typically 1–2 GB RAM.)*

### Python packages used by the 5 AI services
Observed imports across the 5 `app.py` files (install exact compatible versions in your Python environment and freeze with `pip freeze > requirements.txt`):
- Common: `flask`, `flask-cors`, `gunicorn` (for production WSGI)
- Crop / Fertilizer / Irrigation / Yield: `joblib`, `scikit-learn`, `numpy`
- Disease: `tensorflow`, `pillow`, `numpy`

### Required environment variables (example placeholders only)

**Frontend build environment** (set in hosting dashboard before `npm run build`):
```env
VITE_API_URL=https://api.yourdomain.com
```

**Backend environment** (set as secret env vars in hosting dashboard — never commit):
```env
NODE_ENV=production
PORT=5000
FRONTEND_URL=https://app.yourdomain.com
CORS_ORIGINS=https://app.yourdomain.com
DB_HOST=<private-mysql-host>
DB_PORT=3306
DB_USER=<mysql-user>
DB_PASSWORD=<strong-mysql-password>
DB_NAME=smart_ai_farming
JWT_SECRET=<64-char-random-hex-secret>
EMAIL_USER=<sender-gmail-address>
EMAIL_PASS=<gmail-app-password>
CROP_MODEL_URL=http://crop-model.internal:8000
DISEASE_MODEL_URL=http://disease-model.internal:8001
FERTILIZER_MODEL_URL=http://fertilizer-model.internal:8002
IRRIGATION_MODEL_URL=http://irrigation-model.internal:8003
YIELD_MODEL_URL=http://yield-model.internal:8004
```

### Mandatory production checklist before going public
1. **Fix Linux import casing in `backend/routes/authRoutes.js` line 5:** It imports `../middleware/authMiddleware`, while the file is named `backend/middleware/authMiddleWare.js`. Windows ignores case, but Linux servers/containers will crash with `MODULE_NOT_FOUND` until matched.
2. **Disable or protect `GET /api/test/send-email`** (`backend/routes/testRoutes.js`): It currently has no authentication and sends email to a hardcoded address.
3. **Train and upload the 5 model files** (`.pkl` / `.h5`) or store them in private object storage / container images, and verify `GET /api/health` shows all 5 services `"online"`.
4. **Harden public endpoints (recommended):** Add JWT authentication and rate limiting to `/api/ai/*` and `/api/auth/*`, store hashed password-reset tokens, and fix Logout in `AppShell.tsx` to call `localStorage.removeItem("token")`.
5. **Fix ML label-encoding mismatches** before relying on predictions in production (as noted in our initial audit: `irrigation-model/app.py` target mapping, `app.irrigation.tsx` feature maps, and `fertilizer-model/app.py` soil/crop maps).
6. **Verify HTTPS & CORS:** Confirm `CORS_ORIGINS` contains only your HTTPS frontend domain, `NODE_ENV=production` is set (fail-closed CORS), and `FRONTEND_URL` uses `https://`.
7. **Database security:** Restrict MySQL network access to the backend only, use a dedicated non-`root` DB user with a strong password, enable TLS/SSL if managed MySQL is in a different VPC, and enable automated backups.
8. **SSR `localStorage` guard:** Guard direct `localStorage.getItem("token")` reads in `frontend/src/routes/app.tsx` and `ProtectedRoute.tsx` if deploying TanStack Start with SSR enabled.
