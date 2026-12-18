import React from 'react';
import { CheckCircle2, Lock, X, Zap } from 'lucide-react';

const XP_RULES = [
  {
    action: 'Complete Setup / Profile Details',
    xp: '+10 XP',
    rule: 'Awarded once when saving your onboarding setup.',
  },
  {
    action: 'Complete Full Focus Sprint',
    xp: '+10 / +15 / +20+ XP',
    rule: '25m = +10 XP • 45m = +15 XP • +5 XP per extra 15m (60m = +20, 75m = +25). Full timer finish required; 0 XP if quit early!',
  },
  {
    action: 'Log Study Session (F1)',
    xp: '+1 XP',
    rule: 'Each validated study log entry saved.',
  },
  {
    action: 'Authentic Desk Polaroid',
    xp: '+1 XP',
    rule: 'Snap or upload desk proof right after finishing a Focus Sprint.',
  },
  {
    action: 'Complete Plan Task',
    xp: '+5 XP (+10 XP Bonus)',
    rule: 'Creating a task gives 0 XP. Marking 1 task complete = +5 XP. Finishing ALL tasks for a day unlocks +10 XP Bonus (once/day).',
  },
  {
    action: 'Complete Mock Test (60m / 180m)',
    xp: '+20 XP',
    rule: 'Saved with strictly validated Marks Obtained & Improvement reflection.',
  },
  {
    action: 'PYQ Quiz & Mistake Mastery',
    xp: '+2 XP / -1 XP',
    rule: 'Each right PYQ quiz answer gives +2 XP and each wrong answer deducts -1 XP. Mastering an error in Mistake Notebook = +2 XP!',
  },
];

export default function XpManualModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-[95] flex items-center justify-center bg-slate-950/75 backdrop-blur-sm p-4 overflow-y-auto"
      role="dialog"
      aria-modal="true"
    >
      <div className="w-full max-w-lg rounded-3xl bg-[var(--ss-surface)] border border-[var(--ss-border)] p-6 shadow-2xl space-y-5 my-auto animate-pop-scale">
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-2.5">
            <span className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-amber-400 to-indigo-600 text-white shadow">
              <Zap className="w-5 h-5" />
            </span>
            <div>
              <h2 className="font-display text-xl font-extrabold">
                XP Rules &amp; Strict Focus Manual
              </h2>
              <p className="text-xs text-slate-500 dark:text-slate-400">
                100% merit-based rewards — zero fake XP farming
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            className="rounded-lg p-1.5 text-slate-400 hover:text-rose-500 cursor-pointer"
            aria-label="Close XP manual"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="space-y-2.5">
          {XP_RULES.map((item) => (
            <div
              key={item.action}
              className="rounded-2xl border border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 p-3.5 flex items-start justify-between gap-3"
            >
              <div className="space-y-0.5">
                <div className="text-sm font-extrabold flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
                  {item.action}
                </div>
                <p className="text-xs text-slate-500 dark:text-slate-400 leading-relaxed">
                  {item.rule}
                </p>
              </div>
              <span className="shrink-0 rounded-lg bg-amber-500/15 border border-amber-400/40 px-2.5 py-1 font-mono text-xs font-extrabold text-amber-500">
                {item.xp}
              </span>
            </div>
          ))}
        </div>

        <div className="rounded-2xl border border-rose-500/40 bg-rose-500/10 p-3.5 flex items-start gap-2.5 text-xs text-rose-500 dark:text-rose-200">
          <Lock className="w-4 h-4 text-rose-500 shrink-0 mt-0.5" />
          <div>
            <strong>Strict Focus Lock Rule:</strong> Early completion is hidden when Strict Lock is ON. Leaving fullscreen or switching tabs warns immediately—quitting early awards <strong>0 XP</strong>.
          </div>
        </div>
      </div>
    </div>
  );
}
