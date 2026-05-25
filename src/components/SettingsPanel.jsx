import { saveSettings } from "../utils/storage";

export default function SettingsPanel({ settings, onSettingsChange }) {
  const update = (key, value) => {
    const next = { ...settings, [key]: value };
    onSettingsChange(next);
    saveSettings(next);
  };

  return (
    <div className="space-y-6 animate-fade-in">
      <div>
        <div className="label mb-1">Config</div>
        <h2 className="font-display text-3xl text-ink-100 leading-none">Settings</h2>
      </div>

      {/* Name */}
      <div className="card p-5">
        <div className="label mb-3">Your name</div>
        <input
          type="text"
          value={settings.name || ""}
          onChange={(e) => update("name", e.target.value)}
          placeholder="Enter your name..."
          className="w-full bg-ink-800 border border-ink-700 text-ink-100 placeholder-ink-500 font-mono text-sm px-4 py-3 rounded-lg focus:outline-none focus:border-signal-500/50"
        />
        <p className="font-mono text-xs text-ink-600 mt-2">Shows on the group leaderboard.</p>
      </div>

      {/* Timer durations */}
      <div className="card p-5 space-y-5">
        <div className="label">Timer durations</div>

        {[
          { key: "focusMins", label: "Focus session", min: 5, max: 60, step: 5 },
          { key: "breakMins", label: "Break", min: 1, max: 15, step: 1 },
        ].map(({ key, label, min, max, step }) => (
          <div key={key}>
            <div className="flex justify-between items-center mb-3">
              <span className="font-body text-sm text-ink-200">{label}</span>
              <span className="font-mono text-sm text-signal-400">{settings[key]} min</span>
            </div>
            <input
              type="range"
              min={min} max={max} step={step}
              value={settings[key]}
              onChange={(e) => update(key, Number(e.target.value))}
              className="w-full"
            />
            <div className="flex justify-between mt-1">
              <span className="font-mono text-xs text-ink-700">{min}m</span>
              <span className="font-mono text-xs text-ink-700">{max}m</span>
            </div>
          </div>
        ))}
      </div>

      {/* About */}
      <div className="card p-5">
        <p className="font-display text-2xl text-ink-300 mb-2">Study Signal</p>
        <p className="font-mono text-xs text-ink-600 leading-relaxed">
          Built for UT Austin applicants and serious students. No backend, no accounts.
          All data stays on your device. Built with React + Tailwind, deployable on Vercel in one click.
        </p>
      </div>
    </div>
  );
}
