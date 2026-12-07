import { useCallback, useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";

const START_SECONDS = 125;

function pad(n: number) {
  return String(n).padStart(2, "0");
}

function FlipDigit({
  value,
  delay = 0,
  reduce,
}: {
  value: string;
  delay?: number;
  reduce: boolean | null;
}) {
  return (
    <span
      className="relative inline-block h-[1.05em] w-[0.62em] overflow-hidden align-baseline"
      aria-hidden="true"
    >
      <AnimatePresence initial={false} mode="sync">
        <motion.span
          key={value}
          className="absolute inset-0 flex items-center justify-center"
          initial={
            reduce
              ? { opacity: 0 }
              : { y: "110%", opacity: 0, filter: "blur(6px)" }
          }
          animate={{ y: 0, opacity: 1, filter: "blur(0px)" }}
          exit={
            reduce
              ? { opacity: 0 }
              : { y: "-110%", opacity: 0, filter: "blur(6px)" }
          }
          transition={{
            duration: reduce ? 0.01 : 0.5,
            ease: [0.22, 1, 0.36, 1],
            delay: reduce ? 0 : delay,
          }}
        >
          {value}
        </motion.span>
      </AnimatePresence>
    </span>
  );
}

function DigitGroup({
  digits,
  reduce,
  offset = 0,
}: {
  digits: string;
  reduce: boolean | null;
  offset?: number;
}) {
  return (
    <span className="flex">
      {digits.split("").map((digit, index) => (
        <FlipDigit
          key={index}
          value={digit}
          delay={(offset + index) * 0.035}
          reduce={reduce}
        />
      ))}
    </span>
  );
}

export default function AnimatedDigitsDemo() {
  const reduce = useReducedMotion();
  const [secondsLeft, setSecondsLeft] = useState(START_SECONDS);
  const [running, setRunning] = useState(true);

  useEffect(() => {
    if (!running || secondsLeft <= 0) return;
    const id = window.setInterval(() => {
      setSecondsLeft((value) => {
        if (value <= 1) {
          window.clearInterval(id);
          setRunning(false);
          return 0;
        }
        return value - 1;
      });
    }, 1000);
    return () => window.clearInterval(id);
  }, [running, secondsLeft]);

  const minutes = useMemo(() => pad(Math.floor(secondsLeft / 60)), [secondsLeft]);
  const seconds = useMemo(() => pad(secondsLeft % 60), [secondsLeft]);
  const progress = secondsLeft / START_SECONDS;

  const reset = useCallback(() => {
    setSecondsLeft(START_SECONDS);
    setRunning(true);
  }, []);

  return (
    <div className="flex w-full flex-col items-center">
      <div className="relative flex aspect-[358/223] w-full items-center justify-center overflow-hidden rounded-xl bg-[linear-gradient(180deg,#ffffff_-73%,#c4c8cc_100%)] md:aspect-[1000/558]">
        <div className="flex flex-col items-center">
          <div
            className="flex items-baseline text-[76px] font-semibold leading-none tracking-[-0.04em] text-black md:text-[104px]"
            role="timer"
            aria-live="off"
            aria-label={`${minutes} minutes ${seconds} seconds remaining`}
          >
            <DigitGroup digits={minutes} reduce={reduce} offset={0} />
            <span className="mx-[0.02em] self-center pb-[0.08em] text-black/25" aria-hidden="true">
              :
            </span>
            <DigitGroup digits={seconds} reduce={reduce} offset={2} />
          </div>

          <div className="mt-8 h-[3px] w-[180px] overflow-hidden rounded-full bg-black/10 md:w-[220px]">
            <motion.div
              className="h-full rounded-full bg-black/70"
              animate={{ width: `${progress * 100}%` }}
              transition={{ duration: reduce ? 0 : 0.9, ease: "linear" }}
            />
          </div>
        </div>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-center gap-2">
        <button
          type="button"
          onClick={() => setRunning((value) => !value)}
          disabled={secondsLeft === 0}
          className="h-9 rounded-full border border-line bg-white px-4 text-[13px] tracking-[-0.01em] text-black/70 transition-colors hover:bg-[#f7f7f7] disabled:cursor-not-allowed disabled:opacity-40"
        >
          {running ? "Pause" : "Play"}
        </button>
        <button
          type="button"
          onClick={reset}
          className="h-9 rounded-full border border-line bg-white px-4 text-[13px] tracking-[-0.01em] text-black/70 transition-colors hover:bg-[#f7f7f7]"
        >
          Restart
        </button>
        <button
          type="button"
          onClick={() => {
            setSecondsLeft((value) => Math.min(599, value + 10));
            setRunning(true);
          }}
          className="h-9 rounded-full border border-line bg-white px-4 text-[13px] tracking-[-0.01em] text-black/70 transition-colors hover:bg-[#f7f7f7]"
        >
          +10s
        </button>
      </div>
    </div>
  );
}
