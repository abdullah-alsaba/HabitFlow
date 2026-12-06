"use client";

import { useEffect, useState } from "react";
import { Calendar, ChevronDown } from "lucide-react";

const FREQUENCY_OPTIONS = ["Daily", "Weekdays", "Weekends", "Weekly"];

function getLocalDateString() {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");
  return `${year}-${month}-${day}`;
}

export default function HabitForm({ onAddHabit, inputRef }) {
  const [habitName, setHabitName] = useState("");
  const [frequency, setFrequency] = useState("Daily");
  const [startDate, setStartDate] = useState("");
  const [hasInteractedName, setHasInteractedName] = useState(false);

  useEffect(() => {
    setStartDate((prev) => prev || getLocalDateString());
  }, []);

  const trimmedName = habitName.trim();
  const isNameValid = trimmedName.length > 0;
  const isFormValid = isNameValid && Boolean(startDate);
  const showNameError = hasInteractedName && !isNameValid;

  const handleNameChange = (e) => {
    setHabitName(e.target.value);
    if (!hasInteractedName && e.target.value.length > 0) {
      setHasInteractedName(true);
    }
  };

  const handleNameBlur = () => {
    setHasInteractedName(true);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    setHasInteractedName(true);

    if (!isFormValid) {
      return;
    }

    if (typeof onAddHabit === "function") {
      onAddHabit({
        name: trimmedName,
        frequency,
        startDate,
      });
    }

    // Reset form cleanly after valid submission
    setHabitName("");
    setFrequency("Daily");
    setStartDate(getLocalDateString());
    setHasInteractedName(false);
  };

  return (
    <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-5 sm:p-6 transition-colors duration-200">
      <h2
        id="create-habit-heading"
        className="text-xl font-bold tracking-tight text-[var(--text-primary)]"
      >
        Create New Habit
      </h2>
      <p className="hidden sm:block mt-1 text-[13px] text-[var(--text-secondary)]">
        Define a clear cue and cadence to stay consistent.
      </p>

      <form
        onSubmit={handleSubmit}
        aria-labelledby="create-habit-heading"
        noValidate
        className="mt-4 sm:mt-5 space-y-4"
      >
        {/* Habit Name */}
        <div>
          <label
            htmlFor="habit-name-input"
            className="block text-[13px] font-medium text-[var(--text-primary)] mb-1.5"
          >
            Habit Name
          </label>
          <input
            ref={inputRef}
            id="habit-name-input"
            name="habitName"
            type="text"
            value={habitName}
            onChange={handleNameChange}
            onBlur={handleNameBlur}
            placeholder="e.g., Meditate for 10 mins"
            required
            aria-invalid={showNameError ? "true" : "false"}
            aria-describedby={showNameError ? "habit-name-error" : undefined}
            className={`w-full rounded-xl border bg-[var(--bg-surface)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] placeholder:text-[var(--text-muted)] transition-colors ${
              showNameError
                ? "border-red-600 dark:border-red-500 focus:outline-none focus:ring-2 focus:ring-red-500/20"
                : "border-[var(--border-subtle)] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-indigo-500/20"
            }`}
          />
          {showNameError && (
            <p
              id="habit-name-error"
              role="alert"
              className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
            >
              Habit name is required
            </p>
          )}
        </div>

        {/* Target Frequency & Start Date:
            - Mobile: side-by-side 2 columns
            - Desktop: stacked vertically */}
        <div className="grid grid-cols-2 gap-3 lg:grid-cols-1 lg:gap-4">
          {/* Target Frequency */}
          <div>
            <label
              htmlFor="habit-frequency-select"
              className="block text-[13px] font-medium text-[var(--text-primary)] mb-1.5"
            >
              Target Frequency
            </label>
            <div className="relative">
              <select
                id="habit-frequency-select"
                name="frequency"
                value={frequency}
                onChange={(e) => setFrequency(e.target.value)}
                className="w-full appearance-none rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] pl-3.5 pr-9 py-2.5 text-base sm:text-sm text-[var(--text-primary)] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors cursor-pointer"
              >
                {FREQUENCY_OPTIONS.map((option) => (
                  <option key={option} value={option}>
                    {option}
                  </option>
                ))}
              </select>
              <ChevronDown
                className="pointer-events-none absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-[var(--text-secondary)]"
                aria-hidden="true"
              />
            </div>
          </div>

          {/* Start Date */}
          <div>
            <label
              htmlFor="habit-start-date"
              className="block text-[13px] font-medium text-[var(--text-primary)] mb-1.5"
            >
              Start Date
            </label>
            <div className="relative">
              <input
                id="habit-start-date"
                name="startDate"
                type="date"
                value={startDate}
                onChange={(e) => setStartDate(e.target.value)}
                required
                className="w-full rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-3.5 py-2.5 text-base sm:text-sm text-[var(--text-primary)] focus:border-[#4F46E5] focus:outline-none focus:ring-2 focus:ring-indigo-500/20 transition-colors"
              />
              <Calendar
                className="pointer-events-none hidden sm:block lg:hidden w-4 h-4 text-[var(--text-secondary)] absolute right-3 top-1/2 -translate-y-1/2"
                aria-hidden="true"
              />
            </div>
          </div>
        </div>

        {/* Submit Button */}
        <button
          type="submit"
          disabled={!isFormValid}
          className="w-full mt-1 rounded-xl bg-[#4F46E5] hover:bg-[#4338CA] text-white font-semibold text-sm py-2.5 px-4 shadow-xs transition-all cursor-pointer disabled:bg-[#4F46E5]/55 dark:disabled:bg-indigo-500/40 disabled:cursor-not-allowed disabled:shadow-none"
        >
          Add Habit
        </button>
      </form>
    </div>
  );
}
