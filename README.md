# 🌍 CommunityShare — AI-Driven Hyperlocal Resource Sharing Portal

> **AI-Driven Hyperlocal Resource Sharing, Community Support, and Social Welfare Portal for Sustainable Communities**

[![React](https://img.shields.io/badge/React-19-61DAFB?style=flat-square&logo=react)](https://react.dev)
[![Node.js](https://img.shields.io/badge/Node.js-22-339933?style=flat-square&logo=node.js)](https://nodejs.org)
[![MongoDB](https://img.shields.io/badge/MongoDB-Atlas-47A248?style=flat-square&logo=mongodb)](https://mongodb.com)
[![TailwindCSS](https://img.shields.io/badge/Tailwind-v4-06B6D4?style=flat-square&logo=tailwindcss)](https://tailwindcss.com)

---

## 📋 Table of Contents

- [Overview](#overview)
- [Problem Statement](#problem-statement)
- [Tech Stack](#tech-stack)
- [Features](#features)
- [User Roles](#user-roles)
- [Project Structure](#project-structure)
- [Setup & Installation](#setup--installation)
- [API Documentation](#api-documentation)
- [AI Modules](#ai-modules)
- [SDG Mapping](#sdg-mapping)
- [PO Mapping](#po-mapping)
- [Deployment](#deployment)
- [Testing Strategy](#testing-strategy)
- [Future Scope](#future-scope)
- [Research Paper Extensions](#research-paper-extensions)

---

## 🎯 Overview

CommunityShare is an enterprise-grade, production-ready full-stack web platform that combines **resource sharing**, **volunteer coordination**, **AI intelligence**, **predictive analytics**, **sustainability dashboards**, and **disaster response** into a single unified platform for sustainable communities.

## ❓ Problem Statement

| Problem | Our Solution |
|---------|-------------|
| Resource wastage | AI-matched donate/lend/exchange marketplace |
| Unequal access to essentials | Hyperlocal maps + priority matching for needy |
| Lack of local support systems | Volunteer coordination + community gamification |
| Inefficient NGO coordination | Campaign management + bulk logistics dashboards |
| Sustainability challenges | Carbon tracking + SDG contribution estimation |
| Community emergency response | Disaster Relief Mode with real-time coordination |

---

## 🛠️ Tech Stack

### Frontend
| Technology | Purpose |
|-----------|---------|
| React 19 | UI library |
| Vite | Build tool |
| Tailwind CSS v4 | Styling framework |
| Framer Motion | Animations |
| React Router v7 | Client-side routing |
| Axios | HTTP client |
| Recharts | Data visualization |
| Leaflet + React-Leaflet | Interactive maps |
| Socket.io Client | Real-time communication |
| React Hot Toast | Notifications |
| React Icons | Icon library |

### Backend
| Technology | Purpose |
|-----------|---------|
| Node.js | Runtime |
| Express.js | Web framework |
| MongoDB + Mongoose | Database + ODM |
| JWT (jsonwebtoken) | Authentication |
| bcryptjs | Password hashing |
| Socket.io | WebSocket server |
| Helmet | Security headers |
| express-rate-limit | Rate limiting |
| Morgan | Request logging |

### AI Modules
| Module | Algorithm |
|--------|-----------|
| Matching Engine | Weighted scoring (distance, category, urgency, trust) |
| Fraud Detector | Statistical anomaly detection + Jaccard similarity |
| Demand Forecaster | Time-series with seasonal decomposition |
| Route Optimizer | Greedy nearest-neighbor with priority weighting |
| Chatbot | Rule-based NLP with intent classification |
| NLP Categorizer | TF-IDF inspired keyword matching |
| Hotspot Predictor | Density-based spatial clustering |
| SDG Estimator | Category-to-SDG contribution mapping |

---

## ✨ Features

### 🔐 Authentication & Trust
- JWT-based registration/login with 5 role types
- Forgot password with OTP verification
- Trust score calculation system
- Privacy controls per user
- Audit logging for all actions

### 🎁 Resource Sharing
- Donate items with AI auto-categorization
- Request items with AI donor matching
- Borrow/lend assets with tracking
- Service and skill exchange marketplace
- Real-time availability tracking

### 🗺️ Hyperlocal Smart Maps
- Leaflet-powered interactive maps
- Custom markers for resources, NGOs, volunteers
- Demand heatmap overlays
- Route optimization display
- Hotspot detection and visualization

### 🚨 Disaster Relief Mode
- Emergency declaration workflow
- Resource mobilization dashboard
- Volunteer dispatch system
- Real-time progress tracking
- Multi-disaster type support (flood, fire, food, medical, education)

### 🤖 AI Intelligence Layer
- Best donor-needy matching algorithm
- Fraud detection with behavioral analysis
- Duplicate request detection
- Demand prediction with seasonal analysis
- Route optimization for pickups
- Chatbot with contextual guidance
- SDG contribution estimation

### 📊 Premium Analytics
- Donation trends with area charts
- Category distribution pie/bar charts
- SDG contribution radar chart
- ESG/CSR scoring with progress bars
- Area leaderboards
- Monthly/seasonal trend analysis

### 🎮 Gamification
- 8 badge types across 6 categories
- Rarity system (Common → Legendary)
- Donation streak tracking
- XP-based level progression
- Community leaderboard with locality

### ⚙️ Admin Governance
- User management with ban/unban
- Fraud report review system
- Dispute resolution center
- Complete audit log viewer
- Emergency controls
- Zone-based analytics

---

## 👥 User Roles

| Role | Capabilities |
|------|-------------|
| **Resident** | Donate/request/borrow items, view map, analytics, chatbot |
| **Volunteer** | All resident + pickup scheduling, donation drives, route optimization |
| **NGO Partner** | All resident + campaign management, bulk logistics, area reports |
| **CSR/Corporate** | All resident + ESG reports, CSR campaigns, area adoption |
| **Admin/Super Admin** | Full platform governance, user management, fraud review |

---

## 📁 Project Structure

```
FSD/
├── client/                     # React Frontend (Vite + Tailwind CSS v4)
│   ├── src/
│   │   ├── api/axios.js        # Axios API client
│   │   ├── context/            # Auth + Theme providers
│   │   ├── components/         # Reusable UI + layout components
│   │   ├── pages/              # All page components
│   │   │   ├── Landing.jsx     # Ultra-modern landing page
│   │   │   ├── Login.jsx       # Glassmorphic login
│   │   │   ├── Register.jsx    # Multi-role registration
│   │   │   ├── dashboard/      # Role-adaptive dashboard
│   │   │   ├── resources/      # Donate + Request items
│   │   │   ├── maps/           # Smart Map with Leaflet
│   │   │   ├── analytics/      # Charts + ESG + SDG
│   │   │   ├── disaster/       # Emergency response
│   │   │   ├── ai/             # AI Chatbot
│   │   │   ├── gamification/   # Badges + Leaderboard
│   │   │   ├── sdg/            # SDG Progress Tracker
│   │   │   └── admin/          # Admin panel
│   │   └── App.jsx             # Main router
│   └── package.json
│
├── server/                     # Node.js Backend (Express)
│   ├── config/                 # DB + Socket config
│   ├── middleware/             # Auth + Rate limit + Error
│   ├── models/                 # 12 MongoDB models
│   ├── controllers/            # Business logic
│   ├── routes/                 # API routes
│   ├── ai/                     # 8 AI utility modules
│   ├── seeds/seed.js           # Sample data seeder
│   └── server.js               # Entry point
│
└── README.md
```

---

## 🚀 Setup & Installation

### Prerequisites
- Node.js 18+
- MongoDB Atlas account (or local MongoDB)

### 1. Clone and setup

```bash
git clone <repository-url>
cd FSD
```

### 2. Backend setup

```bash
cd server
npm install

# Create .env file (already included with defaults)
# Update MONGODB_URI with your MongoDB Atlas connection string

npm run seed    # Seed database with sample data
npm run dev     # Start backend (port 5000)
```

### 3. Frontend setup

```bash
cd client
npm install
npm run dev     # Start frontend (port 5173)
```

### 4. Login credentials (after seeding)

| Role | Email | Password |
|------|-------|----------|
| Super Admin | admin@community.org | password123 |
| Resident | priya@example.com | password123 |
| Volunteer | rahul@example.com | password123 |
| NGO | ngo@helpindia.org | password123 |
| CSR | csr@techcorp.com | password123 |

---

## 📡 API Documentation

### Authentication
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/auth/register` | Register new user |
| POST | `/api/auth/login` | Login |
| POST | `/api/auth/forgot-password` | Request OTP |
| POST | `/api/auth/verify-otp` | Reset password |
| GET | `/api/auth/profile` | Get current user |

### Resources
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/resources` | List resources (with geo-filter) |
| POST | `/api/resources` | Create resource (AI auto-categorize) |
| GET | `/api/resources/:id` | Get single resource |
| PUT | `/api/resources/:id` | Update resource |
| DELETE | `/api/resources/:id` | Delete resource |

### Requests
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/requests` | List requests |
| POST | `/api/requests` | Create request (AI matching) |
| GET | `/api/requests/:id/match` | Get AI matches |

### AI
| Method | Endpoint | Description |
|--------|----------|-------------|
| POST | `/api/ai/chatbot` | Chat with AI assistant |
| GET | `/api/ai/forecast` | Demand forecast |
| GET | `/api/ai/hotspots` | Hotspot prediction |
| GET | `/api/ai/sdg` | SDG contributions |
| GET | `/api/ai/route` | Route optimization |

### Admin
| Method | Endpoint | Description |
|--------|----------|-------------|
| GET | `/api/admin/stats` | Dashboard stats |
| GET | `/api/admin/leaderboard` | Gamification leaderboard |
| GET | `/api/admin/audit-logs` | Audit trail |

---

## 🌍 SDG Mapping

| SDG Goal | Platform Contribution |
|----------|----------------------|
| SDG 1: No Poverty | Resource sharing reduces material poverty |
| SDG 2: Zero Hunger | Food donation and distribution tracking |
| SDG 3: Good Health | Medical supply sharing and first aid kits |
| SDG 4: Quality Education | Book, laptop, and tutoring exchange |
| SDG 10: Reduced Inequalities | Priority matching for underprivileged |
| SDG 11: Sustainable Cities | Hyperlocal community coordination |
| SDG 12: Responsible Consumption | Waste reduction through reuse/sharing |
| SDG 13: Climate Action | Carbon savings estimation per donation |

---

## 📋 PO Mapping (Programme Outcomes)

| PO | Description | Platform Component |
|----|-------------|-------------------|
| PO1 | Engineering Knowledge | AI algorithms, data structures |
| PO2 | Problem Analysis | Demand forecasting, fraud detection |
| PO3 | Design/Development | Full-stack architecture, UI/UX |
| PO4 | Investigation | Hotspot prediction, seasonal analysis |
| PO5 | Modern Tool Usage | React, MongoDB, WebSockets, Leaflet |
| PO6 | Engineer & Society | Community welfare, disaster response |
| PO7 | Environment & Sustainability | Carbon tracking, SDG mapping |
| PO8 | Ethics | Trust scoring, fraud prevention |
| PO9 | Individual & Teamwork | Multi-role collaboration |
| PO10 | Communication | AI chatbot, real-time notifications |
| PO11 | Project Management | Campaign management, admin governance |
| PO12 | Life-long Learning | Modular, extensible architecture |

---

## 🚢 Deployment

### Frontend → Vercel
```bash
cd client
npm run build
# Deploy to Vercel via GitHub integration or:
npx vercel deploy
```

### Backend → Render
1. Push to GitHub
2. Create new Web Service on [render.com](https://render.com)
3. Set environment variables from `.env`
4. Set build command: `npm install`
5. Set start command: `node server.js`

---

## 🧪 Testing Strategy

| Type | Tool | Coverage |
|------|------|----------|
| Unit Tests | Jest | AI modules, controllers |
| Integration | Supertest | API endpoints |
| Component | React Testing Library | UI components |
| E2E | Cypress | Full user flows |
| Load Testing | Artillery | API throughput |
| Security | Helmet + Rate Limiting | Request security |

---

## 🔮 Future Scope

1. **Real ML Models** — Replace heuristic AI with TensorFlow.js models
2. **Payment Integration** — Razorpay/Stripe for monetary donations
3. **Mobile App** — React Native cross-platform app
4. **Blockchain** — Transparent donation tracking on-chain
5. **IoT Integration** — Smart bins, sensors for community data
6. **Government API** — Integration with Aadhaar, DigiLocker
7. **Multi-language** — Hindi, Marathi, Tamil, and 10+ languages
8. **Video Calling** — Peer counseling and virtual volunteering
9. **AR Navigation** — AR-guided donation pickup navigation
10. **Federated Learning** — Privacy-preserving AI across communities

---

## 📝 Research Paper Extensions

1. **"AI-Driven Resource Matching in Hyperlocal Communities"** — Novel multi-criteria matching algorithm
2. **"Fraud Detection in Community Sharing Platforms"** — Behavioral anomaly detection approach
3. **"Demand Forecasting for Social Welfare Resources"** — Time-series analysis for community needs
4. **"Gamification Impact on Prosocial Behavior"** — Study of badge/streak mechanics on donations
5. **"SDG Contribution Estimation Framework"** — Automated mapping of community actions to UN SDGs
6. **"Disaster Response Coordination using WebSockets"** — Real-time emergency management system

---

## 📄 License

MIT License — Built for educational and community welfare purposes.

---

<div align="center">

**Built with ❤️ for Sustainable Communities**

🌍 CommunityShare © 2026

</div>
