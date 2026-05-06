export function WhatsNext() {
  return (
    <div className="card p-7 col-span-2">
      <div className="flex items-baseline justify-between mb-5">
        <h2 className="text-[15px] font-semibold text-ink tracking-[-0.01em]">
          What&rsquo;s next
        </h2>
        <span className="mono text-[11px] text-ink-4">Weeks 2–4</span>
      </div>
      <ul className="space-y-4">
        <li className="flex gap-3">
          <span
            className="mt-1 h-1.5 w-1.5 rounded-full shrink-0"
            style={{ background: 'var(--ink)' }}
          />
          <div className="text-[13px] text-ink-2 leading-snug">
            <span className="text-ink font-medium">3 more posts</span> scheduled
            across California subreddits through Apr 29.
          </div>
        </li>
        <li className="flex gap-3">
          <span
            className="mt-1 h-1.5 w-1.5 rounded-full shrink-0"
            style={{ background: 'var(--ink)' }}
          />
          <div className="text-[13px] text-ink-2 leading-snug">
            Monitoring for{' '}
            <span className="text-ink font-medium">organic pickup</span> —
            already 2 threads this week.
          </div>
        </li>
        <li className="flex gap-3">
          <span
            className="mt-1 h-1.5 w-1.5 rounded-full shrink-0"
            style={{ background: 'var(--ink)' }}
          />
          <div className="text-[13px] text-ink-2 leading-snug">
            <span className="text-ink font-medium">End-of-month check-in</span>{' '}
            scheduled with key metrics.
          </div>
        </li>
      </ul>
    </div>
  );
}
