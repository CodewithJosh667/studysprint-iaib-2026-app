import React, { useState } from 'react';
import {
  Bot,
  Compass,
  Play,
  Send,
  Sparkles,
  X,
} from 'lucide-react';
import CuriousMascot from './CuriousMascot';

const PROMPT_CHIPS = [
  'Which chapter is weakest?',
  'What should I study right now?',
  'How am I doing this week?',
  'Check my XP & streak',
];

export default function CuriousGuide({
  isOpen,
  onToggle,
  profile,
  weeklyStats,
  weakestAnalysis,
  inactivityAlerts,
  mistakes,
  xp,
  level,
  streak,
  onNavigateTab,
  onLaunchFocus,
  onStartTour,
  onStartSimulation,
}) {
  const [input, setInput] = useState('');
  const [thinking, setThinking] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 'init',
      role: 'bot',
      text: `Hey ${profile?.name || 'Student'}! I'm Curious, your zero-API-key local study coach. Ask me anything about your weakest chapters, weekly hours, or alerts!`,
    },
  ]);

  const unmasteredMistakes = (mistakes || []).filter((m) => !m.mastered);

  const buildLocalCoachReply = (questionText) => {
    const q = questionText.toLowerCase();
    const topWeak = weakestAnalysis?.topChapter;

    if (q.includes('weak') || q.includes('chapter') || q.includes('improve')) {
      if (weakestAnalysis?.isEmpty) {
        return {
          text: 'Your diagnostics are clean at True Zero State! Log a study session (F1) or try a few PYQs so I can detect weak chapters accurately.',
          actionLabel: 'Open PYQ Gym',
          actionFn: () => onNavigateTab('pyq', 'practice'),
        };
      }
      if (!topWeak) {
        const lowSub = weakestAnalysis?.lowestSubject;
        return {
          text: `All your chapters pass the quality gate right now! Your lowest average confidence subject is ${
            lowSub?.subject || 'N/A'
          } (${lowSub?.avgConfidence || '-'}/5). Try a Hard PYQ set to level up!`,
          actionLabel: 'Solve Hard PYQs',
          actionFn: () => onNavigateTab('pyq', 'practice'),
        };
      }
      return {
        text: `Your #1 weakest chapter is ${topWeak.subject} — "${topWeak.chapter}" (Weakness Score ${topWeak.weaknessScore}/100: ${topWeak.reasons.join(', ')}). Launch a 45m Focus sprint on it right now!`,
        actionLabel: `Fix ${topWeak.subject} in Focus`,
        actionFn: () => onLaunchFocus(topWeak.subject, topWeak.chapter),
      };
    }

    if (q.includes('right now') || q.includes('next') || q.includes('study')) {
      if (inactivityAlerts.length > 0) {
        const firstAlert = inactivityAlerts[0];
        return {
          text: `Priority Alert: ${firstAlert.headline || firstAlert.message} Knock out a quick 25m sprint in ${firstAlert.subject} to clear the 3-day inactivity warning.`,
          actionLabel: `Start ${firstAlert.subject} Sprint`,
          actionFn: () => onLaunchFocus(firstAlert.subject, `${firstAlert.subject} Recovery`),
        };
      }
      if (unmasteredMistakes.length > 0) {
        return {
          text: `You have ${unmasteredMistakes.length} unmastered item(s) waiting in your Mistake Notebook! Retry them to earn +2 XP mastery rewards.`,
          actionLabel: 'Open Mistake Notebook',
          actionFn: () => onNavigateTab('pyq', 'mistakes'),
        };
      }
      if (topWeak) {
        return {
          text: `Jump into a 45m Deep Focus sprint on "${topWeak.chapter}" (${topWeak.subject}) to lift its confidence score.`,
          actionLabel: 'Launch Focus',
          actionFn: () => onLaunchFocus(topWeak.subject, topWeak.chapter),
        };
      }
      return {
        text: `Lock in a 25m Focus Sprint (+10 XP) to build momentum on your ${profile?.examStream || 'JEE'} plan today!`,
        actionLabel: 'Open Focus Zone',
        actionFn: () => onNavigateTab('focus'),
      };
    }

    if (q.includes('xp') || q.includes('streak') || q.includes('badge')) {
      return {
        text: `You're currently Level ${level} with ${xp} XP and a ${streak}-day study streak! Complete 25m/45m/60m Focus sprints (+10/+15/+20 XP) and unlock all 9 Badges.`,
        actionLabel: 'View Proof of Work Vault',
        actionFn: () => onNavigateTab('achievements'),
      };
    }

    return {
      text: `In the last 7 days, you've logged ${weeklyStats?.totalHours7d || 0}h toward your ${weeklyStats?.goalHours || 14}h weekly target (${weeklyStats?.progressPct || 0}%). You also have ${unmasteredMistakes.length} unmastered error(s) in your Mistake Notebook.`,
      actionLabel: 'Open Alerts & Lag Radar',
      actionFn: () => onNavigateTab('alerts'),
    };
  };

  const askQuestion = (textToAsk) => {
    const clean = textToAsk.trim();
    if (!clean || thinking) return;
    const userMsg = { id: `u_${Date.now()}`, role: 'user', text: clean };
    setMessages((m) => [...m, userMsg]);
    setInput('');
    setThinking(true);

    setTimeout(() => {
      const reply = buildLocalCoachReply(clean);
      setMessages((m) => [
        ...m,
        { id: `b_${Date.now()}`, role: 'bot', ...reply },
      ]);
      setThinking(false);
    }, 850);
  };

  return (
    <>
      {/* Floating Corner Curious Button */}
      <button
        type="button"
        onClick={onToggle}
        aria-label="Open Curious AI Study Coach"
        className="fixed bottom-20 md:bottom-6 right-4 z-[80] group flex items-center gap-2 rounded-full border-2 border-indigo-400/60 bg-slate-900/95 text-white pl-2 pr-4 py-1.5 shadow-2xl hover:scale-105 transition-transform cursor-pointer"
      >
        <CuriousMascot
          mood={inactivityAlerts.length > 0 ? 'angry' : 'idle'}
          size="xs"
        />
        <span className="text-xs font-extrabold tracking-wide">Ask Curious</span>
      </button>

      {/* Glass AI Coach Drawer */}
      {isOpen && (
        <div
          className="fixed bottom-20 md:bottom-20 right-4 z-[90] w-[calc(100vw-2rem)] sm:w-96 rounded-3xl border border-indigo-400/40 bg-[#0D1222]/95 text-white shadow-2xl backdrop-blur-xl flex flex-col overflow-hidden"
          role="dialog"
          aria-label="Curious Study Coach"
        >
          <div className="bg-gradient-to-r from-indigo-700 to-violet-700 px-4 py-3 flex items-center justify-between gap-2">
            <div className="flex items-center gap-2.5">
              <CuriousMascot mood="walking" size="xs" />
              <div>
                <div className="text-sm font-extrabold">Curious Study Coach</div>
                <div className="text-xs text-indigo-100">
                  Live localStorage Coach • 0 API Keys
                </div>
              </div>
            </div>
            <button
              type="button"
              onClick={onToggle}
              className="rounded-lg p-1.5 hover:bg-white/15 cursor-pointer"
              aria-label="Close Curious Drawer"
            >
              <X className="w-4 h-4" />
            </button>
          </div>

          {/* Tour & Guided Simulation Shortcuts */}
          <div className="px-4 py-2.5 bg-black/30 border-b border-white/[0.08] flex flex-wrap gap-2">
            <button
              type="button"
              onClick={onStartTour}
              className="inline-flex items-center gap-1.5 rounded-xl bg-rose-600 hover:bg-rose-500 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              <Compass className="w-3.5 h-3.5" /> Take Tour
            </button>
            <button
              type="button"
              onClick={onStartSimulation}
              className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 text-xs font-bold cursor-pointer"
            >
              <Play className="w-3.5 h-3.5 fill-current" /> Run Guided Simulation
            </button>
          </div>

          {/* Messages */}
          <div className="p-4 space-y-3 max-h-72 overflow-y-auto">
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={`rounded-2xl p-3 text-sm leading-relaxed space-y-2 ${
                  msg.role === 'user'
                    ? 'bg-indigo-600 text-white ml-8'
                    : 'bg-white/[0.06] text-slate-100 mr-4 border border-white/[0.08]'
                }`}
              >
                <p>{msg.text}</p>
                {msg.actionLabel && msg.actionFn && (
                  <button
                    type="button"
                    onClick={() => {
                      msg.actionFn();
                      onToggle();
                    }}
                    className="inline-flex items-center gap-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-3 py-1.5 text-xs font-extrabold cursor-pointer"
                  >
                    <Sparkles className="w-3.5 h-3.5" /> {msg.actionLabel}
                  </button>
                )}
              </div>
            ))}

            {thinking && (
              <div className="rounded-2xl bg-indigo-500/20 border border-indigo-400/30 p-3 text-xs font-bold text-indigo-200 flex items-center gap-2">
                <Bot className="w-4 h-4 animate-pulse text-emerald-400" />
                <span>Curious is thinking...</span>
              </div>
            )}
          </div>

          {/* Quick Prompt Chips */}
          <div className="px-4 pb-2 flex gap-1.5 overflow-x-auto no-scrollbar">
            {PROMPT_CHIPS.map((chip) => (
              <button
                key={chip}
                type="button"
                onClick={() => askQuestion(chip)}
                className="shrink-0 rounded-full border border-indigo-400/35 bg-white/5 hover:bg-indigo-500/25 px-3 py-1.5 text-xs font-bold text-indigo-200 cursor-pointer"
              >
                {chip}
              </button>
            ))}
          </div>

          {/* Input */}
          <form
            onSubmit={(e) => {
              e.preventDefault();
              askQuestion(input);
            }}
            className="p-3 border-t border-white/[0.08] flex gap-2"
          >
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask Curious anything..."
              className="flex-1 rounded-xl bg-black/40 border border-white/[0.1] px-3 py-2 text-sm text-white placeholder:text-slate-400"
            />
            <button
              type="submit"
              disabled={!input.trim() || thinking}
              className="rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 p-2.5 text-white cursor-pointer"
              aria-label="Send message to Curious"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
