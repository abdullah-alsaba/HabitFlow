import { CheckCircle2, Flame, List } from "lucide-react";

export default function DashboardStats({
  completedCount = 0,
  totalCount = 0,
  currentStreak = 0,
}) {
  const completionRate =
    totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  const streakLabel =
    currentStreak === 1 ? "1 Day" : `${currentStreak} Days`;

  return (
    <div className="space-y-4">
      {/* Top 3 Summary Cards */}
      <div className="grid grid-cols-3 gap-2.5 sm:gap-5">
        {/* Card 1: Today's Progress */}
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-3.5 sm:p-5 transition-colors duration-200">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] truncate">
              <span className="sm:hidden">Progress</span>
              <span className="hidden sm:inline">Today&apos;s Progress</span>
            </span>
            <CheckCircle2
              className="hidden sm:block w-[18px] h-[18px] text-[#4F46E5] dark:text-indigo-400 shrink-0"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 sm:mt-3 text-lg sm:text-[22px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
            {completedCount}/{totalCount}
            <span className="hidden sm:inline font-bold"> completed</span>
          </p>
        </div>

        {/* Card 2: Current Streak */}
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-3.5 sm:p-5 transition-colors duration-200">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] truncate">
              <span className="sm:hidden">Streak</span>
              <span className="hidden sm:inline">Current Streak</span>
            </span>
            <Flame
              className="hidden sm:block w-[18px] h-[18px] text-amber-500 shrink-0"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 sm:mt-3 text-lg sm:text-[22px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums whitespace-nowrap">
            <span aria-hidden="true" className="mr-1">
              🔥
            </span>
            {streakLabel}
          </p>
        </div>

        {/* Card 3: Total Habits */}
        <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] p-3.5 sm:p-5 transition-colors duration-200">
          <div className="flex items-center justify-between gap-2">
            <span className="text-xs sm:text-[13px] font-medium text-[var(--text-secondary)] truncate">
              <span className="sm:hidden">Total</span>
              <span className="hidden sm:inline">Total Habits</span>
            </span>
            <List
              className="hidden sm:block w-[18px] h-[18px] text-[var(--text-secondary)] shrink-0"
              aria-hidden="true"
            />
          </div>
          <p className="mt-2 sm:mt-3 text-lg sm:text-[22px] font-bold tracking-tight text-[var(--text-primary)] tabular-nums">
            {totalCount}
          </p>
        </div>
      </div>

      {/* Daily Completion Progress Bar Card */}
      <div className="bg-[var(--bg-surface)] rounded-2xl border border-[var(--border-subtle)] shadow-[var(--shadow-card)] px-4 py-3.5 sm:px-5 sm:py-4 transition-colors duration-200">
        <div className="flex items-center justify-between mb-2.5">
          <span
            id="daily-completion-label"
            className="text-xs sm:text-[13px] font-medium text-[var(--text-secondary)]"
          >
            <span className="sm:hidden">Daily completion</span>
            <span className="hidden sm:inline">Daily completion rate</span>
          </span>
          <span className="text-xs sm:text-[13px] font-semibold text-[#4F46E5] dark:text-indigo-400 tabular-nums">
            {completionRate}%
          </span>
        </div>

        <div
          role="progressbar"
          aria-labelledby="daily-completion-label"
          aria-valuenow={completionRate}
          aria-valuemin={0}
          aria-valuemax={100}
          className="h-2 w-full rounded-full bg-[var(--bg-subtle)] overflow-hidden"
        >
          <div
            className="h-full rounded-full bg-[#4F46E5] dark:bg-indigo-500 transition-all duration-300 ease-out"
            style={{ width: `${completionRate}%` }}
          />
        </div>
      </div>
    </div>
  );
}
