import { useEffect, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

type IslandState = "idle" | "silent" | "ring" | "timer" | "call";

const CONTROLS: { id: IslandState; label: string }[] = [
  { id: "ring", label: "Ring" },
  { id: "silent", label: "Silent" },
  { id: "idle", label: "Idle" },
  { id: "timer", label: "Timer" },
  { id: "call", label: "Call" },
];

const SPRING = {
  type: "spring" as const,
  stiffness: 420,
  damping: 34,
  mass: 0.9,
};

function PhoneIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M6.6 10.8a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2 1.2.4 2.4.6 3.6.6.6 0 1 .4 1 1v3.5c0 .6-.4 1-1 1C10.6 21.1 2.9 13.4 2.9 3.9c0-.6.4-1 1-1h3.5c.6 0 1 .4 1 1 0 1.3.2 2.5.6 3.6.1.4 0 .8-.2 1l-2.2 2.3Z" />
    </svg>
  );
}

function PhoneOffIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M2.4 2.4a1 1 0 0 1 1.4 0l17.8 17.8a1 1 0 0 1-1.4 1.4L3.4 3.8a1 1 0 0 1 0-1.4ZM6.6 10.8a15.2 15.2 0 0 0 3.3 4.5l-1.1 1.1a17 17 0 0 1-3.8-5.1L3.7 12.6a15.3 15.3 0 0 0 6.6 6.6l2.2-2.2c.3-.3.7-.4 1-.2.7.2 1.4.4 2.1.5l-1.6-1.6a17 17 0 0 1-5.6-1.5l-1.8 1.8a17.3 17.3 0 0 1-4.4-4.6l1.8-1.8a17 17 0 0 1-1.5-5.6L1.4 3.8A17 17 0 0 0 2.4 9.5l3.5-3.5a15.3 15.3 0 0 1 .1 4.8Z" />
    </svg>
  );
}

function MoonIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M20.7 14.2A8.6 8.6 0 0 1 9.8 3.3a1 1 0 0 0-1.3-1.2A10.6 10.6 0 1 0 22 15.5a1 1 0 0 0-1.3-1.3Z" />
    </svg>
  );
}

function TimerIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" className={className} aria-hidden="true">
      <circle cx="12" cy="13" r="8" />
      <path d="M12 9v4l2.5 2.5M9 2h6" />
    </svg>
  );
}

function PauseIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <rect x="6" y="5" width="4" height="14" rx="1" />
      <rect x="14" y="5" width="4" height="14" rx="1" />
    </svg>
  );
}

function PlayIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
      <path d="M8 5.5v13a1 1 0 0 0 1.5.9l10-6.5a1 1 0 0 0 0-1.8l-10-6.5A1 1 0 0 0 8 5.5Z" />
    </svg>
  );
}

function XIcon({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" className={className} aria-hidden="true">
      <path d="M6 6l12 12M18 6 6 18" />
    </svg>
  );
}

function formatTime(total: number) {
  const m = Math.floor(total / 60);
  const s = total % 60;
  return `${String(m).padStart(2, "0")}:${String(s).padStart(2, "0")}`;
}

function RoundButton({
  label,
  onClick,
  tone,
  children,
}: {
  label: string;
  onClick: () => void;
  tone: "green" | "red" | "neutral";
  children: React.ReactNode;
}) {
  const tones = {
    green: "bg-[#34c759] text-white",
    red: "bg-[#ff3b30] text-white",
    neutral: "bg-white/12 text-white/90",
  } as const;
  return (
    <motion.button
      type="button"
      aria-label={label}
      onClick={onClick}
      whileTap={{ scale: 0.9 }}
      className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${tones[tone]}`}
    >
      {children}
    </motion.button>
  );
}

export default function DynamicIslandDemo() {
  const reduce = useReducedMotion();
  const [state, setState] = useState<IslandState>("idle");
  const [remaining, setRemaining] = useState(25);
  const [timerRunning, setTimerRunning] = useState(false);
  const [callSeconds, setCallSeconds] = useState(0);

  useEffect(() => {
    if (!timerRunning && state !== "call") return;
    const id = window.setInterval(() => {
      if (timerRunning) setRemaining((r) => Math.max(0, r - 1));
      if (state === "call") setCallSeconds((c) => c + 1);
    }, 1000);
    return () => window.clearInterval(id);
  }, [timerRunning, state]);

  const transition = reduce ? { duration: 0 } : SPRING;

  const sizes: Record<IslandState, string> = {
    idle: "h-[37px] w-[126px]",
    silent: "h-[37px] w-[158px]",
    ring: "h-[88px] w-[min(352px,86vw)]",
    timer: "h-[80px] w-[min(310px,86vw)]",
    call: "h-[88px] w-[min(352px,86vw)]",
  };

  const select = (next: IslandState) => {
    setState(next);
    if (next === "timer") setTimerRunning(true);
    if (next === "call") setCallSeconds(0);
  };

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative flex aspect-[358/223] w-full items-start justify-center overflow-hidden rounded-xl bg-[linear-gradient(180deg,#ffffff_-73%,#c4c8cc_100%)] px-4 pt-10 md:aspect-[1000/558] md:pt-12">
        <motion.div
          layout
          transition={transition}
          className={`relative flex items-center justify-center overflow-hidden rounded-[28px] bg-black text-white shadow-[0_18px_40px_-12px_rgba(0,0,0,0.45)] ring-1 ring-white/10 ${sizes[state]}`}
        >
          <AnimatePresence mode="popLayout" initial={false}>
            {state === "idle" && (
              <motion.span
                key="idle"
                layout
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.15 }}
                className="h-1.5 w-1.5 rounded-full bg-white/25"
              />
            )}

            {state === "silent" && (
              <motion.div
                key="silent"
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.18 }}
                className="flex items-center gap-2 px-5"
              >
                <MoonIcon className="h-4 w-4 text-[#bf5af2]" />
                <span className="text-[13px] font-medium tracking-[-0.01em] text-white/90">
                  Silent
                </span>
              </motion.div>
            )}

            {state === "ring" && (
              <motion.div
                key="ring"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex w-full items-center gap-3 px-4"
              >
                <span className="relative flex h-11 w-11 shrink-0 items-center justify-center">
                  {!reduce && (
                    <motion.span
                      className="absolute inset-0 rounded-full bg-[#34c759]/30"
                      animate={{ scale: [1, 1.45], opacity: [0.7, 0] }}
                      transition={{ duration: 1.6, repeat: Infinity, ease: "easeOut" }}
                    />
                  )}
                  <span className="relative flex h-11 w-11 items-center justify-center rounded-full bg-[#34c759]">
                    <PhoneIcon className="h-5 w-5" />
                  </span>
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">
                    Yashwanth V
                  </p>
                  <p className="mt-0.5 text-[12px] text-white/55">iPhone</p>
                </div>
                <RoundButton label="Decline call" tone="red" onClick={() => setState("idle")}>
                  <PhoneOffIcon className="h-[19px] w-[19px]" />
                </RoundButton>
                <RoundButton label="Accept call" tone="green" onClick={() => select("call")}>
                  <PhoneIcon className="h-[19px] w-[19px]" />
                </RoundButton>
              </motion.div>
            )}

            {state === "timer" && (
              <motion.div
                key="timer"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex w-full items-center gap-3 px-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#ff9f0a]">
                  <TimerIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="text-[11px] font-medium uppercase tracking-[0.08em] text-[#ff9f0a]">
                    Timer
                  </p>
                  <p className="mt-1 font-mono text-[22px] font-semibold tabular-nums tracking-[-0.02em]">
                    {formatTime(remaining)}
                  </p>
                </div>
                <RoundButton
                  label={timerRunning ? "Pause timer" : "Resume timer"}
                  tone="neutral"
                  onClick={() => setTimerRunning((r) => !r)}
                >
                  {timerRunning ? <PauseIcon className="h-4 w-4" /> : <PlayIcon className="h-4 w-4" />}
                </RoundButton>
                <RoundButton label="Stop timer" tone="neutral" onClick={() => { setState("idle"); setTimerRunning(false); setRemaining(25); }}>
                  <XIcon className="h-4 w-4" />
                </RoundButton>
              </motion.div>
            )}

            {state === "call" && (
              <motion.div
                key="call"
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.18 }}
                className="flex w-full items-center gap-3 px-4"
              >
                <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#34c759]">
                  <PhoneIcon className="h-5 w-5" />
                </span>
                <div className="min-w-0 flex-1 leading-tight">
                  <p className="truncate text-[15px] font-semibold tracking-[-0.01em]">
                    Yashwanth V
                  </p>
                  <p className="mt-0.5 font-mono text-[12px] tabular-nums text-white/55">
                    {formatTime(callSeconds)}
                  </p>
                </div>
                <RoundButton label="End call" tone="red" onClick={() => setState("idle")}>
                  <PhoneOffIcon className="h-[19px] w-[19px]" />
                </RoundButton>
              </motion.div>
            )}
          </AnimatePresence>
        </motion.div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        {CONTROLS.map((control) => {
          const active = state === control.id;
          return (
            <button
              key={control.id}
              type="button"
              onClick={() => select(control.id)}
              aria-pressed={active}
              className={`h-9 rounded-full border px-4 text-[13px] tracking-[-0.01em] transition-colors ${
                active
                  ? "border-black bg-black text-white"
                  : "border-line bg-white text-black/70 hover:bg-[#f7f7f7]"
              }`}
            >
              {control.label}
            </button>
          );
        })}
      </div>
    </div>
  );
}
