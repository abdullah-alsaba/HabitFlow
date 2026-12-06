"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import HabitCard from "@/components/HabitCard";
import EmptyState from "@/components/EmptyState";

const FILTER_TABS = [
  { id: "all", label: "All" },
  { id: "pending", label: "Pending" },
  { id: "completed", label: "Completed" },
];

export default function HabitList({
  habits = [],
  onToggleHabit,
  onDeleteHabit,
  onAddClick,
}) {
  const [activeFilter, setActiveFilter] = useState("all");

  const filteredHabits = habits.filter((habit) => {
    if (activeFilter === "pending") return !habit.completed;
    if (activeFilter === "completed") return habit.completed;
    return true;
  });

  return (
    <div>
      {/* Section Header */}
      <div className="flex items-center justify-between gap-4 mb-4">
        <h2 className="text-xl font-bold tracking-tight text-[var(--text-primary)]">
          Your Habits
        </h2>

        <button
          type="button"
          onClick={onAddClick}
          className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-full bg-[var(--brand-soft)] text-[#4F46E5] dark:text-indigo-300 hover:bg-indigo-100 dark:hover:bg-indigo-950/60 text-xs sm:text-[13px] font-semibold transition-colors cursor-pointer"
        >
          <Plus className="w-3.5 h-3.5 stroke-[2.5]" aria-hidden="true" />
          Add Habit
        </button>
      </div>

      {/* Filter Tabs */}
      <div
        role="group"
        aria-label="Filter habits"
        className="grid grid-cols-3 sm:inline-flex w-full sm:w-auto p-1 rounded-xl bg-[var(--bg-subtle)] border border-[var(--border-subtle)]/70 mb-4"
      >
        {FILTER_TABS.map((tab) => {
          const isActive = activeFilter === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => setActiveFilter(tab.id)}
              aria-pressed={isActive}
              className={`px-4 py-1.5 rounded-lg text-xs sm:text-[13px] font-medium transition-all cursor-pointer ${
                isActive
                  ? "bg-[#4F46E5] text-white shadow-xs"
                  : "text-[var(--text-secondary)] hover:text-[var(--text-primary)]"
              }`}
            >
              {tab.label}
            </button>
          );
        })}
      </div>

      {/* Habit Cards List or Empty State */}
      {filteredHabits.length > 0 ? (
        <ul className="space-y-3" aria-label="Habits list">
          {filteredHabits.map((habit) => (
            <HabitCard
              key={habit.id}
              habit={habit}
              onToggle={onToggleHabit}
              onDelete={onDeleteHabit}
            />
          ))}
        </ul>
      ) : (
        <EmptyState activeFilter={habits.length === 0 ? "all" : activeFilter} />
      )}
    </div>
  );
}
