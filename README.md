# EchoRoots 🏛️✨

> **Travel Deeper. Discover Roots.**

**EchoRoots** is a multilingual, browser-based Indian heritage web application. It combines camera-based monument vision scanning, interactive 3D monument models, AI-powered heritage chat and travel itinerary planning, recorded oral histories from local elders and artisans, live weather forecasts, and direct UPI micro-tipping to support local heritage custodians.

---

## 🚀 Key Features

* **📷 Heritage Vision Scanner:** Upload or capture live photos of 30+ Indian monuments for AI-powered architectural identification and visual confidence scoring using Google Gemini Vision.
* **🤖 Dual AI Assistant (Echo AI):**
  * **General Chat:** Answers history, dynasty, and architectural queries routed through a local or cloud-hosted **Ollama** model.
  * **Travel Planner:** Generates customized multi-day itineraries, daily timetables, and budget estimates using **Google Gemini 3.6 Flash**.
* **🏛️ Interactive 3D Monument Viewer:** View 3D models of iconic Indian landmarks built with Three.js.
* **🗺️ Interactive Heritage Map & Offline Routes:** Explore state-by-state heritage sites with Leaflet maps and download offline travel guides.
* **🎙️ Living Voices (Oral Histories):** Listen to audio stories and memories from local artisans and community elders.
* **🙏 UPI Micro-Tipping:** Direct micro-patronage modal to support local heritage guides and artisans.

---

## 🛠️ Tech Stack

* **Frontend:** React 19, TypeScript, Vite 6, Tailwind CSS v4, Framer Motion
* **3D & Maps:** Three.js, Leaflet / OpenStreetMap
* **Backend Server:** Express (Node.js), bundled with esbuild (`server.ts`)
* **Deployment Support:** Netlify Functions (`serverless-http`), Node production server
* **AI Engine & Routing:**
  * **Google Gemini 3.6 Flash API** (Monument Scanner & Travel Planning)
  * **Ollama API** (General Heritage Chat - supports local server or Ollama Cloud)

---

## 📋 Prerequisites

* **Node.js:** Version 18.x or higher
* **npm:** Version 9.x or higher
* **Google Gemini API Key:** Required for vision scanner & travel planner ([Get a free key from Google AI Studio](https://aistudio.google.com/apikey))

---

## ⚙️ Local Setup Instructions

1. **Clone the repository:**
   ```bash
   git clone https://github.com/your-username/echoroots.git
   cd echoroots
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Set up Environment Variables:**
   Copy the example environment file:
   ```bash
   cp .env.example .env
   ```
   Open `.env` and add your Gemini API key:
   ```env
   GEMINI_API_KEY=your_gemini_api_key_here
   OLLAMA_HOST=http://127.0.0.1:11434
   OLLAMA_MODEL=llama3.2
   ```

4. **Start the local development server:**
   ```bash
   npm run dev
   ```

5. **Open in browser:**
   Navigate to [http://localhost:3000](http://localhost:3000)

---

## 📦 Build & Production Deployment

* **Type Check:**
  ```bash
  npm run lint
  ```

* **Build for Production:**
  ```bash
  npm run build
  ```
  *This compiles the Vite client bundle to `dist/` and packages `server.ts` into `dist/server.cjs`.*

* **Start Production Server:**
  ```bash
  npm start
  ```
  *Runs the production Node.js Express server on port 3000.*

* **Preview Production Build:**
  ```bash
  npm run preview
  ```

---

## 📁 Project Structure

```text
echoroots/
├── netlify/
│   └── functions/          # Netlify serverless function entry (api.ts)
├── server/
│   ├── aiRouter.ts         # Server-side AI intent classifier & provider router
│   └── sanitizer.ts        # Server-side prompt sanitizer & input validator
├── src/
│   ├── components/
│   │   ├── 3d/            # Three.js 3D monument viewer components
│   │   ├── common/        # Shared UI components & fallback image loaders
│   │   ├── home/          # Hero banner & quick search UI
│   │   ├── layout/        # App header, sidebar navigation, footer
│   │   ├── modals/        # Micro-tipping (UPI), settings, API status modals
│   │   └── views/         # Main views (Scanner, Chat Assistant, Map, Quiz, etc.)
│   ├── data/              # Monument database, cultural stories & route data
│   ├── hooks/             # Custom React hooks (translation, theme)
│   ├── services/          # Client API services (vision, chat, weather, currency)
│   ├── App.tsx            # Main application layout & view router
│   └── main.tsx           # React entrypoint
├── server.ts              # Local Express development & production backend server
├── vite.config.ts         # Vite bundler configuration
└── package.json           # Scripts & project dependencies
```

---

## 🏆 Competition & Project Context

Developed as a student competition entry for the **Skill Expo & Guidance Festival 2026–27** under the **Tourism & Hospitality** theme. Created to showcase modern web technologies and AI in preserving, exploring, and supporting India's cultural heritage.
