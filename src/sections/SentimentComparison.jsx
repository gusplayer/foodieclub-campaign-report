import { SentimentBar } from '../components/SentimentBar.jsx';
import { BEFORE, AFTER } from '../data/report.js';

export function SentimentComparison() {
  return (
    <section className="card p-8 mb-10">
      <div className="flex items-baseline justify-between mb-7">
        <div>
          <h2 className="text-[15px] font-semibold text-ink tracking-[-0.01em]">
            Sentiment comparison
          </h2>
          <p className="text-[12.5px] text-ink-3 mt-1">
            Positive share up 49pp in campaign content vs. 90-day baseline.
          </p>
        </div>
        <div className="flex items-center gap-4 text-[11.5px] text-ink-3">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: 'var(--pos)' }} />{' '}
            Positive
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: 'var(--neu)' }} />{' '}
            Neutral
          </span>
          <span className="inline-flex items-center gap-1.5">
            <span className="h-2 w-2 rounded-sm" style={{ background: 'var(--neg)' }} />{' '}
            Negative
          </span>
        </div>
      </div>

      <div className="grid grid-cols-2 gap-10">
        <SentimentBar
          data={BEFORE}
          total={147}
          label="Before campaign"
          basis="Last 90 days · 23 threads"
          dim
        />
        <SentimentBar
          data={AFTER}
          total={43}
          label="Week 1 campaign content"
          basis="Apr 14 – Apr 20"
        />
      </div>
    </section>
  );
}
