# Rafiki-Gig — Web Dashboard MVP

Rafiki-Gig is a Trust-as-a-Service gig economy platform designed for Kenya. This MVP focuses on building the core web UI with mock data, trilingual support (English, Swahili, Sheng), and a foundational database schema via Supabase.

## Table of Contents

- [Overview](#overview)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Database Schema](#database-schema)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)

## Overview

The platform connects **Clients** (who post jobs) with **Workers** (who complete them) through a trusted environment. A key differentiator is the **Trust Score** and **Immutable Ledger**, ensuring fair play and transparent history for all participants. 

## Features

### 1. Internationalization (i18n)
- Trilingual support: English (EN), Swahili (SW), and Sheng (SH).
- Persistent language switcher using `react-i18next`.

### 2. Authentication & Role Selection
- Powered by Supabase Auth (Email/Password).
- Role selection during onboarding: **Worker** or **Client**.

### 3. Dashboard Experiences
**Worker Dashboard:**
- Job Feed with filtering capabilities.
- "My Jobs" tracker (Active, Completed, Pending).
- Trust Score Card detailing reputation and performance.
- Profile Page showcasing skills and verification.

**Client Dashboard:**
- "Post a Job" wizard.
- "My Postings" to track applicants and job status.
- Worker Browser to find talent based on skill, trust score, and location.

### 4. Trust Ledger & Escrow
- **Trust Ledger UI:** Immutable log of all transactions and trust score adjustments.
- **Mock Escrow Flow:** Visual status from "Funds Held" to "Released" with M-Pesa integration mockups.

### 5. Dispute Resolution
- Form for filing disputes with mock evidence upload.
- Status tracking and resolution details.
- *Future integration placeholder for AI Mediator.*

## Tech Stack

- **Frontend Framework:** React (Vite)
- **Styling:** Tailwind CSS + shadcn/ui
- **Routing:** React Router v6
- **State Management:** React Query (Server State), React Context (Local State)
- **i18n:** `react-i18next`
- **Backend & Auth:** Supabase

## Database Schema (Supabase)

- `profiles`: Linked to `auth.users` (name, phone, role, language, location).
- `jobs`: Posted jobs with details, budget, and status.
- `job_applications`: Link between workers and jobs.
- `trust_ledger`: Immutable history of trust score changes.
- `escrow_transactions`: Job payment lifecycle tracking.
- `disputes`: Dispute records and statuses.
- `user_roles`: Role definitions and capabilities.

*(Note: All tables will be protected using Row Level Security (RLS) scoped to the authenticated user's role.)*

## Project Structure

```
├── public/                 # Static assets (Favicon, placeholders)
├── src/
│   ├── components/         # Shared and UI components
│   │   ├── ui/             # shadcn/ui primitives
│   │   └── ...             # Feature components (JobCard, Sidebar, etc.)
│   ├── contexts/           # React contexts (Auth, Theme)
│   ├── data/               # Mock data for local development
│   ├── hooks/              # Custom React hooks
│   ├── i18n/               # Translation files (EN, SW, SH)
│   ├── lib/                # Utilities and helpers
│   ├── pages/              # Route entry points (Dashboards, Profile, etc.)
│   ├── types/              # TypeScript type definitions
│   ├── App.tsx             # Main App component
│   └── main.tsx            # Entry point
└── test/                   # Test setups and example tests
```

## Getting Started

1. **Install Dependencies:**
   ```bash
   npm install
   ```

2. **Set up Environment Variables:**
   Create a `.env` file and add your Supabase credentials:
   ```env
   VITE_SUPABASE_URL=your_supabase_url
   VITE_SUPABASE_ANON_KEY=your_supabase_anon_key
   ```

3. **Run Development Server:**
   ```bash
   npm run dev
   ```

4. **Run Tests:**
   ```bash
   npm run test
   ```
