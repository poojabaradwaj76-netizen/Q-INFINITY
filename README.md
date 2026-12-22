# Q-INFINITY – Quantum Learning Platform

Complete modular web platform built with **HTML5, CSS3, Vanilla JavaScript**, **Node.js + Express.js**, **MySQL**, **Firebase Authentication**, and a dedicated **Quantum Service**.

## Project Structure

```text
Q-INFINITY/
├── frontend/          # HTML5 pages, modular CSS3, and Vanilla JS controllers
├── backend/           # Express REST API, controllers, models, middleware, DB config
├── database/          # MySQL schema.sql and seed.sql
├── firebase/          # Public Firebase Web configuration
├── quantum-service/   # Independent state-vector simulator & mentor engine
├── scripts/           # Build and syntax check scripts
├── .env.example
└── package.json
```

## Setup & Installation

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Configure environment variables**
   Copy `.env.example` to `.env` and set your MySQL and Firebase values.

3. **Initialize MySQL database**
   ```bash
   mysql -u root -p < database/schema.sql
   mysql -u root -p < database/seed.sql
   ```
   *(If MySQL is not running locally, the backend automatically uses a persistent local JSON store in `backend/data/local-store.json` so all pages and APIs remain functional.)*

4. **Configure Firebase Authentication**
   Add your Firebase Web App config keys in `firebase/firebase-config.js` (or via `.env` `FIREBASE_*` variables). Enable **Email/Password** in Firebase Console → Authentication → Sign-in method.

## Running the Application

- **Run Backend + Quantum Service + Frontend (port 3000):**
  ```bash
  npm run dev
  ```
  Open `http://localhost:3000` in your browser.

- **Run Quantum Service independently (port 4000):**
  ```bash
  npm run quantum
  ```

- **Build & Syntax Check:**
  ```bash
  npm run build
  npm run lint
  ```
