# EduBroadcast – Content Broadcasting System

A production-ready SaaS-grade frontend dashboard built for an educational platform, enabling teachers to upload broadcasting content and allowing principals to moderate (approve/reject) the submissions. The application also includes a dynamic Live Broadcasting interface.

## 🚀 Tech Stack

This project was built adhering strictly to modern frontend paradigms:

- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Styling**: [Tailwind CSS v3.4](https://tailwindcss.com/)
- **Server State & Data Fetching**: [TanStack Query v5](https://tanstack.com/query/latest) (React Query)
- **Form Management**: [React Hook Form](https://react-hook-form.com/) + [Zod](https://zod.dev/) validation
- **Animations**: [Framer Motion](https://www.framer.com/motion/)
- **Icons**: [Lucide React](https://lucide.dev/)
- **API Client**: [Axios](https://axios-http.com/)

---

## 🏗️ Project Architecture & Rules

The codebase follows a strict architectural standard designed for scalability and separation of concerns:

- **No API Calls inside Components:** All data fetching logic is fully abstracted into the `src/services/` layer.
- **Server State Management:** `react-query` hooks (`src/hooks/useContent.js`, `useApprovals.js`) act as the bridge between services and UI, handling caching, refetching, and loading states.
- **Client State Management:** Handled natively with React Context (`AuthContext.jsx`) and local storage for persisted authentication.
- **Fully Reusable Components:** Found under `src/components/ui/` (Button, Modal, Input, Table, Card, Badges, Loaders).
- **Graceful Error Handling:** Integrated with Axios interceptors and `react-hot-toast` for global toast notifications.

---

## 📁 Folder Structure

```text
content-broadcasting-system/
├── src/
│   ├── app/                    # Next.js App Router (Pages & Layouts)
│   │   ├── login/              # Login Page
│   │   ├── teacher/            # Teacher Dashboard, Upload, My Content
│   │   ├── principal/          # Principal Dashboard, Pending, All Content
│   │   └── live/[teacherId]/   # Public Live Polling Broadcasting Page
│   │
│   ├── components/             # Reusable UI Architecture
│   │   ├── dashboard/          # Layout, Sidebar, FilterBar, ContentTable
│   │   ├── forms/              # UploadForm, LoginForm, RejectModal
│   │   └── ui/                 # Buttons, Modals, Inputs, Cards, Loaders
│   │
│   ├── context/                # Context Providers (AuthContext)
│   ├── hooks/                  # Custom Hooks & React Query Mappers
│   ├── lib/                    # Axios Interceptor Client & Mock Data Store
│   ├── services/               # Pure API Fetching Abstractions
│   └── utils/                  # Zod Schemas & Helper Functions
```

---

## 🛠️ Setup & Local Development

This application features a built-in **Mock API layer**. It automatically intercepts service requests and simulates network delays and validations entirely in memory. **No backend is required to run and test this UI.**

### 1. Installation

Navigate into the project directory and install the dependencies:

```bash
cd content-broadcasting-system
npm install
```

### 2. Environment Variables

The project comes with an `.env.local` file already set up:
```env
NEXT_PUBLIC_API_BASE_URL=http://localhost:8000/api
NEXT_PUBLIC_USE_MOCK=true
```
*(Keep `NEXT_PUBLIC_USE_MOCK=true` to utilize the built-in mock responses.)*

### 3. Start Development Server

```bash
npm run dev
```
Navigate to `http://localhost:3000` in your browser.

---

## 🔑 Demo Credentials

Since the application is running in mock mode, use the following credentials to explore the different dashboards:

**Teacher Account:**
- **Email:** `teacher@school.edu`
- **Password:** `password123`

**Principal Account:**
- **Email:** `principal@school.edu`
- **Password:** `password123`

---

## ✨ Features Implemented

1. **Teacher Panel:**
   - **Upload:** Drag-and-drop file support with preview, Zod validation (checking file type and 10MB limit), and animated progress bars.
   - **My Content:** Sortable and **Paginated** tables (5 items/page).
   - **Scheduling Status:** Live indicators for **Scheduled**, **Active**, or **Expired** content based on date ranges.
2. **Principal Panel:**
   - **Moderation:** Dedicated tabs to view *Pending* content and *All* content. Modal-driven approval and rejection forms (requiring a typed rejection reason).
   - **Global Search:** Search by Title, Subject, or Teacher across all content.
3. **Public Live Broadcaster:**
   - Automatically polls the backend every 10 seconds for newly approved content.
   - Reads the `rotationDuration` property to automatically loop through live slides using `Framer Motion` AnimatePresence.
4. **Core UI/UX (Bonus Features):**
   - **Performance:** Optimized rendering with TanStack Query and Memoization.
   - **Design:** Clean, professional Dark Mode UI built following strict `shadcn/ui` design principles and color tokens (zinc/slate).
   - **Feedback:** Skeleton loaders for data fetching and real-time toast notifications for all actions.
