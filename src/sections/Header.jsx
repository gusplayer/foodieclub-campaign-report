export function Header() {
  return (
    <header className="flex items-start justify-between gap-6 mb-10">
      <div>
        <div className="flex items-center gap-3">
          <div className="text-[11px] uppercase tracking-[0.14em] text-ink-3 font-medium">
            OGTool · Campaign Report
          </div>
        </div>
        <h1 className="mt-2 text-[30px] leading-[1.15] font-semibold tracking-[-0.02em] text-ink">
          FoodieClub — Campaign Report
        </h1>
        <p className="mt-1.5 text-[14px] text-ink-3">
          Week 1 of 4 &nbsp;·&nbsp; Pilot Campaign &nbsp;·&nbsp; California subreddits
        </p>
      </div>

      <div className="flex flex-col items-end gap-2 shrink-0 pt-1">
        <span className="inline-flex items-center gap-2 rounded-full border hairline bg-surface px-2.5 py-1 text-[12px] text-ink-2">
          <span className="relative inline-flex h-1.5 w-1.5">
            <span
              className="absolute inline-flex h-full w-full rounded-full pulse-dot"
              style={{ color: 'var(--pos)', background: 'var(--pos)' }}
            />
          </span>
          On track
        </span>
        <div className="mono text-[11px] text-ink-4">Report · Apr 20, 2026</div>
      </div>
    </header>
  );
}
