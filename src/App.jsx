import { useState } from "react";
import { getSettings, getTodayStats, getStreak } from "./utils/storage";
import BottomNav from "./components/BottomNav";
import FocusPanel from "./components/FocusPanel";
import SignalPanel from "./components/SignalPanel";
import StatsPanel from "./components/StatsPanel";
import LogPanel from "./components/LogPanel";
import SettingsPanel from "./components/SettingsPanel";

function Header({ tab, refreshKey }) {
  const today = getTodayStats();
  const streak = getStreak();

  const titles = {
    focus: ["Study", "Signal"],
    signal: ["Study", "Group"],
    stats: ["Your", "Stats"],
    log: ["Session", "Log"],
    settings: ["Settings", ""],
  };
  const [t1, t2] = titles[tab] || ["Study", "Signal"];

  return (
    <header className="flex items-start justify-between px-5 pt-7 pb-5">
      <div>
        <h1 className="font-display text-4xl leading-none text-ink-100">
          {t1}<span className="text-signal-500">{t2}</span>
        </h1>
        <p className="font-mono text-xs text-ink-600 mt-2 tracking-wider">
          {today.sessions > 0
            ? `${today.sessions} SESSION${today.sessions !== 1 ? "S" : ""} · ${today.mins}M TODAY`
            : new Date().toLocaleDateString("en-US", { weekday: "long", month: "short", day: "numeric" }).toUpperCase()}
        </p>
      </div>

      {streak.count > 0 && (
        <div className="flex items-center gap-1.5 bg-signal-500/10 border border-signal-500/20 rounded-lg px-3 py-2 mt-1">
          <span className="text-base">🔥</span>
          <span className="font-mono text-sm font-medium text-signal-400">{streak.count}</span>
        </div>
      )}
    </header>
  );
}

export default function App() {
  const [tab, setTab] = useState("focus");
  const [refreshKey, setRefreshKey] = useState(0);
  const [settings, setSettings] = useState(getSettings);

  const refresh = () => setRefreshKey(k => k + 1);

  return (
    <div className="min-h-screen bg-ink-950">
      <div className="max-w-md mx-auto flex flex-col min-h-screen">
        <Header tab={tab} refreshKey={refreshKey} />

        <main className="flex-1 px-4 pb-28 overflow-y-auto">
          {tab === "focus" && (
            <FocusPanel settings={settings} onSessionSaved={refresh} />
          )}
          {tab === "signal" && (
            <SignalPanel settings={settings} refreshKey={refreshKey} />
          )}
          {tab === "stats" && <StatsPanel refreshKey={refreshKey} />}
          {tab === "log" && <LogPanel refreshKey={refreshKey} />}
          {tab === "settings" && (
            <SettingsPanel settings={settings} onSettingsChange={setSettings} />
          )}
        </main>

        <BottomNav active={tab} onChange={setTab} />
      </div>
    </div>
  );
}
