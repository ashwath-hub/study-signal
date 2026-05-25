import { useState, useEffect, useRef, useCallback } from "react";

export function useTimer({ focusMins = 25, breakMins = 5, onComplete } = {}) {
  const [mode, setMode] = useState("focus"); // 'focus' | 'break'
  const [timeLeft, setTimeLeft] = useState(focusMins * 60);
  const [isRunning, setIsRunning] = useState(false);
  const [cycles, setCycles] = useState(0);
  const intervalRef = useRef(null);
  const startedAtRef = useRef(null);

  const totalFor = useCallback(
    (m) => (m === "focus" ? focusMins : breakMins) * 60,
    [focusMins, breakMins]
  );

  // Reset when settings change (only when not running)
  useEffect(() => {
    if (!isRunning) setTimeLeft(totalFor(mode));
  }, [focusMins, breakMins]); // eslint-disable-line

  const tick = useCallback(() => {
    setTimeLeft((prev) => {
      if (prev <= 1) {
        clearInterval(intervalRef.current);
        setIsRunning(false);
        if (mode === "focus") {
          onComplete?.({ durationMins: focusMins, startedAt: startedAtRef.current });
          setCycles((c) => c + 1);
          setMode("break");
          return totalFor("break");
        } else {
          setMode("focus");
          return totalFor("focus");
        }
      }
      return prev - 1;
    });
  }, [mode, focusMins, onComplete, totalFor]);

  useEffect(() => {
    if (isRunning) intervalRef.current = setInterval(tick, 1000);
    return () => clearInterval(intervalRef.current);
  }, [isRunning, tick]);

  const start = () => { startedAtRef.current = new Date().toISOString(); setIsRunning(true); };
  const pause = () => setIsRunning(false);
  const reset = () => { setIsRunning(false); clearInterval(intervalRef.current); setTimeLeft(totalFor(mode)); };
  const switchMode = (m) => { setIsRunning(false); clearInterval(intervalRef.current); setMode(m); setTimeLeft(totalFor(m)); };

  return {
    mode, timeLeft, isRunning, cycles,
    progress: 1 - timeLeft / totalFor(mode),
    start, pause, reset, switchMode,
  };
}
