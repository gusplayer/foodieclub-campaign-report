import { ArrowRight, Sparkles } from 'lucide-react';
import { StatCard } from '../components/StatCard.jsx';
import { Delta } from '../components/Delta.jsx';

export function Summary() {
  return (
    <section className="grid grid-cols-3 gap-4 mb-10">
      <StatCard
        label="Sentiment shift"
        footer="Measured on positive share of mentions, pre- vs in-campaign."
      >
        <div className="flex items-baseline gap-2">
          <span className="mono text-[13px] text-ink-4 tnum">22%</span>
          <ArrowRight size={14} className="text-ink-4" />
          <span className="text-[32px] font-semibold tracking-[-0.02em] text-ink tnum">
            71%
          </span>
          <span className="text-[13px] text-ink-3 ml-0.5">positive</span>
        </div>
        <div className="mt-2">
          <Delta value={49} />
        </div>
      </StatCard>

      <StatCard label="Post performance" footer="Seeded thread · r/san_francisco · Apr 14">
        <div className="flex items-baseline gap-6">
          <div>
            <div className="text-[32px] font-semibold tracking-[-0.02em] text-ink tnum">
              127
            </div>
            <div className="text-[12px] text-ink-3 mt-0.5">upvotes</div>
          </div>
          <div className="self-stretch w-px divider mx-1" />
          <div>
            <div className="text-[32px] font-semibold tracking-[-0.02em] text-ink tnum">
              8.3<span className="text-[20px] text-ink-3">%</span>
            </div>
            <div className="text-[12px] text-ink-3 mt-0.5">engagement rate</div>
          </div>
        </div>
      </StatCard>

      <StatCard
        label="Organic lift"
        footer="Threads mentioning FoodieClub without paid seeding."
      >
        <div className="flex items-baseline gap-2">
          <span className="text-[32px] font-semibold tracking-[-0.02em] text-ink tnum">
            2
          </span>
          <span className="text-[13px] text-ink-3">new organic threads</span>
        </div>
        <div className="mt-2 flex items-center gap-2 text-[12px] text-ink-3">
          <Sparkles size={12} className="text-ink-4" />
          First week · no prior baseline
        </div>
      </StatCard>
    </section>
  );
}
