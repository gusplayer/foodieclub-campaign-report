export function SentimentBar({ data, total, basis, label, dim }) {
  return (
    <div className={dim ? 'opacity-90' : ''}>
      <div className="flex items-baseline justify-between mb-3">
        <div>
          <div className="text-[13px] font-medium text-ink">{label}</div>
          <div className="text-[12px] text-ink-3 mt-0.5">{basis}</div>
        </div>
        <div className="mono text-[11px] text-ink-4">n={total}</div>
      </div>
      <div className="flex h-2 w-full overflow-hidden rounded-full hairline border bg-white">
        {data.map((d, i) => (
          <div key={i} style={{ width: `${d.v}%`, background: d.color }} />
        ))}
      </div>
      <div className="mt-3 grid grid-cols-3 gap-3">
        {data.map((d, i) => (
          <div key={i} className="flex items-center gap-2">
            <span
              className="inline-block h-2 w-2 rounded-sm"
              style={{ background: d.color }}
            />
            <span className="text-[12px] text-ink-2">{d.k}</span>
            <span className="mono ml-auto text-[12px] text-ink tnum">{d.v}%</span>
          </div>
        ))}
      </div>
    </div>
  );
}
