import Navbar from "@/components/Navbar";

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
          <div className="rounded-2xl border border-dashed border-[var(--border-dashed)] bg-[var(--bg-surface)]/60 p-6 text-center text-sm text-[var(--text-muted)]">
            Dashboard Stats section — coming in Section 2
          </div>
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
            <div className="rounded-2xl border border-dashed border-[var(--border-dashed)] bg-[var(--bg-surface)]/60 p-6 text-center text-sm text-[var(--text-muted)]">
              Create New Habit form — coming in Section 3
            </div>
          </section>

          {/* Section 4: Habit List & Filters */}
          <section
            aria-label="Your habits"
            className="order-2 lg:order-none lg:col-start-1 lg:row-start-1"
          >
            <div className="rounded-2xl border border-dashed border-[var(--border-dashed)] bg-[var(--bg-surface)]/60 p-6 text-center text-sm text-[var(--text-muted)]">
              Habit List &amp; Cards — coming in Section 4
            </div>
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
