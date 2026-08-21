# EnergyIQ — Energy Consumption Forecasting & Optimization System

[![React](https://img.shields.io/badge/React-19-blue.svg)](https://reactjs.org/)
[![Vite](https://img.shields.io/badge/Vite-8-646CFF.svg)](https://vitejs.dev/)
[![TypeScript](https://img.shields.io/badge/TypeScript-5.8-3178C6.svg)](https://www.typescriptlang.org/)
[![Tailwind CSS](https://img.shields.io/badge/Tailwind_CSS-4.0-38B2AC.svg)](https://tailwindcss.com/)
[![Recharts](https://img.shields.io/badge/Recharts-3.10-22c55e.svg)](https://recharts.org/)

A modern, responsive, data-focused frontend web application for the **Energy Consumption Forecasting and Optimization System (EnergyIQ)**, designed for a university major-project demonstration.

The application models sub-metered appliance electricity data based on the **REFIT Electrical Load Dataset**, visualizing historical telemetry, predictive machine learning load curves, peak demand surge intervals, and actionable non-intrusive energy-saving recommendations.

---

## 📑 Table of Contents

- [Key Capabilities](#-key-capabilities)
- [Architecture & Decoupling](#-architecture--decoupling)
- [Folder Structure](#-folder-structure)
- [Prerequisites](#-prerequisites)
- [Quick Start](#-quick-start)
- [Available Application Routes](#-available-application-routes)
- [Future FastAPI Backend Integration Endpoints](#-future-fastapi-backend-integration-endpoints)
- [Project Boundaries](#-project-boundaries)

---

## ⚡ Key Capabilities

1. **Overall Electricity Monitoring**: Real-time KPI summaries (total daily kWh, % change vs previous baseline, estimated billing, carbon footprint).
2. **Appliance-Level Sub-metering**: Granular breakdown of individual appliance draw profiles (Dishwasher, Refrigerator, Washing Machine, Television, Microwave, Space Heating / AC).
3. **Highest Consumer Identification**: Dedicated ranking and highlight cards showing top energy-draining appliances with percentage share and power draw cycles.
4. **Predictive Machine Learning Forecasting**: Multi-horizon forecasting (1-hour, 6-hour, 24-hour, 7-day) with 95% confidence interval shaded bounds and peak alert thresholds.
5. **Peak Usage Detection**: Clear alerts for forecasted high-demand evening windows (18:00 – 21:00) with guidance for peak-shifting.
6. **Actionable Recommendations**: Non-intrusive behavioral advice categorized by severity, appliance target, and projected financial & kWh savings.
7. **Historical Audit & Validation**: Comprehensive historical audit log with model accuracy error metrics (MAE / RMSE) and simulated CSV dataset export.

---

## 🏗️ Architecture & Decoupling

The frontend is strictly decoupled from backend and machine learning inference services:

```
[ UI Components & Pages ]
          │
          ▼
[ Service Layer: src/services/api.ts ]
          │
     ┌────┴──────────────────────────┐
     ▼                               ▼
[ Simulated Mock Layer ]     [ Future FastAPI Backend ]
  (src/data/mockData.ts)       (http://localhost:8000/api/v1)
```

- **Clean Asynchronous Service Contracts**: UI components never import `mockData.ts` directly; they consume all data via async methods in `src/services/api.ts`.
- **Drop-in Backend Ready**: When the Python/FastAPI backend is built, update the endpoints in `api.ts` without modifying UI layout or chart components.

---

## 📂 Folder Structure

```
energy-iq-frontend/
├── index.html                  # HTML entry point with Plus Jakarta Sans typography
├── package.json                # Project dependencies and run scripts
├── tsconfig.json               # TypeScript configuration
├── vite.config.ts              # Vite bundler configuration with Tailwind CSS plugin
├── public/
│   └── favicon.svg             # EnergyIQ lightning bolt branding
├── src/
│   ├── types/
│   │   └── index.ts            # Core TypeScript interfaces (Readings, Appliances, Forecasts, Recs)
│   ├── data/
│   │   └── mockData.ts         # Realistic REFIT dataset-modeled telemetry and profiles
│   ├── services/
│   │   └── api.ts              # Asynchronous API service abstraction layer
│   ├── context/
│   │   ├── AuthContext.tsx     # Mock authentication state & persistent session
│   │   ├── NotificationContext.tsx # Toast alert dispatch system
│   │   └── SettingsContext.tsx # User preferences, tariff rate, and household selector
│   ├── components/
│   │   ├── common/             # Reusable UI primitives (Badge, Button, Card, StatCard, Modal, etc.)
│   │   ├── layout/             # Navigation bars, collapsible Sidebar, Topbar, and DashboardLayout
│   │   ├── charts/             # Recharts components (EnergyLineChart, ForecastChart, ApplianceBarChart)
│   │   ├── dashboard/          # Widget cards (HighestConsumerCard, PeakUsageCard, QuickRecommendationCard)
│   │   └── recommendations/    # Actionable recommendation cards and savings summaries
│   ├── pages/
│   │   ├── LandingPage.tsx     # Public showcase page with hero, pipeline diagram, and tech stack
│   │   ├── LoginPage.tsx       # Sign-in form with validation and one-click demo credentials
│   │   ├── RegisterPage.tsx    # Registration form with validation
│   │   ├── DashboardPage.tsx   # Core executive dashboard with KPIs, charts, and alerts
│   │   ├── EnergyAnalysisPage.tsx # Detailed temporal analysis (hourly, daily, weekly, peak stats)
│   │   ├── ApplianceAnalysisPage.tsx # Deep sub-metered appliance telemetry & roster
│   │   ├── ForecastPage.tsx    # Forward ML forecasts, confidence intervals, and benchmark table
│   │   ├── RecommendationsPage.tsx # Actionable advisory cards with status toggles
│   │   ├── HistoryPage.tsx     # Historical audits, validation residuals, and CSV export
│   │   └── SettingsPage.tsx    # Profile preferences, tariff rates, and API endpoint preview
│   ├── App.tsx                 # React Router routing configuration
│   ├── main.tsx                # React DOM root mounting
│   └── index.css               # Tailwind CSS imports and utility layer
└── README.md
```

---

## 💻 Prerequisites

- **Node.js**: v18.0.0 or higher (Tested on Node v24+)
- **NPM**: v9.0.0 or higher

---

## 🚀 Quick Start

1. **Navigate to project directory**:
   ```bash
   cd "C:\Users\Sohail Khan\.gemini\antigravity\scratch\energy-iq-frontend"
   ```

2. **Install dependencies** (if not already installed):
   ```bash
   npm install
   ```

3. **Start the development server**:
   ```bash
   npm run dev
   ```

4. **Open in browser**:
   Navigate to `http://localhost:5173`

5. **Build for production**:
   ```bash
   npm run build
   ```

---

## 🌐 Available Application Routes

| Route | Page | Purpose |
| :--- | :--- | :--- |
| `/` | **Landing Page** | Public showcase with hero section, pipeline diagram, features, and tech stack |
| `/login` | **Login Page** | User login with client-side form validation and one-click demo fill |
| `/register` | **Register Page** | New user onboarding with field validation |
| `/dashboard` | **Main Dashboard** | Executive overview: 4 KPIs, consumption chart, appliance breakdown, peak card |
| `/energy-analysis` | **Energy Analysis** | Temporal load curves (hourly/daily/weekly), peak metrics, and carbon emissions |
| `/appliances` | **Appliance Analysis** | Sub-metered appliance operational profiles, rank highlights, and power draws |
| `/forecast` | **Forecast Page** | Forward ML predictions (1h/6h/24h/7d), 95% confidence bands, benchmark table |
| `/recommendations`| **Recommendations** | Actionable advisory cards (Apply/Dismiss), savings metrics, and filters |
| `/history` | **History Page** | Historical audit logs, residual error validation chart, and CSV export |
| `/settings` | **Settings Page** | User profile, tariff rates ($/kWh), unit toggles, and API endpoint config |

---

## 🔌 Future FastAPI Backend Integration Endpoints

When the FastAPI backend is implemented, provide the following REST endpoints to interface directly with `src/services/api.ts`:

### 1. Dashboard & KPIs
- `GET /api/v1/dashboard?house_id={id}`
  - Returns: Current KPIs (`total_kwh`, `predicted_kwh`, `highest_consumer`, `peak_period`), 24-hour readings, and top recommendation.

### 2. Time-Series & History
- `GET /api/v1/energy/readings?house_id={id}&range={today|7days|30days|weekly}`
  - Returns: Time-series active power readings (`actual_kwh`, `predicted_kwh`, `cost`, `is_peak`).
- `GET /api/v1/energy/history?house_id={id}&start_date={date}&end_date={date}`
  - Returns: Daily aggregate historical records with error percentages for model auditing.

### 3. Appliance Telemetry (NILM / Sub-metering)
- `GET /api/v1/appliances?house_id={id}`
  - Returns: List of sub-metered appliances (`id`, `name`, `category`, `consumption_kwh`, `percentage`, `status`, `hourly_trend`).
- `GET /api/v1/appliances/{appliance_id}/profile?house_id={id}`
  - Returns: High-resolution wattage profile and operating cycle statistics for the specified appliance.

### 4. Machine Learning Forecast
- `GET /api/v1/forecast?house_id={id}&horizon={1h|6h|24h|7d}&appliance_id={all|app_id}`
  - Returns: Predicted points with 95% confidence intervals (`lower_bound`, `predicted_kwh`, `upper_bound`, `is_peak_predicted`), model confidence, and MAE metrics.
- `GET /api/v1/forecast/models/benchmark`
  - Returns: Comparison matrix of ML algorithms (XGBoost, LightGBM, LSTM, Prophet, SARIMAX).

### 5. Recommendations & Optimization
- `GET /api/v1/recommendations?house_id={id}`
  - Returns: List of optimization cards with severity, time windows, and projected kWh/$ savings.
- `PATCH /api/v1/recommendations/{id}/status`
  - Request body: `{"status": "applied" | "dismissed" | "active"}`

### 6. User Profile & Household Configuration
- `GET /api/v1/user/profile`
- `PUT /api/v1/user/profile`
- `GET /api/v1/households`

---

## ⚠️ Project Boundaries

This repository contains the **complete frontend application layer**.

The following components are designed for future backend implementation:
- Real-time hardware device IoT controllers
- Direct database connections (TimescaleDB / PostgreSQL)
- Live Python ML training workers (XGBoost / LSTM)
- Cloud Azure infrastructure deployment

The frontend uses realistic mock datasets derived from the **REFIT Smart Home Dataset** to provide a complete, interactive, and academically sound user experience.
