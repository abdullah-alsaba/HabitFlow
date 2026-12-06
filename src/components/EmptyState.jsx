export default function EmptyState({ activeFilter = "all" }) {
  const isFiltered = activeFilter !== "all";

  const title = isFiltered
    ? activeFilter === "completed"
      ? "No completed habits yet"
      : "No pending habits"
    : "No habits yet";

  return (
    <div className="rounded-2xl border border-dashed border-[var(--border-dashed)] bg-[var(--bg-surface)]/75 p-6 sm:p-7 transition-colors duration-200">
      <div className="flex flex-col items-center text-center lg:flex-row lg:items-center lg:text-left gap-5">
        {/* Clipboard Illustration */}
        <div
          aria-hidden="true"
          className="w-32 h-24 lg:w-28 lg:h-20 rounded-xl bg-slate-200/75 dark:bg-slate-800/80 flex items-center justify-center shrink-0 overflow-hidden"
        >
          <svg
            viewBox="0 0 96 72"
            className="w-24 h-18"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            {/* Subtle base surface */}
            <rect
              x="0"
              y="46"
              width="96"
              height="26"
              className="fill-slate-300/60 dark:fill-slate-700/60"
            />
            {/* Clipboard card */}
            <rect
              x="31"
              y="14"
              width="34"
              height="44"
              rx="4"
              className="fill-white dark:fill-slate-900 stroke-slate-300 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            {/* Clip */}
            <rect
              x="41"
              y="10"
              width="14"
              height="7"
              rx="2.5"
              className="fill-slate-400 dark:fill-slate-500"
            />
            {/* Checklist rows */}
            <circle
              cx="39"
              cy="28"
              r="2.5"
              className="stroke-slate-300 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            <rect
              x="45"
              y="26.5"
              width="13"
              height="3"
              rx="1.5"
              className="fill-slate-200 dark:fill-slate-700"
            />
            <circle
              cx="39"
              cy="37"
              r="2.5"
              className="stroke-slate-300 dark:stroke-slate-600"
              strokeWidth="1.5"
            />
            <rect
              x="45"
              y="35.5"
              width="11"
              height="3"
              rx="1.5"
              className="fill-slate-200 dark:fill-slate-700"
            />
            <circle cx="39" cy="46" r="2.5" className="fill-emerald-500" />
            <rect
              x="45"
              y="44.5"
              width="14"
              height="3"
              rx="1.5"
              className="fill-emerald-200 dark:fill-emerald-800/70"
            />
          </svg>
        </div>

        {/* Copy */}
        <div className="min-w-0">
          <h3 className="text-base font-bold text-[var(--text-primary)]">
            {title}
          </h3>
          <p className="mt-1 text-xs sm:text-[13px] leading-relaxed text-[var(--text-secondary)]">
            {isFiltered ? (
              activeFilter === "completed" ? (
                "Check off a habit to see your completed wins here."
              ) : (
                "All caught up! Every habit on your list is completed."
              )
            ) : (
              <>
                <span className="hidden lg:inline">
                  Start small—add your first daily habit on the right to begin
                  building your streak.
                </span>
                <span className="lg:hidden">
                  Add your first daily habit above to start building your
                  streak.
                </span>
              </>
            )}
          </p>
        </div>
      </div>
    </div>
  );
}
