import { getSessions } from "../utils/storage";

function formatTime(iso) {
  return new Date(iso).toLocaleTimeString("en-US", { hour: "numeric", minute: "2-digit", hour12: true });
}

function relativeDate(iso) {
  const d = new Date(iso).toDateString();
  const today = new Date().toDateString();
  const yest = new Date(Date.now() - 86400000).toDateString();
  if (d === today) return "Today";
  if (d === yest) return "Yesterday";
  return new Date(iso).toLocaleDateString("en-US", { weekday: "short", month: "short", day: "numeric" });
}

function groupByDate(sessions) {
  const map = {};
  sessions.forEach(s => {
    const key = new Date(s.completedAt).toDateString();
    if (!map[key]) map[key] = { label: relativeDate(s.completedAt), items: [] };
    map[key].items.push(s);
  });
  return Object.values(map);
}

export default function LogPanel({ refreshKey }) {
  const sessions = getSessions();
  const groups = groupByDate(sessions);

  if (!sessions.length) {
    return (
      <div className="flex flex-col items-center justify-center py-20 text-center animate-fade-in">
        <div className="font-display text-6xl text-ink-700 mb-4">EMPTY</div>
        <p className="font-body text-ink-500 text-sm">Complete your first session to see it here.</p>
      </div>
    );
  }

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="label mb-1">History</div>
        <h2 className="font-display text-3xl text-ink-100 leading-none">Session log</h2>
      </div>

      {groups.map((g, gi) => (
        <div key={gi}>
          <div className="flex items-center gap-3 mb-3">
            <span className="label">{g.label}</span>
            <div className="flex-1 h-px bg-ink-800" />
            <span className="font-mono text-xs text-ink-600">
              {g.items.reduce((a, s) => a + s.durationMins, 0)}m
            </span>
          </div>

          <div className="space-y-2">
            {g.items.map(s => (
              <div key={s.id} className="card p-4 flex items-center gap-3 hover:border-ink-600/50 transition-colors">
                <div className="w-1 self-stretch rounded-full bg-signal-500/60 flex-shrink-0" />
                <div className="flex-1">
                  <div className="font-body font-medium text-sm text-ink-100">{s.task}</div>
                  <div className="font-mono text-xs text-ink-500 mt-0.5">{formatTime(s.completedAt)}</div>
                </div>
                <div className="font-mono text-sm font-medium text-ink-300 flex-shrink-0">
                  {s.durationMins}<span className="text-ink-600 text-xs">m</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
}
