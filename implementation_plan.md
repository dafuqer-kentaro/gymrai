# Implementation Plan - GYMRAI Companion (Next.js & TypeScript)

GYMRAI is a premium, beginner-friendly web application designed to help users track workouts, manage a full food/macro diary, and receive personalized fitness coaching.

We have updated the stack to use **Next.js (App Router)** and **TypeScript** to provide a robust, production-ready environment with complete type-safety.

---

## Approved Design Decisions

1. **Tech Stack & Architecture**:
   - **Framework**: **Next.js 14+ (App Router)**.
   - **Language**: **TypeScript** for type safety (defining typed schemas for workouts, exercises, macro diaries, and user profiles).
   - **Backend/BaaS**: **Google Firebase** (Firestore DB, Firebase Authentication).
   - **Styling**: Vanilla CSS (using CSS Modules for component-isolated, type-safe styles) with design tokens in `DESIGN.md`.

2. **Security & Data Privacy**:
   - **Authentication**: **Google Sign-In with MFA** (delegating verification securely to Google's identity infrastructure).
   - **Bot Protection**: Google reCAPTCHA via **Firebase App Check** for API security.
   - **Offline Mode**: Firestore offline persistence for client-side caching in the gym.

3. **Workout & AI Features**:
   - **AI Workout Builder Wizard**: Step-by-step onboarding wizard including target muscle group selection (e.g. Chest, Back, Shoulders) to generate custom training programs.
   - **Workout Scheduling & Notifications**: Schedule sessions with success alerts and native browser push reminders (Web Notifications API).
   - **Hybrid AI Coach**: Local templating engine + Gemini API key toggle.
   - **Macro Tracker**: Full macro logs (Cal, Pro, Carb, Fat) with smart NLP text-parsing.
   - **Dual-Mode Logger**: Simple logging for beginners, advanced stats toggle (RPE, 1RM) for intermediates.

---

## Proposed Changes

### Configuration & Design Rules

#### [NEW] [DESIGN.md](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/DESIGN.md)
- Contains styling tokens matching Google Stitch specifications.

#### [NEW] [package.json](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/package.json)
- Define Next.js, React, TypeScript, and Firebase dependencies.

#### [NEW] [tsconfig.json](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/tsconfig.json)
- TypeScript configuration for paths and compiler rules.

#### [NEW] [next.config.js](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/next.config.js)
- Next.js compiler configurations.

### TypeScript Type Definitions

#### [NEW] [types.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/types/index.ts)
- Type interfaces for:
  - `UserStats` (weight, height, activity level, target macros)
  - `WorkoutPlan` (routine details, list of exercises)
  - `ExerciseLog` (sets, reps, weight, RPE, completed status)
  - `MealLog` (food description, calories, protein, carbs, fats, timestamp)

### Services & Logic (TypeScript)

#### [NEW] [firebase.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/services/firebase.ts)
- Initialize Firebase App, Firestore with persistence, Auth, and App Check.

#### [NEW] [authService.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/services/authService.ts)
- Type-safe wrapper for Firebase Auth Google sign-in.

#### [NEW] [dbService.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/services/dbService.ts)
- Database service to CRUD user profiles, workout plans, and nutrition records.

#### [NEW] [notificationService.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/services/notificationService.ts)
- Type-safe Web Notifications manager.

#### [NEW] [aiEngine.ts](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/services/aiEngine.ts)
- Workout generator and macro parsing logic (using Gemini API or local rules).

### Next.js Pages & Layouts (App Router)

#### [NEW] [layout.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/layout.tsx)
- Root HTML layout loading typography, global CSS variables, and layout shells (responsive bottom navigation/sidebar).

#### [NEW] [page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/page.tsx)
- Dashboard home page rendering macro charts and daily fitness statuses.

#### [NEW] [login/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/login/page.tsx)
- Secure sign-in page.

#### [NEW] [workout-builder/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/workout-builder/page.tsx)
- Workout questionnaire wizard interface.

#### [NEW] [workout-tracker/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/workout-tracker/page.tsx)
- Active workout set checklist with rest timer.

#### [NEW] [nutrition/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/nutrition/page.tsx)
- Food logs page with smart input and quick presets.

#### [NEW] [ai-coach/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/ai-coach/page.tsx)
- Interactive messaging with AI Coach Aegis.

#### [NEW] [analytics/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/analytics/page.tsx)
- SVG progress line-charts for weight and strength.

#### [NEW] [settings/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/settings/page.tsx)
- Controls for Gemini API key, advanced metric toggles, and units.

#### [NEW] [glossary/page.tsx](file:///c:/Users/Frexly/OneDrive/Desktop/gym-app/src/app/glossary/page.tsx)
- Beginner fitness dictionary.

---

## Verification Plan

### Automated Tests
- Build verification: Run `npm run build` (runs Next.js build + TypeScript compile checks).

### Manual Verification
- **TypeScript compilation**: Check that the code is free of any TS errors or type warnings.
- **Onboarding & Muscle Target**: Test the workout builder step-by-step and confirm exercises targeting the selected focus area are generated.
- **Alert Scheduling**: Set a reminder and verify a success toast is shown, and browser push notification triggers at the scheduled time.
- **Offline Mode**: Disable internet connection and log metrics to confirm local database caching.
