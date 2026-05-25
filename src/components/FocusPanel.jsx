import { useState } from "react";
import { useTimer } from "../hooks/useTimer";
import { addSession } from "../utils/storage";

const TASKS = ["AP Chemistry", "Calculus", "Essay", "Physics", "Biology", "History", "Reading", "Other"];
const SIZE = 240;
const SW = 10;
const R = (SIZE - SW) / 2;
const CIRC = 2 * Math.PI * R;

function pad(n) { return String(n).padStart(2, "0"); }

export default function FocusPanel({ settings, onSessionSaved }) {
  const [task, setTask] = useState("");
  const [customTask, setCustomTask] = useState("");
  const [showInput, setShowInput] = useState(false);

  const { mode, timeLeft, isRunning, progress, cycles, start, pause, reset, switchMode } = useTimer({
    focusMins: settings.focusMins,
    breakMins: settings.breakMins,
    onComplete: ({ durationMins, startedAt }) => {
      addSession({
        id: Date.now(),
        task: customTask || task || "Session",
        durationMins,
        startedAt,
        completedAt: new Date().toISOString(),
      });
      onSessionSaved?.();
    },
  });

  const mins = Math.floor(timeLeft / 60);
  const secs = timeLeft % 60;
  const offset = CIRC * (1 - progress);
  const isFocus = mode === "focus";

  return (
    <div className="flex flex-col items-center gap-6 animate-fade-in">

      {/* Mode pills */}
      <div className="flex gap-2 w-full">
        {["focus", "break"].map((m) => (
          <button
            key={m}
            onClick={() => switchMode(m)}
            className={`flex-1 py-2 font-mono text-xs uppercase tracking-widest rounded-lg border transition-all duration-200 ${
              mode === m
                ? "bg-signal-500/10 border-signal-500/40 text-signal-400"
                : "border-ink-700 text-ink-500 hover:text-ink-300"
            }`}
          >
            {m === "focus" ? "Focus" : "Break"}
          </button>
        ))}
      </div>

      {/* Timer ring */}
      <div className="relative flex items-center justify-center" style={{ width: SIZE, height: SIZE }}>
        <svg width={SIZE} height={SIZE} className="absolute inset-0" aria-hidden="true">
          <circle cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none" className="ring-track" strokeWidth={SW} />
          <circle
            cx={SIZE / 2} cy={SIZE / 2} r={R} fill="none"
            className="ring-fill"
            strokeWidth={SW}
            strokeLinecap="round"
            strokeDasharray={CIRC}
            strokeDashoffset={offset}
          />
        </svg>

        <div className="text-center z-10">
          {isRunning && (
            <div className="flex items-center justify-center gap-1.5 mb-2">
              <div className="w-1.5 h-1.5 rounded-full bg-signal-500 animate-pulse-dot" />
              <span className="font-mono text-xs text-signal-400 uppercase tracking-widest">Live</span>
            </div>
          )}
          <div className="font-display text-7xl text-ink-50 leading-none tracking-wider">
            {pad(mins)}:{pad(secs)}
          </div>
          <div className="font-mono text-xs text-ink-500 uppercase tracking-widest mt-3">
            {isFocus ? (customTask || task || "Choose a task") : "Rest up"}
          </div>
        </div>
      </div>

      {/* Controls */}
      <div className="flex items-center gap-3">
        <button onClick={reset} className="btn-ghost w-10 h-10 p-0 flex items-center justify-center rounded-full">
          <svg className="w-4 h-4" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
            <path strokeLinecap="round" d="M4 4v5h5M20 20v-5h-5M4 9a9 9 0 0 1 15-6.7L20 4M20 15a9 9 0 0 1-15 6.7L4 20" />
          </svg>
        </button>

        <button
          onClick={isRunning ? pause : start}
          className={`w-16 h-16 rounded-full flex items-center justify-center transition-all duration-150 active:scale-95 shadow-lg ${
            isRunning
              ? "bg-ink-700 hover:bg-ink-600 text-ink-200"
              : "bg-signal-500 hover:bg-signal-600 text-black"
          }`}
        >
          {isRunning
            ? <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M6 4h4v16H6zM14 4h4v16h-4z" /></svg>
            : <svg className="w-6 h-6 ml-1" fill="currentColor" viewBox="0 0 24 24"><path d="M8 5v14l11-7z" /></svg>}
        </button>

        <div className="w-10 h-10 flex items-center justify-center">
          <span className="font-mono text-xs text-ink-600">{cycles > 0 && `×${cycles}`}</span>
        </div>
      </div>

      {/* Cycle dots */}
      <div className="flex gap-2 items-center">
        {[0, 1, 2, 3].map((i) => (
          <div key={i} className={`w-2 h-2 rounded-full transition-all duration-300 ${
            i < cycles % 4 ? "bg-signal-500" : "bg-ink-700"
          }`} />
        ))}
      </div>

      {/* Task picker */}
      {isFocus && (
        <div className="w-full space-y-3">
          <div className="label mb-1">What are you studying?</div>
          <div className="flex flex-wrap gap-2">
            {TASKS.map((t) => (
              <button
                key={t}
                onClick={() => { setTask(t); setCustomTask(""); setShowInput(t === "Other"); }}
                className={`px-3 py-1.5 rounded-lg text-xs font-mono border transition-all duration-150 ${
                  task === t
                    ? "bg-signal-500/20 border-signal-500/50 text-signal-400"
                    : "border-ink-700 text-ink-400 hover:border-ink-500 hover:text-ink-200"
                }`}
              >
                {t}
              </button>
            ))}
          </div>
          {showInput && (
            <input
              type="text"
              placeholder="e.g. APUSH Chapter 12..."
              value={customTask}
              onChange={(e) => setCustomTask(e.target.value)}
              className="w-full bg-ink-800 border border-ink-700 text-ink-100 placeholder-ink-500 font-mono text-sm px-4 py-2.5 rounded-lg focus:outline-none focus:border-signal-500/50"
            />
          )}
        </div>
      )}
    </div>
  );
}
