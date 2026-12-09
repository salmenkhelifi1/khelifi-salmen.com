# AdaptiFit - AI-Powered Fitness & Nutrition Platform
> A full-stack mobile fitness application delivering personalized workout and nutrition plans through AI.
---
## 🏆 Project Highlights
- **Dual Platform**: iOS & Android (Flutter) + REST API (Node.js)
- **AI Integration**: N8N workflows for intelligent plan generation
- **Offline-First**: Local SQLite database with sync capability
- **Production-Ready**: Full security, testing, and deployment setup
---
## 💻 Technology Stack
### Mobile (Flutter)
| Layer | Technology |
|-------|------------|
| Framework | Flutter 3.0+ / Dart 3.0+ |
| State Management | Riverpod 2.x |
| Local Database | Drift (SQLite) |
| Networking | HTTP + WebSocket |
| Security | FlutterSecureStorage, Certificate Pinning |
### Backend (Node.js)
| Layer | Technology |
|-------|------------|
| Runtime | Node.js 18+ |
| Framework | Express.js |
| Database | MongoDB (Mongoose) |
| Authentication | JWT |
| Security | Helmet, Rate Limiting, Mongo Sanitize |
| Email | Brevo API |
| Testing | Jest, Supertest |
---
## ✨ Key Features
### 1. AI-Powered Plan Generation
- Personalized workout plans based on user goals, experience, and preferences
- Dynamic nutrition planning with macro tracking
- Plan regeneration with AI adjustment
### 2. Authentication & Security
- JWT-based secure authentication
- Password reset flow via email
- Certificate pinning for API security
- Encrypted token storage
### 3. Progress Tracking
- Daily workout completion
- Weekly and monthly analytics
- Streaks and achievement badges
### 4. Interactive Calendar
- Daily workout/nutrition scheduling
- Completion tracking
- Historical data view
### 5. AI Coach Chat
- Real-time messaging with AI fitness coach
- WebSocket integration
- Offline message caching
### 6. Onboarding Flow
- Comprehensive user profile questionnaire
- Goal and preference collection
- AI-driven initial plan generation
---
## 🏗️ Architecture
### Mobile Architecture (Clean Architecture)
```
lib/src/
├── core/           → Config, exceptions, utilities
├── constants/     → App colors, strings
├── models/         → Data models
├── providers/     → Riverpod state management
├── repositories/  → Data abstraction layer
├── services/       → API clients, business logic
├── screens/        → UI screens (auth, core, onboarding)
├── theme/          → App theming
└── utils/          → Formatters, validators, logger
```
### Backend Architecture (Controller-Service-Model)
```
routes/      → HTTP endpoints + validation
middleware/  → Auth, security, error handling
services/    → Business logic + external integrations
models/      → Mongoose schemas
```
---
## 📊 Database Schema
```
User (1) ────── Plan (M)
    │               ├── Workout (1:M)
    │               └── Nutrition (1:M)
    │
    ├── Calendar (by date)
    └── WorkoutProgress (tracking)
```
---
## 🔑 Key Technical Achievements
| Challenge | Solution |
|-----------|----------|
| Personalized AI plans | N8N webhook integration with dynamic prompts |
| Offline functionality | Drift database + WebSocket sync |
| Real-time chat | WebSocket + N8N workflow trigger |
| Security | JWT + secure storage + certificate pinning |
| API rate limiting | Express rate limiter on auth routes |
| Email delivery | Brevo (Sendinblue) integration |
---
## 📈 Project Metrics
| Metric | Value |
|--------|-------|
| Mobile Screens | 20+ |
| API Endpoints | 30+ |
| Database Models | 7 |
| Test Types | Unit, Integration, E2E |
| Platforms | iOS, Android |
---
## 🛠️ Skills Demonstrated
### Mobile Development
- Flutter/Dart
- Riverpod state management
- Clean Architecture
- Offline-first design patterns
- REST API integration
- Security best practices
### Backend Development
- Node.js/Express
- MongoDB/Mongoose
- REST API design
- JWT authentication
- Email integration
- Jest testing
### DevOps
- Docker containerization
- N8N workflow integration
- Environment configuration
---
## ⚙️ Build & Run
### Mobile
```bash
cd adaptifit
flutter pub get
flutter run
flutter build apk --release      # Android
flutter build ios --release      # iOS
```
### Backend
```bash
cd adaptifit-backend
npm install
cp .env.example .env
npm run dev
```
---
## 🔗 Resources
- **Repository**: [github.com/salmenkhelifi1/adaptifit-monorepo](https://github.com/salmenkhelifi1/adaptifit-monorepo)
- **Backend**: Node.js + Express + MongoDB
- **Mobile**: Flutter (iOS/Android)
---
*Built by Salmen Khelifi | 2024*
