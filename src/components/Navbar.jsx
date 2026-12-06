"use client";

import { Moon, Sun } from "lucide-react";

export default function Navbar({ isDark = false, onToggleTheme }) {
  return (
    <header className="sticky top-0 z-30 w-full bg-[var(--bg-surface)]/95 backdrop-blur-sm border-b border-[var(--border-subtle)] transition-colors duration-200">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        {/* Brand Logo */}
        <a
          href="#"
          className="flex items-center gap-2.5 rounded-lg py-1 pr-2 transition-opacity hover:opacity-90"
        >
          <span
            className="w-8 h-8 rounded-[10px] bg-[#4F46E5] flex items-center justify-center shadow-xs shrink-0"
            aria-hidden="true"
          >
            <svg
              viewBox="0 0 24 24"
              className="w-5 h-5 text-white"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M6.5 12.5L10.2 16.2L17.8 8.2"
                stroke="currentColor"
                strokeWidth="2.6"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <circle cx="18.2" cy="17.2" r="1.5" fill="currentColor" />
            </svg>
          </span>
          <span className="text-[19px] font-bold tracking-tight text-[var(--text-primary)]">
            HabitFlow
          </span>
        </a>

        {/* Right Controls: Theme Toggle & Profile Avatar */}
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleTheme}
            aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
            aria-pressed={isDark}
            className="w-9 h-9 rounded-full bg-[var(--bg-subtle)] hover:bg-[var(--bg-subtle-hover)] border border-[var(--border-subtle)] flex items-center justify-center text-[var(--text-secondary)] hover:text-[var(--text-primary)] transition-colors cursor-pointer"
          >
            {isDark ? (
              <Sun className="w-[18px] h-[18px]" aria-hidden="true" />
            ) : (
              <Moon className="w-[18px] h-[18px]" aria-hidden="true" />
            )}
          </button>

          <div
            role="img"
            aria-label="User profile avatar"
            className="w-9 h-9 rounded-full overflow-hidden border border-[var(--border-subtle)] bg-gradient-to-br from-indigo-100 to-slate-200 dark:from-indigo-950 dark:to-slate-800 flex items-center justify-center shrink-0 shadow-xs"
          >
            <svg
              viewBox="0 0 36 36"
              className="w-full h-full"
              aria-hidden="true"
            >
              <circle cx="18" cy="14" r="6" fill="#6366F1" fillOpacity="0.85" />
              <path
                d="M7 32c0-5.8 4.9-10 11-10s11 4.2 11 10"
                fill="#4F46E5"
                fillOpacity="0.75"
              />
            </svg>
          </div>
        </div>
      </div>
    </header>
  );
}
