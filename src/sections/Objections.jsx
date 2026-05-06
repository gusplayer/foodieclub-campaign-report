import { OBJECTIONS } from '../data/report.js';

export function Objections() {
  return (
    <div className="card p-7 col-span-3">
      <div className="flex items-baseline justify-between mb-5">
        <h2 className="text-[15px] font-semibold text-ink tracking-[-0.01em]">
          Top objections addressed
        </h2>
        <span className="mono text-[11px] text-ink-4">9 comments total</span>
      </div>
      <ul className="divide-y hairline">
        {OBJECTIONS.map((o, i) => (
          <li
            key={i}
            className="py-3.5 first:pt-0 last:pb-0 flex items-baseline gap-4"
          >
            <span className="mono text-[11px] text-ink-4 tnum w-6">
              0{i + 1}
            </span>
            <div className="flex-1">
              <div className="text-[13.5px] text-ink font-medium">
                &ldquo;{o.q}&rdquo;
              </div>
              <div className="text-[12px] text-ink-3 mt-0.5">{o.note}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="mono tnum text-[13px] text-ink">{o.addressed}</div>
              <div className="text-[11px] text-ink-4">comments</div>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}
