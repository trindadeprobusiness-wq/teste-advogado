"use client";

import * as React from "react";

const SESSION_DURATION = 60; // seconds

interface SessionTimerContextValue {
  /** Seconds remaining. 0 = unlocked. */
  remaining: number;
  /** Whether downloads are currently locked */
  isLocked: boolean;
  /** Formatted mm:ss string */
  display: string;
  /** Progress 0–100 (100 = done) */
  progress: number;
  /** Manually start the timer (called on login) */
  start: () => void;
}

const SessionTimerContext = React.createContext<SessionTimerContextValue>({
  remaining: SESSION_DURATION,
  isLocked: true,
  display: "01:00",
  progress: 0,
  start: () => {},
});

export function SessionTimerProvider({
  children,
}: {
  children: React.ReactNode;
}) {
  const [remaining, setRemaining] = React.useState(SESSION_DURATION);
  const [running, setRunning] = React.useState(false);
  const intervalRef = React.useRef<ReturnType<typeof setInterval> | null>(null);

  const start = React.useCallback(() => {
    // Reset and start
    setRemaining(SESSION_DURATION);
    setRunning(true);
  }, []);

  React.useEffect(() => {
    if (!running) return;

    intervalRef.current = setInterval(() => {
      setRemaining((prev) => {
        if (prev <= 1) {
          clearInterval(intervalRef.current!);
          setRunning(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);

    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [running]);

  const isLocked = remaining > 0;
  const progress = ((SESSION_DURATION - remaining) / SESSION_DURATION) * 100;
  const mins = Math.floor(remaining / 60);
  const secs = remaining % 60;
  const display = `${String(mins).padStart(2, "0")}:${String(secs).padStart(2, "0")}`;

  const value = React.useMemo(
    () => ({ remaining, isLocked, display, progress, start }),
    [remaining, isLocked, display, progress, start]
  );

  return (
    <SessionTimerContext.Provider value={value}>
      {children}
    </SessionTimerContext.Provider>
  );
}

export function useSessionTimer() {
  return React.useContext(SessionTimerContext);
}
