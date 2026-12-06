# HabitFlow

A modern, responsive daily habit tracker built with Next.js (App Router), React, and Tailwind CSS to help you stay consistent, monitor daily completion rates, and build lasting streaks.

## 🌐 Live Demo

**[View Live Application](https://habitflow-kappa-sable.vercel.app/)**

## ✨ Features

- 📊 **Dynamic Dashboard** — Real-time summary cards for *Today's Progress*, *Current Streak*, and *Total Habits*, paired with an animated daily completion rate progress bar.
- ✅ **Interactive Habit Cards** — Toggle completion with instant strikethrough styling, emerald checkmarks, streak counters, and one-click deletion, plus `All`, `Pending`, and `Completed` filters.
- 🧠 **Smart Demo-to-Live State Management** — Starts with 5 predefined demo habits so you can explore the UI right away; creating your first habit automatically clears all demo data and transitions cleanly to your personal habit list.
- 🛡️ **Strict Form Validation** — Client-side validation on the *Create New Habit* form with accessible error states, clear feedback when *Habit Name* is empty, and automatic submit button disabling until valid.
- 🌗 **Dark / Light Mode** — System-aware theme detection with a manual toggle in the navbar, persisted across reloads and synchronized across browser tabs without flash of unstyled content.
- 📱 **Fully Responsive Layout** — Two-column workspace on desktop (habit list on the left, creation form on the right) and an optimized vertical stack on mobile (`Stats → Form → Habit List`).

## 🛠️ Tech Stack

- **Framework:** [Next.js](https://nextjs.org/) (App Router)
- **Library:** [React](https://react.dev/) (`useState`, `useEffect`, `useRef`)
- **Styling:** [Tailwind CSS](https://tailwindcss.com/)
- **Icons:** [Lucide React](https://lucide.dev/)

## 🚀 Getting Started

Follow these steps to run HabitFlow locally:

1. **Clone the repository**

```bash
git clone https://github.com/abdullah-alsaba/HabitFlow.git
cd HabitFlow/habitflow
```

2. **Install dependencies**

```bash
npm install
```

3. **Run the development server**

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to view the application.

## 📁 Project Structure

```text
habitflow/
├── public/
│   └── habit-flow-logo.jpeg
├── src/
│   ├── app/
│   │   ├── globals.css
│   │   ├── icon.jpeg
│   │   ├── layout.js
│   │   └── page.js
│   └── components/
│       ├── DashboardStats.jsx
│       ├── EmptyState.jsx
│       ├── HabitCard.jsx
│       ├── HabitForm.jsx
│       ├── HabitList.jsx
│       └── Navbar.jsx
├── next.config.mjs
└── package.json
```

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

---

Built with consistency by **[Your Name]**.
