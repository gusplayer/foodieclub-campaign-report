import { Calendar } from 'lucide-react';
import { POSTS } from '../data/report.js';

export function CampaignActivity() {
  return (
    <section className="mb-10">
      <div className="flex items-baseline justify-between mb-4 px-1">
        <h2 className="text-[15px] font-semibold text-ink tracking-[-0.01em]">
          Campaign activity
        </h2>
        <span className="mono text-[11px] text-ink-4">4 posts · 1 live · 3 scheduled</span>
      </div>
      <div className="card overflow-hidden">
        <table className="w-full text-[13px]">
          <thead>
            <tr className="text-[11px] uppercase tracking-[0.1em] text-ink-3 text-left">
              <th className="font-medium py-3 pl-6 pr-4 w-[34%]">Post</th>
              <th className="font-medium py-3 px-4">Subreddit</th>
              <th className="font-medium py-3 px-4">Status</th>
              <th className="font-medium py-3 px-4 text-right">Upvotes</th>
              <th className="font-medium py-3 px-4">Comments</th>
              <th className="font-medium py-3 px-4">Sentiment</th>
              <th className="font-medium py-3 pl-4 pr-6 text-right">Date</th>
            </tr>
          </thead>
          <tbody>
            {POSTS.map((p, i) => {
              const isLive = p.status === 'Live';
              return (
                <tr key={i} className="border-t hairline">
                  <td className="py-4 pl-6 pr-4">
                    <div
                      className={`${
                        isLive ? 'text-ink' : 'text-ink-4'
                      } font-medium leading-snug`}
                    >
                      {isLive ? p.title : <span className="text-ink-4">Scheduled post</span>}
                    </div>
                  </td>
                  <td className="py-4 px-4 mono text-[12.5px] text-ink-2">{p.sub}</td>
                  <td className="py-4 px-4">
                    {isLive ? (
                      <span
                        className="inline-flex items-center gap-1.5 rounded-full px-2 py-0.5 text-[11.5px] font-medium"
                        style={{ background: 'var(--pos-soft)', color: 'var(--pos)' }}
                      >
                        <span
                          className="h-1.5 w-1.5 rounded-full"
                          style={{ background: 'var(--pos)' }}
                        />
                        Live
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1.5 rounded-full border hairline bg-white px-2 py-0.5 text-[11.5px] text-ink-3">
                        <Calendar size={11} />
                        Scheduled
                      </span>
                    )}
                  </td>
                  <td className="py-4 px-4 text-right mono tnum text-ink">
                    {p.upvotes != null ? p.upvotes : <span className="text-ink-4">—</span>}
                  </td>
                  <td className="py-4 px-4 text-ink-2 text-[12.5px]">
                    {p.comments != null ? p.comments : <span className="text-ink-4">—</span>}
                  </td>
                  <td className="py-4 px-4">
                    {p.sentiment != null ? (
                      <div className="flex items-center gap-2 min-w-[110px]">
                        <div
                          className="flex-1 h-1 rounded-full"
                          style={{ background: 'var(--line-2)' }}
                        >
                          <div
                            className="h-1 rounded-full"
                            style={{
                              width: `${p.sentiment}%`,
                              background: 'var(--pos)',
                            }}
                          />
                        </div>
                        <span className="mono tnum text-[12px] text-ink-2">
                          {p.sentiment}%
                        </span>
                      </div>
                    ) : (
                      <span className="text-ink-4">—</span>
                    )}
                  </td>
                  <td className="py-4 pl-4 pr-6 text-right mono tnum text-ink-2 text-[12.5px]">
                    {p.date}
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    </section>
  );
}
