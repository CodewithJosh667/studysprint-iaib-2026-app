import React, { useCallback, useEffect, useState } from 'react';
import { ChevronLeft, ChevronRight, Pause, Play, X } from 'lucide-react';
import CuriousMascot from './CuriousMascot';

const TOUR_STEPS = [
  {
    selector: '[data-tour="xp-bar"]',
    fallbackSelector: '#tour-xp-bar',
    tab: 'home',
    section: 'Top XP Bar',
    speech:
      'Watch your Level & merit XP bar climb as you check off tasks, sprints, and PYQs!',
  },
  {
    selector: '[data-tour="sidebar"]',
    fallbackSelector: '#tour-fkeys',
    tab: 'home',
    section: 'Navigation Sidebar',
    speech:
      'Switch cleanly between Home, Focus, Log, Plan, Mocks, PYQ & Alerts—or collapse distractions via ⋯.',
  },
  {
    selector: '[data-tour="kpi-cards"]',
    fallbackSelector: '#tour-dashboard',
    tab: 'home',
    section: 'Dashboard Metrics',
    speech:
      'Track Today Studied, Weak-Topic Time, and strict 7-Day Rolling Hours toward your weekly target.',
  },
  {
    selector: '[data-tour="ring-calendar"]',
    fallbackSelector: '#tour-dashboard',
    tab: 'home',
    section: '7-Day Ring Calendar',
    speech:
      'Every past 0m day glows rose as missed, while active days light up emerald green!',
  },
  {
    selector: '[data-tour="focus-nav"]',
    fallbackSelector: '#tour-focus',
    tab: 'focus',
    section: 'Focus Sprint Zone',
    speech:
      'Launch sprints with Strict Lock mode and unlock the Giant Full-Screen Brain celebration!',
  },
  {
    selector: '[data-tour="log-nav"]',
    fallbackSelector: '#tour-log',
    tab: 'log',
    section: 'Study Log & Subject Tabs',
    speech:
      'F1 saves entries with exact date & hour straight into each isolated Subject Tab!',
  },
  {
    selector: '[data-tour="plan-nav"]',
    fallbackSelector: '#tour-plan',
    tab: 'plan',
    section: 'Checkable To-Do & 30m Plan',
    speech:
      'Check off daily tasks here for +5 XP & birthday confetti bursts, and paint 30-min time blocks!',
  },
  {
    selector: '[data-tour="alerts-nav"]',
    fallbackSelector: '#tour-alerts',
    tab: 'alerts',
    section: 'Smart Lag Radar (F6)',
    speech:
      'Critical inactivity, weakest chapters, rescue dose pace, and mistake spikes all resolve in 1 click!',
  },
];

function findVisibleTargetRect(selector, fallbackSelector) {
  const tryFind = (sel) => {
    if (!sel) return null;
    const nodes = document.querySelectorAll(sel);
    for (let i = 0; i < nodes.length; i += 1) {
      const r = nodes[i].getBoundingClientRect();
      if (r.width > 4 && r.height > 4) {
        return { el: nodes[i], rect: r };
      }
    }
    return null;
  };
  return tryFind(selector) || tryFind(fallbackSelector);
}

export default function CuriousTourOverlay({
  isOpen,
  mode = 'tour',
  onNavigateTab,
  onClose,
}) {
  const [introAccepted, setIntroAccepted] = useState(mode === 'simulation');
  const [stepIdx, setStepIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [spotlightRect, setSpotlightRect] = useState(null);
  const [walkerPos, setWalkerPos] = useState({ left: 24, top: 140 });

  useEffect(() => {
    if (isOpen) {
      setStepIdx(0);
      setPaused(false);
      setIntroAccepted(mode === 'simulation');
    }
  }, [isOpen, mode]);

  const currentStep = TOUR_STEPS[stepIdx] || TOUR_STEPS[0];

  const measureAndMoveCurious = useCallback(() => {
    const found = findVisibleTargetRect(
      currentStep.selector,
      currentStep.fallbackSelector
    );
    const vw = window.innerWidth;
    const vh = window.innerHeight;
    const cardW = Math.min(340, vw - 24);
    const cardH = 148;

    if (!found) {
      setSpotlightRect(null);
      setWalkerPos({
        left: Math.max(12, Math.round((vw - cardW) / 2)),
        top: Math.max(80, Math.round((vh - cardH) / 2)),
      });
      return;
    }

    const r = found.rect;
    const pad = 6;
    const spot = {
      left: Math.max(4, Math.round(r.left - pad)),
      top: Math.max(4, Math.round(r.top - pad)),
      width: Math.min(vw - 8, Math.round(r.width + pad * 2)),
      height: Math.min(vh - 8, Math.round(r.height + pad * 2)),
    };
    setSpotlightRect(spot);

    // Position walking Curious right beside or cleanly below/above target
    let targetLeft = r.right + 16;
    let targetTop = r.top + r.height / 2 - 54;

    if (targetLeft + cardW > vw - 16) {
      // Place below or above instead of overflowing right
      targetLeft = r.left + r.width / 2 - cardW / 2;
      if (r.bottom + cardH + 20 < vh - 80) {
        targetTop = r.bottom + 14;
      } else if (r.top - cardH - 16 > 24) {
        targetTop = r.top - cardH - 14;
      } else {
        targetTop = Math.max(20, vh - cardH - 96);
      }
    }

    setWalkerPos({
      left: Math.max(12, Math.min(vw - cardW - 12, Math.round(targetLeft))),
      top: Math.max(16, Math.min(vh - cardH - 88, Math.round(targetTop))),
    });
  }, [currentStep]);

  // Switch tabs, scroll target into view, then smoothly glide Curious beside target
  useEffect(() => {
    if (!isOpen || !introAccepted) return undefined;
    onNavigateTab?.(currentStep.tab);

    const scrollTimer = setTimeout(() => {
      const found = findVisibleTargetRect(
        currentStep.selector,
        currentStep.fallbackSelector
      );
      if (found?.el) {
        found.el.scrollIntoView?.({ behavior: 'smooth', block: 'center' });
      }
    }, 80);

    const measureTimer = setTimeout(() => {
      measureAndMoveCurious();
    }, 240);

    window.addEventListener('resize', measureAndMoveCurious);
    return () => {
      clearTimeout(scrollTimer);
      clearTimeout(measureTimer);
      window.removeEventListener('resize', measureAndMoveCurious);
    };
  }, [isOpen, introAccepted, currentStep, onNavigateTab, measureAndMoveCurious]);

  // Auto-advance during Guided Simulation
  useEffect(() => {
    if (!isOpen || !introAccepted || mode !== 'simulation' || paused) {
      return undefined;
    }
    const id = setInterval(() => {
      setStepIdx((prev) => {
        if (prev + 1 >= TOUR_STEPS.length) {
          onClose?.();
          return prev;
        }
        return prev + 1;
      });
    }, 3200);
    return () => clearInterval(id);
  }, [isOpen, introAccepted, mode, paused, onClose]);

  // Keyboard navigation: Esc, ArrowRight, ArrowLeft
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (e) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose?.();
      } else if (introAccepted && e.key === 'ArrowRight') {
        e.preventDefault();
        if (stepIdx + 1 >= TOUR_STEPS.length) {
          onClose?.();
        } else {
          setStepIdx((s) => s + 1);
        }
      } else if (introAccepted && e.key === 'ArrowLeft') {
        e.preventDefault();
        setStepIdx((s) => Math.max(0, s - 1));
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [isOpen, introAccepted, stepIdx, onClose]);

  if (!isOpen) return null;

  // =========================================================================
  // 1. STUDYSPRINT/OS 1.0 TERMINAL INTRO SCREEN
  // =========================================================================
  if (!introAccepted) {
    return (
      <div
        className="fixed inset-0 z-[130] flex flex-col items-center justify-center bg-[#090B12] text-white p-6 overflow-hidden scanline-grid"
        role="dialog"
        aria-modal="true"
      >
        <div className="absolute top-6 left-6 font-mono text-xs sm:text-sm space-y-1 text-slate-400">
          <div className="text-white font-bold">STUDYSPRINT/OS 1.0</div>
          <div>&gt; waking up Curious...</div>
          <div>&gt; borrowing your screen...</div>
          <div className="text-rose-400 font-bold">&gt; ready</div>
        </div>

        <div className="max-w-md w-full text-center space-y-6">
          <div className="flex justify-center">
            <CuriousMascot mood="walking" size="lg" />
          </div>

          <div className="rounded-3xl border border-white/[0.08] bg-[#111625] p-6 shadow-2xl space-y-5">
            <p className="font-display text-xl font-extrabold text-white">
              Can I borrow your screen for a minute? I&apos;ll drive, you watch.
            </p>
            <div className="flex flex-wrap items-center justify-center gap-3">
              <button
                type="button"
                onClick={() => setIntroAccepted(true)}
                className="rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-5 py-3 text-sm font-extrabold cursor-pointer shadow-lg"
              >
                Yes, let&apos;s go!
              </button>
              <button
                type="button"
                onClick={onClose}
                className="rounded-xl bg-white/[0.06] border border-white/[0.08] hover:bg-white/[0.12] text-slate-200 px-5 py-3 text-sm font-bold cursor-pointer"
              >
                Skip &amp; Explore
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 2. REAL SPOTLIGHT CUTOUT + PHYSICALLY WALKING CURIOUS ROBOT
  // =========================================================================
  return (
    <div className="fixed inset-0 z-[130] pointer-events-none">
      {/* Spotlight Cutout Ring (or soft dark backdrop if rect missing) */}
      {spotlightRect ? (
        <div
          aria-hidden="true"
          style={{
            position: 'fixed',
            left: `${spotlightRect.left}px`,
            top: `${spotlightRect.top}px`,
            width: `${spotlightRect.width}px`,
            height: `${spotlightRect.height}px`,
            borderRadius: '18px',
            border: '2px solid rgba(129, 140, 248, 0.85)',
            boxShadow: '0 0 0 9999px rgba(5, 8, 18, 0.74)',
            transition: 'all 550ms cubic-bezier(0.22, 1, 0.36, 1)',
          }}
        />
      ) : (
        <div className="fixed inset-0 bg-[#050812]/75" />
      )}

      {/* Physically Walking Curious Robot + Speech Bubble */}
      <div
        id="curious-tour-walker"
        style={{
          position: 'fixed',
          left: `${walkerPos.left}px`,
          top: `${walkerPos.top}px`,
          width: 'min(340px, calc(100vw - 24px))',
          transition:
            'left 700ms cubic-bezier(0.22, 1, 0.36, 1), top 700ms cubic-bezier(0.22, 1, 0.36, 1)',
        }}
        className="pointer-events-auto z-20"
      >
        <div className="rounded-3xl border border-indigo-400/35 bg-[#111625]/95 backdrop-blur-xl p-4 text-white shadow-2xl flex items-start gap-3">
          <CuriousMascot mood="walking" size="sm" className="shrink-0" />
          <div className="min-w-0 flex-1 space-y-1">
            <div className="flex items-center justify-between gap-2">
              <span className="text-xs font-extrabold uppercase tracking-wider text-rose-400">
                Step {stepIdx + 1}/{TOUR_STEPS.length} • {currentStep.section}
              </span>
              <button
                type="button"
                onClick={onClose}
                className="rounded-lg p-1 text-slate-400 hover:text-white cursor-pointer"
                aria-label="Exit guided tour"
              >
                <X className="w-4 h-4" />
              </button>
            </div>
            <p className="text-sm font-bold text-slate-100 leading-snug">
              {currentStep.speech}
            </p>
          </div>
        </div>
      </div>

      {/* Bottom Floating Tour Controls */}
      <div className="pointer-events-auto fixed bottom-4 left-1/2 -translate-x-1/2 z-30 w-[calc(100vw-1.5rem)] max-w-xl rounded-2xl border border-white/[0.1] bg-[#111625]/95 backdrop-blur-xl px-3.5 py-2.5 shadow-2xl flex flex-wrap items-center justify-between gap-2 text-white">
        <span className="inline-flex items-center gap-1.5 rounded-lg bg-rose-600 px-2.5 py-1 text-xs font-extrabold">
          Curious Tour
        </span>

        <div className="hidden sm:flex items-center gap-1">
          {TOUR_STEPS.map((s, i) => (
            <button
              key={s.section}
              type="button"
              onClick={() => setStepIdx(i)}
              aria-label={`Go to step ${i + 1}`}
              className={`h-2 rounded-full transition-all cursor-pointer ${
                i === stepIdx
                  ? 'w-5 bg-rose-500'
                  : i < stepIdx
                  ? 'w-2.5 bg-emerald-500'
                  : 'w-2.5 bg-slate-700'
              }`}
            />
          ))}
        </div>

        <div className="flex items-center gap-2 ml-auto">
          {mode === 'simulation' && (
            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              className="rounded-xl bg-white/[0.08] hover:bg-white/[0.15] p-2 text-white cursor-pointer"
              aria-label={paused ? 'Resume simulation' : 'Pause simulation'}
            >
              {paused ? <Play className="w-4 h-4" /> : <Pause className="w-4 h-4" />}
            </button>
          )}
          <button
            type="button"
            disabled={stepIdx === 0}
            onClick={() => setStepIdx((s) => Math.max(0, s - 1))}
            className="inline-flex items-center gap-1 rounded-xl bg-white/[0.08] hover:bg-white/[0.15] disabled:opacity-35 px-2.5 py-2 text-xs font-bold cursor-pointer"
            aria-label="Previous step"
          >
            <ChevronLeft className="w-4 h-4" /> Prev
          </button>
          <button
            type="button"
            onClick={() => {
              if (stepIdx + 1 >= TOUR_STEPS.length) {
                onClose?.();
              } else {
                setStepIdx((s) => s + 1);
              }
            }}
            className="inline-flex items-center gap-1 rounded-xl bg-rose-600 hover:bg-rose-500 px-3.5 py-2 text-xs font-extrabold cursor-pointer"
          >
            {stepIdx + 1 >= TOUR_STEPS.length ? 'Finish' : 'Next'}
            <ChevronRight className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={onClose}
            className="inline-flex items-center gap-1 rounded-xl border border-white/[0.1] px-3 py-2 text-xs font-bold text-slate-300 hover:text-white cursor-pointer"
          >
            Skip <kbd className="font-mono text-xs text-slate-400">Esc</kbd>
          </button>
        </div>
      </div>
    </div>
  );
}
