# VELOOP Level-Up – Fintech Rewards & Tier Progression Platform

![VELOOP Banner](https://raw.githubusercontent.com/srijachoodisetti/veloop-inten-project/main/src/assets/hero.png)

A modern, responsive, high-performance fintech loyalty and tier progression platform built for **VELOOP Rewards**.

Built with **React 19**, **TypeScript**, **Vite**, **Firebase Modular Web SDK (v11+)**, **Cloud Firestore**, **Bootstrap 5**, **React Router DOM v7**, and **Lucide React**.

---

## 🌟 Key Features

### 1. Real-Time XP & 16-Tier Level Progression
- Dynamic XP calculation with instant real-time UI updates across Sidebar, Level Hero, and Dashboard metrics.
- 16 distinct achievement tiers from **Bronze Explorer** up to **Immortal Apex** (125,000 XP).
- Level-up celebration modals and simulated VE (Velocity Elements) milestone reward grants.
- Persistent state management with Firestore database synchronization and local storage fallback.

### 2. Comprehensive Games Arena (11 Interactive Games)
- **Standard Games (Open for All Levels)**:
  - **Quick Tap Challenge**: High-speed reflex tapping challenge (20s).
  - **Memory Match**: Financial insignia card pair recall.
  - **Speed Reaction**: Microsecond precision reflex timing.
  - **Brain Quiz**: Fintech, security, and logical reasoning multiple-choice quiz.
  - **Number Sequence**: Pattern recognition and mathematical deduction.
  - **Crypto Coin Catcher**: Canvas-based gold coin and gem catching arcade rush.
  - **Cyber Color Pattern**: Interactive audio-visual sequence memory pad.
  - **Fintech Word Scramble**: Anagram deduction and vocabulary challenge.
- **High-Tier Games (Open After Level 10)**:
  - **Temple Gold Runner 3D** (*Opens after Level 10*): Fast-paced 3D-perspective 3-lane endless runner with jumping over stone spikes, sliding under flame arches, gold coins, and Web Audio sound effects.
  - **Quantum Warp Runner 3D** (*Opens after Level 12*): Hyperspeed quantum warp runner with antimatter obstacles and particle grids.
  - **Cyber Vault Rush 3D** (*Opens after Level 15*): Hyperspeed celestial cyber highway with digital firewall barriers and crypto tokens.

### 3. Real Firebase Authentication & User Isolation
- Secure Email/Password registration and login with input validation.
- Google OAuth 2.0 Sign-In with automatic fallback for popup blockers and mobile redirects.
- Password recovery emails and account verification flows.
- Strict per-user Firestore isolation (`users/{uid}/...` subcollections) with zero shared state.

### 4. Audited XP Ledger & Rewards Catalog
- Full transactional activity ledger (`/activity`) recording every earning task, game session, and tier promotion.
- Simulated Rewards Store with voucher redemptions, discount codes, and balance deductions.
- In-app notification center with real-time push alerts and clickable redirection to message threads.

---

## 🏗️ Project Architecture & Tech Stack

```
veloop-level-up/
├── src/
│   ├── components/
│   │   ├── activity/        # Activity history and transaction ledger
│   │   ├── auth/            # Google Sign-in and route guards
│   │   ├── common/          # Badges, modals, progress bars, notifications
│   │   ├── dashboard/       # Level hero, roadmaps, metrics
│   │   ├── earning/         # Fintech learning and earning cards
│   │   ├── game/            # 11 interactive games and 3D runner arena
│   │   │   └── runner/      # TempleRunnerGame.tsx (Canvas 3D Runner)
│   │   ├── layout/          # Sidebar, TopNavbar, DashboardLayout
│   │   ├── profile/         # Profile edit modal and avatar management
│   │   └── rewards/         # Voucher catalog and redemption confirm modals
│   ├── context/             # AuthContext, XPContext, NotificationContext
│   ├── data/                # Games definitions, levels, rewards, tasks
│   ├── firebase/            # Firebase client initialization and Firestore helpers
│   ├── hooks/               # useAuth, useXP custom hooks
│   ├── pages/               # Dashboard, Games, Rewards, Earn More, Settings
│   ├── services/            # Firestore API services for users, games, rewards
│   └── types/               # TypeScript interfaces and game schemas
├── public/                  # Favicons and SVG assets
├── firestore.rules          # Least-privilege Firestore security rules
└── package.json             # Dependencies and build scripts
```

---

## 🛠️ Getting Started

### Prerequisites
- **Node.js** >= 18.0.0
- **npm** >= 9.0.0

### Installation

1. **Clone the repository**:
   ```bash
   git clone https://github.com/srijachoodisetti/veloop-inten-project.git
   cd veloop-inten-project
   ```

2. **Install project dependencies**:
   ```bash
   npm install
   ```

3. **Configure Environment Variables**:
   Create a `.env.local` file in the project directory:
   ```env
   VITE_FIREBASE_API_KEY=your_firebase_api_key
   VITE_FIREBASE_AUTH_DOMAIN=your_project.firebaseapp.com
   VITE_FIREBASE_PROJECT_ID=your_project_id
   VITE_FIREBASE_STORAGE_BUCKET=your_project.firebasestorage.app
   VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
   VITE_FIREBASE_APP_ID=your_app_id
   VITE_FIREBASE_MEASUREMENT_ID=your_measurement_id
   ```

4. **Start the Development Server**:
   ```bash
   npm run dev
   ```
   Open [http://localhost:5173](http://localhost:5173) in your browser.

---

## 📋 Available Scripts

| Command | Purpose |
| :--- | :--- |
| `npm run dev` | Starts Vite local development server with hot-module replacement |
| `npm run build` | Compiles TypeScript and builds optimized production bundle in `dist/` |
| `npm run lint` | Runs ESLint analysis across all TypeScript and React files |
| `npm run preview` | Previews the production build locally |

---

## 🚀 Deploying to Render (render.com)

This application is pre-configured for one-click deployment as a **Static Site** on [Render](https://render.com).

### Option 1: Automatic Blueprint (One-Click)
1. Go to your [Render Dashboard](https://dashboard.render.com), click **New +** and select **Blueprint**.
2. Select your repository `https://github.com/srijachoodisetti/veloop-inten-project.git`.
3. Render automatically reads [`render.yaml`](./render.yaml) and configures:
   - **Runtime**: Static Site
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
   - **SPA Routing**: Automatic rewrite rule (`/*` → `/index.html`) so refreshing routes like `/Lvl-Dashboard` and `/play-earn` works seamlessly.
4. Input your Firebase configuration values under Environment Variables and click **Apply**.

---

### Option 2: Manual Static Site Setup
1. In your [Render Dashboard](https://dashboard.render.com), click **New +** → **Static Site**.
2. Connect your GitHub repository `srijachoodisetti/veloop-inten-project`.
3. Configure the build parameters:
   - **Name**: `veloop-level-up`
   - **Branch**: `main`
   - **Build Command**: `npm install && npm run build`
   - **Publish Directory**: `dist`
4. In the **Redirects / Rewrites** tab, add the SPA rewrite rule:
   - **Type**: `Rewrite`
   - **Source**: `/*`
   - **Destination**: `/index.html`
5. In the **Environment Variables** tab, add your Firebase keys:
   - `VITE_FIREBASE_API_KEY`
   - `VITE_FIREBASE_AUTH_DOMAIN`
   - `VITE_FIREBASE_PROJECT_ID`
   - `VITE_FIREBASE_STORAGE_BUCKET`
   - `VITE_FIREBASE_MESSAGING_SENDER_ID`
   - `VITE_FIREBASE_APP_ID`
   - `VITE_FIREBASE_MEASUREMENT_ID`
6. Click **Create Static Site**. Render will build and deploy your live web application!

---

## 🔒 Security & Firestore Rules (`firestore.rules`)

The platform implements least-privilege Firestore access control:

```javascript
rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    function isAuthenticated() {
      return request.auth != null;
    }
    function isOwner(userId) {
      return isAuthenticated() && request.auth.uid == userId;
    }
    match /users/{userId} {
      allow read, write: if isOwner(userId);
      match /{allSubcollections=**} {
        allow read, write: if isOwner(userId);
      }
    }
    match /{document=**} {
      allow read, write: if false;
    }
  }
}
```

---

## 📱 Level Roadmap & High-Tier Games

| Level | Title | Required XP | Milestone Perk |
| :---: | :--- | :---: | :--- |
| **1** | Bronze Explorer | 1,000 XP | Standard Earning Access |
| **4** | Gold Vanguard | 8,000 XP | Gold Level Theme & 1.25x Multiplier |
| **10** | Titanium Sentinel | 47,000 XP | **Unlocks Temple Gold Runner 3D** |
| **12** | Quantum Voyager | 68,000 XP | **Unlocks Quantum Warp Runner 3D** |
| **15** | Celestial Apex | 108,000 XP | **Unlocks Cyber Vault Rush 3D** |
| **16** | Immortal Apex | 125,000 XP | Hall of Fame Immortal Trophy |

---

## 📄 License
This project is proprietary and intended for the **VELOOP** Educational and Fintech Prototype Evaluation Environment.
