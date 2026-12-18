import React from 'react';
import { Award, Sparkles, X } from 'lucide-react';

const CONFETTI_SPOTS = [
  { top: '12%', left: '15%', bg: '#F59E0B', delay: '0s' },
  { top: '18%', left: '82%', bg: '#10B981', delay: '0.1s' },
  { top: '28%', left: '28%', bg: '#6366F1', delay: '0.2s' },
  { top: '24%', left: '68%', bg: '#EC4899', delay: '0.15s' },
  { top: '65%', left: '18%', bg: '#34D399', delay: '0.05s' },
  { top: '72%', left: '78%', bg: '#FBBF24', delay: '0.25s' },
  { top: '78%', left: '38%', bg: '#818CF8', delay: '0.18s' },
  { top: '14%', left: '52%', bg: '#F43F5E', delay: '0.12s' },
];

export default function CongratulationBurst({
  celebration,
  userName = 'Student',
  onClose,
}) {
  if (!celebration) return null;

  return (
    <div
      className="fixed inset-0 z-[120] flex items-center justify-center bg-slate-950/90 backdrop-blur-md p-5 overflow-hidden"
      role="dialog"
      aria-modal="true"
    >
      {/* Confetti Particles */}
      {CONFETTI_SPOTS.map((c, idx) => (
        <span
          key={idx}
          className="pointer-events-none absolute h-4 w-4 rounded-sm animate-bounce opacity-85"
          style={{
            top: c.top,
            left: c.left,
            backgroundColor: c.bg,
            animationDelay: c.delay,
          }}
        />
      ))}

      <div className="relative w-full max-w-lg rounded-3xl border-2 border-amber-400/60 bg-gradient-to-b from-[#13192D] to-[#0B0F1C] p-8 text-center text-white shadow-2xl space-y-5 animate-pop-scale">
        <button
          type="button"
          onClick={onClose}
          className="absolute top-4 right-4 rounded-xl p-2 text-slate-400 hover:text-white cursor-pointer"
          aria-label="Close celebration overlay"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Growing Brain SVG Character */}
        <div className="flex justify-center">
          <div className="relative h-28 w-28 rounded-full bg-gradient-to-br from-emerald-500/25 to-indigo-500/25 border border-emerald-400/40 flex items-center justify-center shadow-[0_0_45px_rgba(52,211,153,0.4)]">
            <svg viewBox="0 0 100 100" className="w-20 h-20" fill="none">
              <path
                d="M50 22C36 22 26 31 26 44C20 47 18 57 24 64C24 73 33 78 44 78H48V22H50Z"
                fill="#F472B6"
                stroke="#FDE68A"
                strokeWidth="2.5"
              />
              <path
                d="M50 22C64 22 74 31 74 44C80 47 82 57 76 64C76 73 67 78 56 78H52V22H50Z"
                fill="#EC4899"
                stroke="#FDE68A"
                strokeWidth="2.5"
              />
              <circle cx="40" cy="48" r="3" fill="#0F172A" />
              <circle cx="60" cy="48" r="3" fill="#0F172A" />
              <path
                d="M42 58C45 63 55 63 58 58"
                stroke="#0F172A"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </svg>
          </div>
        </div>

        <div className="inline-flex items-center gap-2 rounded-full bg-amber-400/20 border border-amber-300/50 px-4 py-1.5 font-mono text-sm font-extrabold text-amber-300">
          <Sparkles className="w-4 h-4" />
          +{celebration.xpAmount || 10} XP BOOST!
        </div>

        <h2 className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-white">
          {celebration.title || `CONGRATULATIONS, ${userName.toUpperCase()}!`}
        </h2>

        <p className="text-base text-slate-200 leading-relaxed">
          {celebration.subtitle}
        </p>

        {celebration.badgeTitle && (
          <div className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500/20 border border-emerald-400/50 px-4 py-2 text-sm font-extrabold text-emerald-200">
            <Award className="w-4 h-4" /> {celebration.badgeTitle}
          </div>
        )}

        <div className="pt-2">
          <button
            type="button"
            onClick={onClose}
            className="w-full rounded-2xl bg-gradient-to-r from-emerald-500 to-indigo-500 hover:from-emerald-400 hover:to-indigo-400 text-slate-950 font-extrabold py-3.5 text-base shadow-lg cursor-pointer min-h-[48px]"
          >
            Awesome, Continue!
          </button>
        </div>
      </div>
    </div>
  );
}
