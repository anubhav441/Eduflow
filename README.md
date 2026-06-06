# 🚀 EduFlow: Next-Gen Student Dashboard

A high-performance, futuristic learning dashboard prototype built for the Frontend Intern Challenge. This project focuses on hardware-accelerated animations, zero layout shifts, and efficient server-rendered data fetching.

**Live Demo:** [Insert your Vercel URL here]  
**Database:** Supabase (PostgreSQL)

---

## 🛠️ Tech Stack & Constraints
- **Framework:** Next.js 15 (App Router)
- **Database/BaaS:** Supabase
- **Styling:** Tailwind CSS v4 (Neo-Minimalist Light Theme)
- **Animations:** Framer Motion (Strict Requirement)
- **Icons:** Lucide React
- **Type Safety:** TypeScript

---

## 🧠 Architecture & Design Decisions

### 1. Data Architecture (Server-First)
I implemented **Next.js Server Components (RSC)** to fetch course data directly from the Supabase PostgreSQL database.
- **Why:** This ensures that the data is ready before the page is even sent to the client, reducing "waterfall" loading and improving SEO.
- **Security:** All database interactions happen on the server, keeping API keys secure.

### 2. Zero Layout Shift (ZLS) Strategy
To ensure a premium user experience:
- I created a dedicated `loading.tsx` file that serves as a **Skeleton Loader**.
- The skeletons are mathematically aligned with the **Bento Grid** dimensions, ensuring the page does not "jump" or shift when the live data hydrates.

### 3. High-Fidelity Animations
Following the "New Edge" design requirement, I utilized **Framer Motion** with the following optimizations:
- **Spring Physics:** Used non-linear springs (`stiffness: 260`, `damping: 20`) for a more natural, organic feel.
- **GPU Acceleration:** All animations focus exclusively on `opacity` and `transform` properties to trigger hardware acceleration and prevent browser repaints.
- **Layout Animations:** The sidebar uses `layoutId` for the background highlight, allowing the active state to "snap" smoothly between navigation items.
- **Staggered Entrance:** Course cards use a dynamic delay based on their array index to create a sequential fade-in effect.

### 4. Responsive Bento Design
- **Desktop:** A sophisticated 4-column Bento grid with integrated data visualizations.
- **Tablet:** 2-column layout with a collapsed, icon-only sidebar.
- **Mobile:** Single-column vertical stack with a bottom-docked navigation bar for better ergonomics.

---

## 🚀 Local Setup

# Student Dashboard

## Getting Started

### 1. Clone the Repository

```bash
git clone https://github.com/your-username/student-dashboard.git
cd student-dashboard
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env.local` file in the project root and add the following variables:

```env
NEXT_PUBLIC_SUPABASE_URL=https://your-project-id.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=your-anon-key-here
```

> **Note:** Ensure that the Supabase URL does **not** include a trailing slash (`/`) or the `/rest/v1` path.

### 4. Run the Development Server

```bash
npx next dev
```

### 5. Open the Application

After the server starts, open your browser and navigate to:

```text
http://localhost:3000
```

The application should now be running locally.
