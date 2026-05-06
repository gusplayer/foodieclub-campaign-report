import { ArrowUpRight, ArrowDownRight } from 'lucide-react';

export function Delta({ value, unit = 'pp' }) {
  const pos = value >= 0;
  const Arrow = pos ? ArrowUpRight : ArrowDownRight;
  return (
    <span
      className="inline-flex items-center gap-1 text-[12px] font-medium tnum"
      style={{ color: pos ? 'var(--pos)' : 'var(--neg)' }}
    >
      <Arrow size={12} strokeWidth={2.25} />
      {pos ? '+' : ''}
      {value}
      {unit}
    </span>
  );
}
