"use client";

import { Check, Flame, Trash2 } from "lucide-react";

export default function HabitCard({ habit, onToggle, onDelete }) {
  const checkboxId = `habit-toggle-${habit.id}`;

  return (
    <li className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] px-4 py-3.5 sm:px-5 sm:py-4 flex items-center justify-between gap-3 transition-all duration-200 hover:border-slate-300 dark:hover:border-slate-600">
      <div className="flex items-center gap-3.5 min-w-0 flex-1">
        {/* Accessible Custom Checkbox */}
        <label
          htmlFor={checkboxId}
          className="relative flex items-center justify-center w-6 h-6 shrink-0 cursor-pointer"
        >
          <input
            id={checkboxId}
            type="checkbox"
            checked={habit.completed}
            onChange={() => onToggle?.(habit.id)}
            aria-label={`Mark "${habit.name}" as ${
              habit.completed ? "pending" : "completed"
            }`}
            className="peer sr-only"
          />
          <span
            aria-hidden="true"
            className={`w-6 h-6 rounded-full border-2 flex items-center justify-center transition-all duration-200 peer-focus-visible:outline-2 peer-focus-visible:outline-offset-2 peer-focus-visible:outline-[#4F46E5] ${
              habit.completed
                ? "bg-[#10B981] border-[#10B981] text-white"
                : "bg-transparent border-slate-300 dark:border-slate-600 hover:border-[#4F46E5]"
            }`}
          >
            {habit.completed && (
              <Check className="w-3.5 h-3.5 stroke-[3]" aria-hidden="true" />
            )}
          </span>
        </label>

        {/* Habit Title + Streak Badge */}
        <div className="flex items-center gap-2.5 min-w-0 flex-wrap sm:flex-nowrap">
          <span
            className={`text-sm sm:text-[15px] font-medium truncate transition-colors ${
              habit.completed
                ? "line-through text-[var(--text-secondary)]"
                : "text-[var(--text-primary)]"
            }`}
          >
            {habit.name}
          </span>

          <span
            className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full bg-amber-100/90 dark:bg-amber-500/15 text-amber-800 dark:text-amber-300 text-xs font-semibold shrink-0 tabular-nums"
            aria-label={`${habit.streak} day streak`}
          >
            <Flame
              className="w-3 h-3 fill-amber-500 text-amber-600 dark:text-amber-400"
              aria-hidden="true"
            />
            {habit.streak}
          </span>
        </div>
      </div>

      {/* Delete Button */}
      <button
        type="button"
        onClick={() => onDelete?.(habit.id)}
        aria-label={`Delete ${habit.name}`}
        className="w-8 h-8 rounded-lg flex items-center justify-center text-[var(--text-muted)] hover:text-red-600 dark:hover:text-red-400 hover:bg-red-50 dark:hover:bg-red-950/40 transition-colors cursor-pointer shrink-0"
      >
        <Trash2 className="w-4 h-4" aria-hidden="true" />
      </button>
    </li>
  );
}
