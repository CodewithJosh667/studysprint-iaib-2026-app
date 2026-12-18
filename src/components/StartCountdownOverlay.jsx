import React, { useEffect, useState } from 'react';
import { Sparkles } from 'lucide-react';

const STEPS = ['1', '2', '3', "Let's Go!"];

export default function StartCountdownOverlay({
  isOpen,
  label,
  sublabel,
  onSparkle,
  onComplete,
}) {
  const [stepIndex, setStepIndex] = useState(0);
  const onSparkleRef = React.useRef(onSparkle);
  const onCompleteRef = React.useRef(onComplete);
  onSparkleRef.current = onSparkle;
  onCompleteRef.current = onComplete;

  useEffect(() => {
    if (!isOpen) return undefined;
    setStepIndex(0);

    const t1 = setTimeout(() => setStepIndex(1), 740);
    const t2 = setTimeout(() => setStepIndex(2), 1480);
    const t3 = setTimeout(() => {
      setStepIndex(3);
      onSparkleRef.current?.();
    }, 2220);
    const tDone = setTimeout(() => {
      onCompleteRef.current?.();
    }, 2960);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
      clearTimeout(t3);
      clearTimeout(tDone);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  const text = STEPS[stepIndex] || "Let's Go!";
  const isFinal = stepIndex === 3;

  return (
    <div
      className="fixed inset-0 z-[140] overflow-hidden flex flex-col items-center justify-center bg-slate-950/90 backdrop-blur-md text-white select-none"
      role="status"
      aria-live="assertive"
    >
      {/* Ambient Radial Spotlight */}
      <div
        className="pointer-events-none absolute inset-0"
        style={{
          background: isFinal
            ? 'radial-gradient(circle at 50% 50%, rgba(16,185,129,0.28), rgba(99,102,241,0.18) 40%, transparent 72%)'
            : 'radial-gradient(circle at 50% 50%, rgba(99,102,241,0.24), transparent 60%)',
        }}
      />

      <div className="relative z-10 flex flex-col items-center text-center px-6">
        {(label || sublabel) && (
          <div className="mb-8 inline-flex items-center gap-2 rounded-full bg-indigo-500/15 border border-indigo-400/25 px-4 py-1.5 text-sm font-bold text-indigo-200">
            <Sparkles className="w-4 h-4 text-emerald-400" />
            <span>{label}</span>
            {sublabel && <span className="opacity-75">• {sublabel}</span>}
          </div>
        )}

        <div
          key={stepIndex}
          className="animate-countdown-fly will-change-transform"
        >
          <span
            className={`font-display text-7xl sm:text-9xl font-black tracking-tight block ${
              isFinal
                ? 'bg-gradient-to-r from-emerald-400 via-teal-300 to-indigo-400 bg-clip-text text-transparent drop-shadow-[0_0_40px_rgba(52,211,153,0.7)]'
                : 'text-white drop-shadow-[0_0_32px_rgba(129,140,248,0.65)]'
            }`}
          >
            {text}
          </span>
        </div>

        <p className="mt-8 text-sm font-bold uppercase tracking-widest text-slate-400">
          {isFinal ? 'Sprint Engaged!' : 'Locking Focus Engine...'}
        </p>
      </div>
    </div>
  );
}
