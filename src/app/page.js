import Navbar from "@/components/Navbar";
import DashboardStats from "@/components/DashboardStats";
import HabitForm from "@/components/HabitForm";
import HabitList from "@/components/HabitList";

const DEMO_HABITS = [
  { id: "demo-1", name: "Drink 2L Water", completed: true, streak: 12 },
  { id: "demo-2", name: "Read 10 Pages", completed: false, streak: 7 },
  { id: "demo-3", name: "Morning Walk 20m", completed: false, streak: 5 },
  { id: "demo-4", name: "Journal 3 Gratitudes", completed: true, streak: 9 },
  { id: "demo-5", name: "Stretch 10 Mins", completed: true, streak: 4 },
];

export default function Home() {
  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Navigation */}
      <Navbar />

      {/* Main Content Container */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 pt-7 pb-12 sm:pt-9">
        {/* Greeting Header */}
        <header className="mb-7">
          <h1 className="text-[28px] sm:text-[32px] font-bold tracking-tight leading-[1.2] text-[var(--text-primary)]">
            Good morning! Let&apos;s build your streak.
          </h1>
          <p className="mt-1.5 text-sm sm:text-[15px] text-[var(--text-secondary)]">
            Stay consistent with your daily routines and keep your momentum
            alive.
          </p>
        </header>

        {/* Section 2: Dashboard Stats (Summary cards & progress bar) */}
        <section aria-label="Dashboard statistics" className="mb-8">
          <DashboardStats completedCount={3} totalCount={5} currentStreak={5} />
        </section>

        {/* Main Responsive Grid:
            - Mobile: Form (order-1) -> Habit List (order-2)
            - Desktop: Habit List (left column) | Form (right column) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          {/* Section 3: Create New Habit Form */}
          <section
            aria-label="Create new habit"
            className="order-1 lg:order-none lg:col-start-2 lg:row-start-1"
          >
            <HabitForm />
          </section>

          {/* Section 4: Habit List & Filters */}
          <section
            aria-label="Your habits"
            className="order-2 lg:order-none lg:col-start-1 lg:row-start-1"
          >
            <HabitList habits={DEMO_HABITS} />
          </section>
        </div>
      </main>

      {/* Footer */}
      <footer className="mt-auto border-t border-[var(--border-subtle)] bg-[var(--bg-surface)]/50 py-6">
        <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-xs text-[var(--text-muted)]">
          &copy; 2024 HabitFlow. Built for consistency.
        </div>
      </footer>
    </div>
  );
}
