export function StatCard({ label, children, footer }) {
  return (
    <div className="card p-6 flex flex-col justify-between min-h-[172px]">
      <div className="flex items-center justify-between">
        <div className="text-[11px] uppercase tracking-[0.12em] text-ink-3 font-medium">
          {label}
        </div>
      </div>
      <div className="mt-4">{children}</div>
      {footer && (
        <div className="mt-5 text-[12.5px] text-ink-3 leading-snug">{footer}</div>
      )}
    </div>
  );
}
