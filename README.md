# AI-Powered Phishing Email Detector

A portfolio-ready full-stack phishing analysis platform built with React, Node.js, Express, MongoDB Atlas, and a Python FastAPI ML microservice. Users can paste suspicious email content or upload `.txt` / `.eml` files to receive a phishing classification, blended risk score, human-readable explanation, highlighted suspicious phrases, scan history, and dashboard metrics.

## Features

- Paste email body text with optional subject and sender metadata
- Upload `.txt` and `.eml` files for analysis
- ML-powered phishing prediction using TF-IDF + Logistic Regression
- Rule-based phishing indicators for urgency, credentials, threats, spoofing, suspicious links, and financial requests
- Combined risk score with plain-English explanation
- Highlighted suspicious phrases inside the submitted email
- MongoDB-backed scan history with search and result filters
- Admin/demo dashboard with totals, phishing ratio, common indicators, and charts
- PDF export for analysis results
- Responsive React UI with light/dark mode

## Stack

- Frontend: React, Vite, Tailwind CSS, React Router, Axios, Recharts, jsPDF
- Backend: Node.js, Express, Mongoose, Axios, Multer, Helmet, express-validator
- ML service: Python, FastAPI, scikit-learn, pandas, joblib
- Database: MongoDB Atlas

## Project Structure

```text
email-detector/
├── frontend/
├── backend/
├── ml-service/
├── render.yaml
└── README.md
```

## Local Setup

### 1. Frontend

```bash
cd frontend
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend environment variables:

```env
VITE_API_BASE_URL=http://localhost:5000/api
```

### 2. Backend

```bash
cd backend
npm install
Copy-Item .env.example .env
npm run dev
```

Backend environment variables:

```env
PORT=5000
NODE_ENV=development
MONGODB_URI=mongodb+srv://<username>:<password>@cluster.mongodb.net/phishingDetector
ML_SERVICE_URL=http://localhost:8000
FRONTEND_URL=http://localhost:5173
REQUEST_TIMEOUT_MS=10000
```

### 3. ML Service

```bash
cd ml-service
python -m venv .venv
.venv\Scripts\activate
pip install -r requirements.txt
Copy-Item .env.example .env
python train.py
uvicorn app.main:app --reload --port 8000
```

ML service environment variables:

```env
MODEL_PATH=models/phishing_detector.joblib
DATASET_PATH=data/email_dataset.csv
```

## End-to-End Run Order

1. Start the ML service on `http://localhost:8000`
2. Start the backend on `http://localhost:5000`
3. Start the frontend on `http://localhost:5173`
4. Open the frontend and run sample scans

## API Routes

- `POST /api/analyze`
- `GET /api/history`
- `GET /api/history/:id`
- `GET /api/stats`

## Sample Test Emails

### Phishing Example

Subject: `Urgent: Verify your payroll account`

Sender: `Microsoft Security <verify@micros0ft-secure-alert.com>`

```text
Your account will be suspended today unless you verify your login immediately.
Click http://payroll-check-portal-security.com to confirm your password and social security number.
Failure to act within 30 minutes will result in permanent termination of access.
```

### Legitimate Example

Subject: `Updated engineering interview schedule`

Sender: `Recruiting Team <recruiting@company.com>`

```text
Hi Hassan,

Your interview has been moved to Thursday at 2:00 PM AST. Please let us know if you need a different time.
The meeting link will be sent from our official company domain later today.

Thanks,
Recruiting Team
```

## Deployment Guide

### Frontend on Vercel

1. Import the `frontend` directory as a Vercel project
2. Build command: `npm run build`
3. Output directory: `dist`
4. Add `VITE_API_BASE_URL=https://<your-backend-domain>/api`

### Backend on Render

1. Create a new Web Service from the `backend` directory
2. Build command: `npm install`
3. Start command: `npm start`
4. Add environment variables from `backend/.env.example`
5. Set `ML_SERVICE_URL` to your deployed FastAPI service
6. Set `FRONTEND_URL` to your Vercel domain

### ML Service on Render

1. Create a new Web Service from the `ml-service` directory
2. Build command: `pip install -r requirements.txt`
3. Start command: `uvicorn app.main:app --host 0.0.0.0 --port $PORT`
4. Add environment variables from `ml-service/.env.example`

### MongoDB Atlas

1. Create a cluster and database user
2. Whitelist your Render backend IP or use temporary open access during testing
3. Copy the connection string into the backend `MONGODB_URI`

## Resume-Ready Description

Built an AI-powered phishing email detection platform using React, Node.js, Express, MongoDB, and Python machine learning to classify suspicious emails, generate blended risk scores, highlight phishing indicators, and visualize scan history through a security-focused dashboard.
