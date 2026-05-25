const KEYS = {
  SESSIONS: "ss_sessions",
  GROUP: "ss_group",
  STREAK: "ss_streak",
  SETTINGS: "ss_settings",
};

// ── Sessions ──────────────────────────────────────────────────────────────
export function getSessions() {
  try { return JSON.parse(localStorage.getItem(KEYS.SESSIONS)) || []; } catch { return []; }
}

export function addSession(session) {
  const all = getSessions();
  all.unshift(session);
  localStorage.setItem(KEYS.SESSIONS, JSON.stringify(all.slice(0, 300)));
  updateStreak();
  return all;
}

// ── Streak ─────────────────────────────────────────────────────────────────
export function getStreak() {
  try { return JSON.parse(localStorage.getItem(KEYS.STREAK)) || { count: 0, lastDate: null }; } catch { return { count: 0, lastDate: null }; }
}

export function updateStreak() {
  const today = new Date().toDateString();
  const s = getStreak();
  if (s.lastDate === today) return s;
  const yest = new Date(Date.now() - 86400000).toDateString();
  const next = { count: s.lastDate === yest ? s.count + 1 : 1, lastDate: today };
  localStorage.setItem(KEYS.STREAK, JSON.stringify(next));
  return next;
}

// ── Group / Accountability ─────────────────────────────────────────────────
export function getGroup() {
  try { return JSON.parse(localStorage.getItem(KEYS.GROUP)) || []; } catch { return []; }
}

export function saveGroup(members) {
  localStorage.setItem(KEYS.GROUP, JSON.stringify(members));
}

// ── Settings ──────────────────────────────────────────────────────────────
export function getSettings() {
  try {
    return JSON.parse(localStorage.getItem(KEYS.SETTINGS)) || { focusMins: 25, breakMins: 5, name: "You" };
  } catch { return { focusMins: 25, breakMins: 5, name: "You" }; }
}
export function saveSettings(s) { localStorage.setItem(KEYS.SETTINGS, JSON.stringify(s)); }

// ── Analytics ─────────────────────────────────────────────────────────────
export function getWeekData() {
  const sessions = getSessions();
  return Array.from({ length: 7 }, (_, i) => {
    const d = new Date();
    d.setDate(d.getDate() - (6 - i));
    const dateStr = d.toDateString();
    const label = d.toLocaleDateString("en-US", { weekday: "short" }).toUpperCase();
    const items = sessions.filter(s => new Date(s.completedAt).toDateString() === dateStr);
    return { label, mins: items.reduce((a, s) => a + s.durationMins, 0), count: items.length, isToday: i === 6 };
  });
}

export function getTodayStats() {
  const sessions = getSessions();
  const today = new Date().toDateString();
  const todaySessions = sessions.filter(s => new Date(s.completedAt).toDateString() === today);
  return { sessions: todaySessions.length, mins: todaySessions.reduce((a, s) => a + s.durationMins, 0) };
}

export function getTotalStats() {
  const sessions = getSessions();
  return {
    total: sessions.length,
    hours: (sessions.reduce((a, s) => a + s.durationMins, 0) / 60).toFixed(1),
  };
}
