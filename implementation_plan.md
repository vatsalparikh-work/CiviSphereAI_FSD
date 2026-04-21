# AI-Driven Hyperlocal Resource Sharing Portal — Implementation Plan

A production-ready, enterprise-grade full-stack platform for sustainable community resource sharing, welfare support, volunteer coordination, AI intelligence, and disaster response.

## Architecture Overview

```mermaid
graph TB
    subgraph Frontend["Frontend (React + Vite + TailwindCSS)"]
        A[Landing Page] --> B[Auth Module]
        B --> C[Dashboard Router]
        C --> D[Resident Dashboard]
        C --> E[Volunteer Dashboard]
        C --> F[NGO Dashboard]
        C --> G[CSR Dashboard]
        C --> H[Admin Dashboard]
        C --> I[Shared Modules]
        I --> I1[Resource Sharing]
        I --> I2[Smart Maps]
        I --> I3[Analytics]
        I --> I4[Disaster Relief]
        I --> I5[AI Chat]
        I --> I6[Gamification]
    end

    subgraph Backend["Backend (Node.js + Express)"]
        J[REST API Layer] --> K[Auth Service]
        J --> L[Resource Service]
        J --> M[Map Service]
        J --> N[Analytics Service]
        J --> O[AI Service]
        J --> P[Admin Service]
        Q[WebSocket Server] --> R[Real-time Alerts]
        Q --> S[Chat System]
        Q --> T[Live Updates]
    end

    subgraph Database["MongoDB"]
        U[Users] --> V[Resources]
        V --> W[Requests]
        W --> X[Donations]
        X --> Y[Campaigns]
        Y --> Z[Analytics]
    end

    Frontend -->|Axios + WebSocket| Backend
    Backend -->|Mongoose| Database
```

---

## User Review Required

> [!IMPORTANT]
> **Tailwind CSS Version**: You requested Tailwind CSS. I'll use **Tailwind CSS v4** with the Vite plugin (`@tailwindcss/vite`) — the latest approach for 2025/2026. Please confirm.

> [!IMPORTANT]
> **AI Features**: The AI features (fraud detection, demand forecasting, chatbot, etc.) will be implemented as **simulated AI utilities** with realistic algorithms (scoring, statistical models, heuristics) since connecting real ML models requires cloud AI services. The architecture is designed so you can plug in real models later. Is this acceptable?

> [!IMPORTANT]
> **MongoDB**: I'll use MongoDB with Mongoose ODM. For local development, the app will connect to `mongodb://localhost:27017/community-portal`. Make sure MongoDB is installed locally, or I can configure it for MongoDB Atlas (cloud). Which do you prefer?

> [!WARNING]
> **Scope**: This is an extremely large project (~150+ files). I'll build a complete, working, portfolio-grade application with all modules functional. Some advanced features (real ML models, payment gateway, SMS OTP) will be simulated with realistic mock implementations that can be swapped for production services.

---

## Project Structure

```
FSD/
├── client/                          # React Frontend
│   ├── public/
│   │   ├── manifest.json           # PWA manifest
│   │   ├── sw.js                   # Service worker
│   │   └── icons/                  # PWA icons
│   ├── src/
│   │   ├── main.jsx                # Entry point
│   │   ├── App.jsx                 # Root component + Router
│   │   ├── index.css               # Tailwind + global styles
│   │   ├── api/
│   │   │   └── axios.js            # Axios instance config
│   │   ├── context/
│   │   │   ├── AuthContext.jsx     # Auth state management
│   │   │   ├── ThemeContext.jsx    # Dark/Light mode
│   │   │   └── SocketContext.jsx   # WebSocket context
│   │   ├── hooks/
│   │   │   ├── useAuth.js
│   │   │   ├── useSocket.js
│   │   │   └── useGeolocation.js
│   │   ├── layouts/
│   │   │   ├── MainLayout.jsx      # Sidebar + Topbar
│   │   │   ├── AuthLayout.jsx      # Login/Register wrapper
│   │   │   └── LandingLayout.jsx   # Public pages
│   │   ├── pages/
│   │   │   ├── Landing.jsx         # Ultra-modern landing
│   │   │   ├── Login.jsx
│   │   │   ├── Register.jsx
│   │   │   ├── ForgotPassword.jsx
│   │   │   ├── dashboard/
│   │   │   │   ├── ResidentDashboard.jsx
│   │   │   │   ├── VolunteerDashboard.jsx
│   │   │   │   ├── NGODashboard.jsx
│   │   │   │   ├── CSRDashboard.jsx
│   │   │   │   └── AdminDashboard.jsx
│   │   │   ├── resources/
│   │   │   │   ├── DonateItems.jsx
│   │   │   │   ├── RequestItems.jsx
│   │   │   │   ├── BorrowAssets.jsx
│   │   │   │   ├── ServiceExchange.jsx
│   │   │   │   └── SkillSharing.jsx
│   │   │   ├── maps/
│   │   │   │   └── SmartMap.jsx
│   │   │   ├── disaster/
│   │   │   │   └── DisasterRelief.jsx
│   │   │   ├── analytics/
│   │   │   │   └── AnalyticsDashboard.jsx
│   │   │   ├── volunteer/
│   │   │   │   ├── PickupSchedule.jsx
│   │   │   │   └── DonationDrives.jsx
│   │   │   ├── ngo/
│   │   │   │   ├── CampaignManager.jsx
│   │   │   │   └── BulkLogistics.jsx
│   │   │   ├── gamification/
│   │   │   │   └── Gamification.jsx
│   │   │   ├── admin/
│   │   │   │   ├── UserManagement.jsx
│   │   │   │   ├── FraudReports.jsx
│   │   │   │   ├── DisputeCenter.jsx
│   │   │   │   └── AuditLogs.jsx
│   │   │   ├── ai/
│   │   │   │   └── AIChatbot.jsx
│   │   │   └── sdg/
│   │   │       └── SDGTracker.jsx
│   │   ├── components/
│   │   │   ├── ui/                  # Reusable UI primitives
│   │   │   │   ├── Button.jsx
│   │   │   │   ├── Card.jsx
│   │   │   │   ├── Modal.jsx
│   │   │   │   ├── Badge.jsx
│   │   │   │   ├── Input.jsx
│   │   │   │   ├── Select.jsx
│   │   │   │   ├── Table.jsx
│   │   │   │   ├── Loader.jsx
│   │   │   │   ├── AnimatedCounter.jsx
│   │   │   │   └── GlassCard.jsx
│   │   │   ├── charts/
│   │   │   │   ├── DonationChart.jsx
│   │   │   │   ├── ImpactChart.jsx
│   │   │   │   ├── SDGRadar.jsx
│   │   │   │   └── TrendLine.jsx
│   │   │   ├── maps/
│   │   │   │   ├── MapContainer.jsx
│   │   │   │   ├── ResourceMarker.jsx
│   │   │   │   └── HeatmapLayer.jsx
│   │   │   ├── layout/
│   │   │   │   ├── Sidebar.jsx
│   │   │   │   ├── Topbar.jsx
│   │   │   │   ├── Footer.jsx
│   │   │   │   └── ThemeToggle.jsx
│   │   │   └── shared/
│   │   │       ├── ProtectedRoute.jsx
│   │   │       ├── RoleGuard.jsx
│   │   │       ├── NotificationBell.jsx
│   │   │       └── TrustBadge.jsx
│   │   └── utils/
│   │       ├── constants.js
│   │       ├── helpers.js
│   │       └── validators.js
│   ├── package.json
│   ├── vite.config.js
│   └── tailwind.config.js
│
├── server/                          # Node.js Backend
│   ├── server.js                   # Entry point
│   ├── config/
│   │   ├── db.js                   # MongoDB connection
│   │   ├── env.js                  # Environment config
│   │   └── socket.js               # WebSocket setup
│   ├── middleware/
│   │   ├── auth.js                 # JWT verification
│   │   ├── roleGuard.js            # Role-based access
│   │   ├── validator.js            # Request validation
│   │   ├── rateLimiter.js          # Rate limiting
│   │   └── errorHandler.js         # Global error handler
│   ├── models/
│   │   ├── User.js
│   │   ├── Resource.js
│   │   ├── Request.js
│   │   ├── Donation.js
│   │   ├── Campaign.js
│   │   ├── Volunteer.js
│   │   ├── NGO.js
│   │   ├── DisasterEvent.js
│   │   ├── AuditLog.js
│   │   ├── Badge.js
│   │   ├── Notification.js
│   │   └── FraudReport.js
│   ├── routes/
│   │   ├── auth.routes.js
│   │   ├── resource.routes.js
│   │   ├── request.routes.js
│   │   ├── donation.routes.js
│   │   ├── campaign.routes.js
│   │   ├── volunteer.routes.js
│   │   ├── ngo.routes.js
│   │   ├── disaster.routes.js
│   │   ├── analytics.routes.js
│   │   ├── admin.routes.js
│   │   ├── ai.routes.js
│   │   ├── gamification.routes.js
│   │   └── map.routes.js
│   ├── controllers/
│   │   ├── auth.controller.js
│   │   ├── resource.controller.js
│   │   ├── request.controller.js
│   │   ├── donation.controller.js
│   │   ├── campaign.controller.js
│   │   ├── volunteer.controller.js
│   │   ├── ngo.controller.js
│   │   ├── disaster.controller.js
│   │   ├── analytics.controller.js
│   │   ├── admin.controller.js
│   │   ├── ai.controller.js
│   │   ├── gamification.controller.js
│   │   └── map.controller.js
│   ├── services/
│   │   ├── email.service.js         # Email notifications
│   │   ├── notification.service.js  # Push notifications
│   │   └── scheduler.service.js     # Cron jobs
│   ├── ai/                          # AI Utility Modules
│   │   ├── matchingEngine.js        # Donor-needy matching
│   │   ├── fraudDetector.js         # Fraud detection
│   │   ├── demandForecaster.js      # Demand prediction
│   │   ├── routeOptimizer.js        # Route optimization
│   │   ├── chatbot.js               # Chatbot assistant
│   │   ├── nlpCategorizer.js        # NLP auto-categorization
│   │   ├── hotspotPredictor.js      # Hotspot prediction
│   │   └── sdgEstimator.js          # SDG contribution
│   ├── websocket/
│   │   └── handlers.js              # WebSocket event handlers
│   ├── seeds/
│   │   └── seed.js                  # Database seed script
│   ├── package.json
│   └── .env.example
│
├── README.md                        # Comprehensive README
└── .gitignore
```

---

## Proposed Changes

### Phase 1: Project Scaffolding & Configuration

#### Frontend Setup
- Initialize Vite + React project in `client/`
- Install all dependencies: React Router, Axios, Framer Motion, Tailwind CSS v4, Recharts, Leaflet, socket.io-client
- Configure Tailwind with custom theme (glassmorphism, premium gradients, dark mode)
- Set up PWA with manifest.json and service worker

#### Backend Setup
- Initialize Node.js project in `server/`
- Install: Express, Mongoose, JWT, bcrypt, socket.io, cors, helmet, express-rate-limit, dotenv
- Configure Express server with middleware stack
- Set up MongoDB connection with Mongoose
- Configure WebSocket server

---

### Phase 2: Authentication & Core Infrastructure

#### [NEW] MongoDB Models (12 models)
- User (with trust score, badges, role, location)
- Resource, Request, Donation, Campaign, Volunteer, NGO
- DisasterEvent, AuditLog, Badge, Notification, FraudReport

#### [NEW] Auth System
- JWT-based registration/login with role selection
- Forgot password with OTP simulation
- Trust score calculation
- Audit logging middleware

#### [NEW] Frontend Auth Pages
- Premium glassmorphic login/register/forgot-password
- Auth context with token management
- Protected route component with role guards

---

### Phase 3: Core Modules

#### [NEW] Resource Sharing Module
- Donate items with category, condition, availability
- Request items with urgency level
- Borrow assets with return tracking
- Service exchange marketplace
- Skill sharing profiles

#### [NEW] Smart Maps Module
- Leaflet map with custom markers
- Resource locations, NGOs, volunteers overlay
- Heatmap visualization for demand density
- Urgent request highlighting
- Route optimization display

#### [NEW] Dashboard Pages (5 role-based)
- Resident: personal stats, nearby resources, requests
- Volunteer: assigned pickups, schedule, impact
- NGO: campaigns, inventory, beneficiaries
- CSR: ESG reports, funding, area adoption
- Admin: full platform governance

---

### Phase 4: Advanced Features

#### [NEW] AI Intelligence Layer
- **Matching Engine**: Weighted scoring algorithm for donor-needy matching
- **Fraud Detector**: Anomaly detection using statistical deviation
- **Demand Forecaster**: Time-series analysis with seasonal decomposition
- **Route Optimizer**: Greedy nearest-neighbor with priority weighting
- **Chatbot**: Rule-based NLP with intent classification
- **NLP Categorizer**: TF-IDF inspired keyword categorization
- **Hotspot Predictor**: Density-based spatial clustering
- **SDG Estimator**: Contribution mapping to UN SDGs

#### [NEW] Disaster Relief Module
- Emergency declaration workflow
- Resource mobilization dashboard
- Volunteer dispatch system
- Affected area mapping
- Emergency type handlers (flood, fire, food, medical, education)

#### [NEW] Analytics Dashboard
- Recharts-powered visualizations
- Donation trends, people helped, carbon savings
- SDG progress radar chart
- Area leaderboards
- ESG/CSR report generation

#### [NEW] Gamification System
- Badge awarding engine
- Donation streaks tracking
- Locality competitions
- Volunteer rankings
- Hero rewards system

---

### Phase 5: Admin & Governance

#### [NEW] Admin Panel
- User management with ban/unban
- Fraud report review
- Dispute resolution center
- Audit log viewer
- Emergency controls
- Zone-based analytics

---

### Phase 6: UI/UX Polish & PWA

#### Premium Design System
- Glassmorphism cards with backdrop-blur
- Premium gradient backgrounds (purple-blue-teal palette)
- Framer Motion animations on all transitions
- Animated impact counters
- Dark/light theme toggle
- Responsive design for all breakpoints
- PWA configuration with offline support

#### Stitch MCP Design System
- Create a design system via Stitch MCP for the futuristic SaaS look

---

### Phase 7: Documentation & Deployment

#### [NEW] README.md
- Complete project documentation
- Setup instructions
- API documentation
- SDG mapping section
- PO mapping section
- Deployment guide (Vercel + Render)
- Testing strategy
- Future scope
- Research paper extension ideas

#### [NEW] Seed Script
- Sample dataset with realistic data
- Multiple user roles populated
- Sample resources, requests, donations
- Campaign data, badges, analytics

---

## Verification Plan

### Automated Tests
```bash
# Backend starts successfully
cd server && npm start

# Frontend builds successfully  
cd client && npm run build

# Seed script runs without errors
cd server && node seeds/seed.js
```

### Browser Verification
- Landing page renders with animations
- Login/Register flow works
- Dashboard loads with charts and maps
- Resource sharing CRUD operations
- Map displays with markers
- Dark/light theme toggle works
- Responsive on mobile viewport
- AI chatbot responds to queries

### Manual Verification
- All 5 dashboard types render correctly
- WebSocket real-time updates work
- Analytics charts populate with seed data
- Gamification badges display

---

## Open Questions

> [!IMPORTANT]
> 1. **MongoDB**: Local MongoDB or MongoDB Atlas (cloud)? I'll default to local with easy Atlas switch.
> 2. **Tailwind version**: Confirming Tailwind CSS v4 with Vite plugin.
> 3. **Should I proceed with the full implementation?** This will generate ~150+ files with complete working code.
