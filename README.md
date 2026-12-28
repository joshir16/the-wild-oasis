# The Wild Oasis 🏕️

A modern, full-stack internal hotel management dashboard for managing boutique cabins, guest bookings, check-ins/check-outs, and business analytics.

**Live Demo:** [the-wild-oasis-rj.vercel.app](https://the-wild-oasis-rj.vercel.app/)

---

## ✨ Features

- **Analytics Dashboard:** Real-time KPIs (Bookings, Sales, Check-ins, Occupancy Rate), interactive Sales Area Chart, Stay Duration Pie Chart, Today's Activity feed, and timeframe filtering (Last 7 / 30 / 90 days).
- **Bookings Management:** Filter by status, sort by date or amount, paginate results, view detailed booking summaries, and process guest check-ins and check-outs.
- **Cabins Management:** Full CRUD support for luxury cabins, including cabin image uploads, duplication, discount filtering, and sorting.
- **Hotel Settings:** Configurable global settings for minimum/maximum booking length, maximum guests per booking, and breakfast pricing.
- **Authentication & Accounts:** Secure email/password authentication via Supabase Auth, plus profile management (full name, avatar upload, and password updates).
- **Dark Mode:** Seamless light and dark theme switching powered by CSS custom properties and React Context.
- **Read-Only Demo Mode:** Public visitors can explore the full application safely while all data mutations (`INSERT`, `UPDATE`, `DELETE`, and Storage writes) are locked down via both **Supabase Row Level Security (RLS)** and frontend mutation guards.

---

## 🔐 Demo Access

The login page comes pre-filled with read-only demo credentials so you can explore the dashboard immediately:

- **Email:** `demo@example.com`
- **Access Level:** Read-only (data mutations are deactivated in demo mode)

---

## 🛠️ Tech Stack

- **Frontend:** React, TypeScript, Vite
- **Styling & UI:** Tailwind CSS v4, [Cassini UI](https://www.npmjs.com/package/cassini-ui), React Icons
- **State & Data Fetching:** TanStack Query (React Query)
- **Routing:** React Router
- **Charts:** Recharts
- **Forms & Notifications:** React Hook Form, React Hot Toast
- **Backend & Database:** Supabase (PostgreSQL, Auth, Storage, Row Level Security)
- **Deployment:** Vercel

---

## 🚀 Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/your-username/the-wild-oasis.git
cd the-wild-oasis
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env` file in the project root and add your Supabase project credentials:

```env
VITE_SUPABASE_URL=your_supabase_project_url
VITE_SUPABASE_KEY=your_supabase_publishable_or_anon_key
```

### 4. Run the development server

```bash
npm run dev
```

### 5. Build for production

```bash
npm run build
npm run preview
```

---

## 🛡️ Security & Deployment Notes

- **Row Level Security (RLS):** All database tables (`cabins`, `bookings`, `guests`, `settings`) and Storage buckets (`cabin-images`, `avatars`) enforce RLS policies allowing `SELECT` for authenticated users and write operations (`INSERT`, `UPDATE`, `DELETE`) exclusively for the admin account.
- **SPA Routing:** Configured with a `vercel.json` rewrite rule so direct navigation and page refreshes on nested routes resolve cleanly to `index.html`.
- **Supabase Keep-Alive:** Scheduled lightweight read pings keep the Supabase instance active and prevent free-tier inactivity pausing.
