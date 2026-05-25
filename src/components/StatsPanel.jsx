import { getWeekData, getSessions, getTotalStats, getStreak } from "../utils/storage";

function WeekChart({ data }) {
  const maxMins = Math.max(...data.map(d => d.mins), 1);

  return (
    <div className="card p-5">
      <div className="label mb-4">This week</div>
      <div className="flex items-end gap-2 h-28">
        {data.map((d, i) => {
          const pct = (d.mins / maxMins) * 100;
          return (
            <div key={i} className="flex-1 flex flex-col items-center gap-2">
              <div className="w-full flex flex-col items-center justify-end" style={{ height: 88 }}>
                {d.mins > 0 && (
                  <div className="font-mono text-xs text-ink-500 mb-1">{d.mins}m</div>
                )}
                <div
                  className={`w-full rounded-t transition-all duration-700 ${
                    d.isToday ? "bg-signal-500" : "bg-ink-700"
                  }`}
                  style={{ height: `${Math.max(pct, d.mins > 0 ? 8 : 0)}%`, minHeight: d.mins > 0 ? 4 : 0 }}
                />
              </div>
              <div className={`font-mono text-xs uppercase ${d.isToday ? "text-signal-400" : "text-ink-600"}`}>
                {d.label.slice(0, 1)}
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}

function StatTile({ label, value, sub }) {
  return (
    <div className="card p-4">
      <div className="font-display text-4xl text-ink-50 leading-none">{value}</div>
      <div className="label mt-2">{label}</div>
      {sub && <div className="font-mono text-xs text-ink-600 mt-0.5">{sub}</div>}
    </div>
  );
}

export default function StatsPanel({ refreshKey }) {
  const weekData = getWeekData();
  const totals = getTotalStats();
  const streak = getStreak();
  const sessions = getSessions();

  // Subject breakdown
  const byTask = {};
  sessions.forEach(s => {
    const t = s.task || "Other";
    byTask[t] = (byTask[t] || 0) + s.durationMins;
  });
  const breakdown = Object.entries(byTask).sort((a, b) => b[1] - a[1]).slice(0, 5);
  const totalMins = breakdown.reduce((a, [, m]) => a + m, 0) || 1;

  // Weekly avg
  const weekMins = weekData.reduce((a, d) => a + d.mins, 0);
  const avgMins = Math.round(weekMins / 7);

  if (sessions.length === 0) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="font-display text-6xl text-ink-700 mb-4">00:00</div>
        <p className="font-body text-ink-500 text-sm">Stats appear after your first session.</p>
      </div>
    );
  }

  return (
    <div className="space-y-4 animate-fade-in">
      <div>
        <div className="label mb-1">Performance</div>
        <h2 className="font-display text-3xl text-ink-100 leading-none">Your stats</h2>
      </div>

      <div className="grid grid-cols-2 gap-3">
        <StatTile label="Streak" value={`🔥 ${streak.count}`} sub="days" />
        <StatTile label="Total hours" value={totals.hours} sub={`${totals.total} sessions`} />
        <StatTile label="Daily avg" value={`${avgMins}m`} sub="last 7 days" />
        <StatTile label="Best day" value={`${Math.max(...weekData.map(d => d.mins))}m`} sub="this week" />
      </div>

      <WeekChart data={weekData} />

      {breakdown.length > 0 && (
        <div className="card p-5">
          <div className="label mb-4">By subject</div>
          <div className="space-y-3">
            {breakdown.map(([task, mins]) => {
              const pct = Math.round((mins / totalMins) * 100);
              return (
                <div key={task}>
                  <div className="flex justify-between mb-1">
                    <span className="font-mono text-xs text-ink-300">{task}</span>
                    <span className="font-mono text-xs text-ink-500">{mins}m</span>
                  </div>
                  <div className="h-1 bg-ink-700 rounded-full overflow-hidden">
                    <div
                      className="h-full bg-signal-500 rounded-full transition-all duration-700"
                      style={{ width: `${pct}%` }}
                    />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}
    </div>
  );
}
