import { useState } from "react";
import { getGroup, saveGroup, getSessions, getStreak } from "../utils/storage";

// Demo members seeded with realistic data so the feature feels alive on first load
const DEMO_MEMBERS = [
  { id: "demo1", name: "Alex K.", sessions: 4, mins: 100, streak: 5, lastActive: "Today" },
  { id: "demo2", name: "Maya R.", sessions: 2, mins: 50, streak: 3, lastActive: "Today" },
  { id: "demo3", name: "Jordan T.", sessions: 0, mins: 0, streak: 0, lastActive: "Yesterday" },
];

function getMeEntry(name) {
  const sessions = getSessions();
  const today = new Date().toDateString();
  const todaySessions = sessions.filter(s => new Date(s.completedAt).toDateString() === today);
  const streak = getStreak();
  return {
    id: "me",
    name: name || "You",
    sessions: todaySessions.length,
    mins: todaySessions.reduce((a, s) => a + s.durationMins, 0),
    streak: streak.count,
    lastActive: todaySessions.length > 0 ? "Today" : "—",
    isMe: true,
  };
}

function MemberRow({ member, rank }) {
  const rankColors = ["text-signal-400", "text-ink-300", "text-ink-500"];
  const rankIcons = ["▲", "▲", "—"];

  return (
    <div className={`card p-4 flex items-center gap-4 ${member.isMe ? "border-signal-500/30 bg-signal-500/5" : ""}`}>
      <div className={`font-display text-2xl w-8 text-center ${rankColors[rank] || "text-ink-600"}`}>
        {rank + 1}
      </div>
      <div className="flex-1 min-w-0">
        <div className="flex items-center gap-2">
          <span className={`font-body font-semibold text-sm ${member.isMe ? "text-signal-400" : "text-ink-100"}`}>
            {member.name}
          </span>
          {member.isMe && (
            <span className="font-mono text-xs bg-signal-500/20 text-signal-400 border border-signal-500/30 px-1.5 py-0.5 rounded">
              you
            </span>
          )}
        </div>
        <div className="font-mono text-xs text-ink-500 mt-0.5">
          {member.lastActive} · 🔥 {member.streak}d
        </div>
      </div>
      <div className="text-right flex-shrink-0">
        <div className="font-mono text-sm font-medium text-ink-200">{member.mins}m</div>
        <div className="font-mono text-xs text-ink-500">{member.sessions} sessions</div>
      </div>
    </div>
  );
}

export default function SignalPanel({ settings, refreshKey }) {
  const [group, setGroup] = useState(() => getGroup());
  const [newName, setNewName] = useState("");
  const [adding, setAdding] = useState(false);

  // Use stored group or seed with demo on first load
  const storedGroup = group.length ? group : DEMO_MEMBERS;
  const me = getMeEntry(settings.name);

  // Merge me + group, sort by today's mins
  const allMembers = [me, ...storedGroup].sort((a, b) => b.mins - a.mins);

  const addMember = () => {
    if (!newName.trim()) return;
    const next = [...group, {
      id: Date.now().toString(),
      name: newName.trim(),
      sessions: 0,
      mins: 0,
      streak: 0,
      lastActive: "Never",
    }];
    setGroup(next);
    saveGroup(next);
    setNewName("");
    setAdding(false);
  };

  const removeMember = (id) => {
    const next = group.filter(m => m.id !== id);
    setGroup(next);
    saveGroup(next);
  };

  return (
    <div className="space-y-5 animate-fade-in">
      {/* Header */}
      <div className="flex items-end justify-between">
        <div>
          <div className="label mb-1">Study Group</div>
          <h2 className="font-display text-3xl text-ink-100 leading-none">Leaderboard</h2>
        </div>
        <div className="font-mono text-xs text-ink-500 text-right">
          <div>Today</div>
          <div className="text-ink-700">{new Date().toLocaleDateString("en-US", { month: "short", day: "numeric" })}</div>
        </div>
      </div>

      {/* Warning if no real sessions */}
      {me.sessions === 0 && (
        <div className="card-bright p-3 flex gap-3 items-start">
          <span className="text-signal-400 text-lg mt-0.5">⚡</span>
          <p className="font-mono text-xs text-ink-400">
            Complete a session to appear on the board with real data. Currently showing demo group.
          </p>
        </div>
      )}

      {/* Leaderboard */}
      <div className="space-y-2">
        {allMembers.map((m, i) => (
          <div key={m.id} className="relative group">
            <MemberRow member={m} rank={i} />
            {!m.isMe && (
              <button
                onClick={() => removeMember(m.id)}
                className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 text-ink-600 hover:text-ink-300 transition-all font-mono text-xs px-2 py-1"
              >
                ×
              </button>
            )}
          </div>
        ))}
      </div>

      {/* Add member */}
      <div>
        {adding ? (
          <div className="flex gap-2">
            <input
              autoFocus
              type="text"
              placeholder="Friend's name..."
              value={newName}
              onChange={(e) => setNewName(e.target.value)}
              onKeyDown={(e) => e.key === "Enter" && addMember()}
              className="flex-1 bg-ink-800 border border-ink-700 text-ink-100 placeholder-ink-500 font-mono text-sm px-4 py-2.5 rounded-lg focus:outline-none focus:border-signal-500/50"
            />
            <button onClick={addMember} className="btn-primary">Add</button>
            <button onClick={() => setAdding(false)} className="btn-ghost">Cancel</button>
          </div>
        ) : (
          <button onClick={() => setAdding(true)} className="btn-ghost w-full flex items-center justify-center gap-2">
            <span className="text-signal-500 text-lg leading-none">+</span> Add group member
          </button>
        )}
      </div>

      <p className="font-mono text-xs text-ink-600 text-center">
        Data is local only. Members you add are tracked manually.
      </p>
    </div>
  );
}
