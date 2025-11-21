# Dish Dashboard Monorepo

The ultimate full-stack dish management system — real-time status, beautiful UI, bulletproof backend.

## Architecture

- **Client:** React + Tailwind — ultra-clean, responsive dashboard in `/client`
- **Server:** Node.js (Express) + MongoDB (Mongoose) + Socket.IO — blazing-fast API, real-time events in `/server`
- **Monorepo:** One git repo covering FE/BE for atomic commits, perfect sync

## Features

- Display all dishes with name, image, publish status
- Toggle published/unpublished instantly from UI
- **Real-time** updates: UI syncs live if backend changes made via DB or API
- Clean grid layout, animated card, modern design

## Quick Start

### 1. Clone & Install

git clone <your-monorepo-url>
cd <your-monorepo-root>


#### Backend

cd server
npm install
cp .env.example .env # Add your MongoDB URI
node scripts/seed.js # Seed database from JSON
npm start


#### Frontend

cd ../client
npm install
npm start


### 2. Usage

- Visit [http://localhost:3000](http://localhost:3000)
- Toggle dish publish status — changes are real-time across all dashboards

## API Reference

- `GET /api/dishes` — Get all dishes
- `PATCH /api/dishes/:dishId/publish` — Toggle publish status

## Tech Stack

| Layer    | Tech                         |
|----------|-----------------------------|
| Frontend | React, Tailwind, Socket.IO   |
| Backend  | Node.js, Express, MongoDB    |
| RealTime | Socket.IO                    |

## Repo Structure

/client # React frontend
/server # Express/Mongo backend
/dishes.json # Seed data
.gitignore
README.md


## Scripts

- **Seed database:** `node server/scripts/seed.js`
- **Start backend:** `npm start` in `/server`
- **Start frontend:** `npm start` in `/client`

## Roadmap & Extensibility

- Add authentication, role management
- Add dish edit/delete
- Deploy server + client on Vercel/Render/Heroku

## License

MIT

---
