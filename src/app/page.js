"use client";

import { useEffect, useRef, useState } from "react";
import Navbar from "@/components/Navbar";
import DashboardStats from "@/components/DashboardStats";
import HabitForm from "@/components/HabitForm";
import HabitList from "@/components/HabitList";

const INITIAL_DEMO_HABITS = [
  { id: "demo-1", name: "Drink 2L Water", completed: true, streak: 12 },
  { id: "demo-2", name: "Read 10 Pages", completed: false, streak: 7 },
  { id: "demo-3", name: "Morning Walk 20m", completed: false, streak: 5 },
  { id: "demo-4", name: "Journal 3 Gratitudes", completed: true, streak: 9 },
  { id: "demo-5", name: "Stretch 10 Mins", completed: true, streak: 4 },
];

const THEME_STORAGE_KEY = "color-scheme";

function getStoredTheme() {
  try {
    const value = localStorage.getItem(THEME_STORAGE_KEY);
    return value === "light" || value === "dark" ? value : null;
  } catch {
    return null;
  }
}

function applyThemeToDocument(metaContent, darkActive) {
  const meta = document.querySelector('meta[name="color-scheme"]');
  if (meta) {
    meta.setAttribute("content", metaContent);
  }
  document.documentElement.classList.toggle("dark", darkActive);
}

export default function Home() {
  const [habits, setHabits] = useState(INITIAL_DEMO_HABITS);
  const [isDemoMode, setIsDemoMode] = useState(true);
  const [isDark, setIsDark] = useState(false);

  const habitInputRef = useRef(null);

  // Sync theme state with stored preference, OS preference, and cross-tab updates
  useEffect(() => {
    const mediaQuery = window.matchMedia("(prefers-color-scheme: dark)");

    const syncTheme = () => {
      const stored = getStoredTheme();
      const resolvedDark = stored ? stored === "dark" : mediaQuery.matches;
      applyThemeToDocument(stored ?? "light dark", resolvedDark);
      setIsDark(resolvedDark);
    };

    syncTheme();

    const handleMediaChange = (event) => {
      // Only follow OS changes when no explicit override is persisted
      if (!getStoredTheme()) {
        applyThemeToDocument("light dark", event.matches);
        setIsDark(event.matches);
      }
    };

    const handleStorageChange = (event) => {
      if (event.key === THEME_STORAGE_KEY || event.key === null) {
        syncTheme();
      }
    };

    mediaQuery.addEventListener("change", handleMediaChange);
    window.addEventListener("storage", handleStorageChange);

    return () => {
      mediaQuery.removeEventListener("change", handleMediaChange);
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  const handleToggleTheme = () => {
    const targetDark = !isDark;
    const targetScheme = targetDark ? "dark" : "light";
    const systemDark = window.matchMedia(
      "(prefers-color-scheme: dark)"
    ).matches;

    try {
      if (targetDark === systemDark) {
        localStorage.removeItem(THEME_STORAGE_KEY);
        applyThemeToDocument("light dark", targetDark);
      } else {
        localStorage.setItem(THEME_STORAGE_KEY, targetScheme);
        applyThemeToDocument(targetScheme, targetDark);
      }
    } catch {
      applyThemeToDocument(targetScheme, targetDark);
    }

    setIsDark(targetDark);
  };

  // Add a new habit; if demo data is still present, clear all demo habits first
  const handleAddHabit = ({ name, frequency, startDate }) => {
    const newHabit = {
      id:
        typeof crypto !== "undefined" && typeof crypto.randomUUID === "function"
          ? crypto.randomUUID()
          : `habit-${Date.now()}`,
      name,
      frequency,
      startDate,
      completed: false,
      streak: 0,
    };

    if (isDemoMode) {
      setHabits([newHabit]);
      setIsDemoMode(false);
    } else {
      setHabits((prev) => [newHabit, ...prev]);
    }
  };

  // Toggle completion status & update habit streak
  const handleToggleHabit = (id) => {
    setHabits((prev) =>
      prev.map((habit) => {
        if (habit.id !== id) return habit;
        const nextCompleted = !habit.completed;
        return {
          ...habit,
          completed: nextCompleted,
          streak: nextCompleted
            ? habit.streak + 1
            : Math.max(0, habit.streak - 1),
        };
      })
    );
  };

  // Delete a single habit
  const handleDeleteHabit = (id) => {
    setHabits((prev) => prev.filter((habit) => habit.id !== id));
  };

  // Focus the Habit Name input when clicking "+ Add Habit" in the list header
  const handleFocusForm = () => {
    const input = habitInputRef.current;
    if (!input) return;
    input.scrollIntoView({ behavior: "smooth", block: "center" });
    input.focus({ preventScroll: true });
  };

  const totalCount = habits.length;
  const completedCount = habits.filter((habit) => habit.completed).length;
  const currentStreak = isDemoMode
    ? 5
    : habits.reduce((max, habit) => Math.max(max, habit.streak), 0);

  return (
    <div className="min-h-screen flex flex-col bg-[var(--bg-page)] text-[var(--text-primary)]">
      {/* Top Navigation */}
      <Navbar isDark={isDark} onToggleTheme={handleToggleTheme} />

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

        {/* Dashboard Stats */}
        <section aria-label="Dashboard statistics" className="mb-8">
          <DashboardStats
            completedCount={completedCount}
            totalCount={totalCount}
            currentStreak={currentStreak}
          />
        </section>

        {/* Main Responsive Grid:
            - Mobile: Form (order-1) -> Habit List (order-2)
            - Desktop: Habit List (left column) | Form (right column) */}
        <div className="grid grid-cols-1 gap-7 lg:grid-cols-[minmax(0,1fr)_380px] lg:items-start">
          {/* Create New Habit Form */}
          <section
            aria-label="Create new habit"
            className="order-1 lg:order-none lg:col-start-2 lg:row-start-1"
          >
            <HabitForm onAddHabit={handleAddHabit} inputRef={habitInputRef} />
          </section>

          {/* Habit List & Filters */}
          <section
            aria-label="Your habits"
            className="order-2 lg:order-none lg:col-start-1 lg:row-start-1"
          >
            <HabitList
              habits={habits}
              onToggleHabit={handleToggleHabit}
              onDeleteHabit={handleDeleteHabit}
              onAddClick={handleFocusForm}
            />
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
