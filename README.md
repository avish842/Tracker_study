# GATE Command Center 🎯

A complete GATE 2027 Preparation & Placement Management System.

## Prerequisites

- Node.js 18+
- MongoDB (local or Atlas)

## Setup

### 1. Clone & Install

```bash
npm run install:all
```

### 2. Configure Environment

Create `server/.env`:
```
MONGODB_URI=mongodb://localhost:27017/gate-command-center
PORT=5000
```

For MongoDB Atlas:
```
MONGODB_URI=mongodb+srv://<username>:<password>@cluster0.xxxxx.mongodb.net/gate-command-center
PORT=5000
```

### 3. Run Development

```bash
npm run dev
```

This starts:
- Backend: http://localhost:5000
- Frontend: http://localhost:5173

## Credentials Required

| Variable | Description |
|----------|-------------|
| `MONGODB_URI` | MongoDB connection string (local or Atlas) |
| `PORT` | Backend port (default: 5000) |

## Features

- 📊 Dashboard with countdown to GATE 2027
- 📚 Subject Manager with 11 GATE subjects
- 📅 Daily Study Planner
- 🔁 Spaced Repetition Revision Tracker
- 📝 PYQ Manager
- 🎯 Mock Test Analytics
- 💼 Placement Tracker
- 📈 Analytics Charts
- ⚙️ Settings & Data Management
