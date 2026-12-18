import React, { useMemo, useRef, useState } from 'react';
import {
  AlertTriangle,
  ArrowRight,
  Camera,
  CheckCircle2,
  Lock,
  Pause,
  Play,
  ShieldAlert,
  Sparkles,
  StopCircle,
  Unlock,
  Upload,
} from 'lucide-react';
import {
  calculateFocusXp,
  compressImageFileToDataUrl,
  compressVideoFrameToDataUrl,
} from '../utils/gamification';
import { formatMinutesAsHoursMins } from '../utils/dateUtils';
import CuriousMascot from './CuriousMascot';

const ACTIVITY_TAGS = [
  'Self Study',
  'Lecture',
  'Practice',
  'Revision',
  'Problem Solving',
];

const QUICK_PRESETS = [
  { label: '25m Sprint', mins: 25 },
  { label: '45m Deep', mins: 45 },
  { label: '60m Focus', mins: 60 },
  { label: '90m Marathon', mins: 90 },
];

export default function FocusTab({
  focusSession,
  subjects,
  dailyTargetHours,
  studyLogs,
  profile,
  todayStr,
  onUpdateFocusSetup,
  onStartFocus,
  onPauseToggle,
  onCompleteFocusEarly,
  onRequestQuitFocus,
  onDismissCheatWarning,
  onConfirmQuitZeroXp,
  onSaveDeskPolaroid,
  onSaveDailyQuote,
  onContinueToLog,
  onResetFocusCompletion,
}) {
  const [durationInput, setDurationInput] = useState(
    String(focusSession.durationMins || 25)
  );
  const [durationError, setDurationError] = useState('');
  const [cameraOpen, setCameraOpen] = useState(false);
  const [cameraError, setCameraError] = useState('');
  const [quoteText, setQuoteText] = useState('');
  const [quoteSaved, setQuoteSaved] = useState(false);

  const videoRef = useRef(null);
  const streamRef = useRef(null);
  const fileInputRef = useRef(null);

  const todayMinutesStudied = useMemo(
    () =>
      (studyLogs || [])
        .filter((l) => l.date === todayStr)
        .reduce((acc, l) => acc + Number(l.minutes || 0), 0),
    [studyLogs, todayStr]
  );

  const dailyTargetMinutes = Math.max(30, Number(dailyTargetHours || 2) * 60);

  const validateCustomDuration = (rawValue) => {
    setDurationInput(rawValue);
    const trimmed = String(rawValue).trim();
    if (!trimmed) {
      setDurationError('Please enter a duration between 1 and 360 minutes.');
      return null;
    }
    if (!/^\d+$/.test(trimmed)) {
      setDurationError(
        'You are giving invalid input: Enter a whole number from 1 to 360 minutes.'
      );
      return null;
    }
    const num = Number(trimmed);
    if (num < 1 || num > 360) {
      setDurationError(
        'You are giving invalid input: Duration must be between 1 and 360 minutes.'
      );
      return null;
    }
    setDurationError('');
    onUpdateFocusSetup({ durationMins: num });
    return num;
  };

  const handleLaunchSprint = () => {
    const valid = validateCustomDuration(durationInput);
    if (!valid) return;
    onStartFocus({ durationMins: valid });
  };

  const stopCamera = () => {
    try {
      streamRef.current?.getTracks?.().forEach((t) => t.stop());
      streamRef.current = null;
    } catch {
      // ignore
    }
    setCameraOpen(false);
  };

  const handleOpenCamera = async () => {
    setCameraError('');
    if (!navigator.mediaDevices?.getUserMedia) {
      setCameraError('Camera unavailable here — please use Upload Photo instead.');
      return;
    }
    try {
      const stream = await navigator.mediaDevices.getUserMedia({
        video: { facingMode: 'environment' },
        audio: false,
      });
      streamRef.current = stream;
      setCameraOpen(true);
      setTimeout(() => {
        if (videoRef.current) {
          videoRef.current.srcObject = stream;
          videoRef.current.play?.().catch?.(() => {});
        }
      }, 100);
    } catch {
      setCameraError(
        'Camera permission denied or unavailable — upload a desk image below.'
      );
    }
  };

  const handleSnapCameraPhoto = () => {
    if (!videoRef.current) return;
    const dataUrl = compressVideoFrameToDataUrl(videoRef.current, 420, 0.6);
    if (dataUrl) {
      onSaveDeskPolaroid(
        dataUrl,
        typeof focusSession.completedMinutes === 'number'
          ? focusSession.completedMinutes
          : 0,
        focusSession.subject
      );
      stopCamera();
    } else {
      setCameraError('Could not capture frame — try Upload Photo.');
    }
  };

  const handleFileUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setCameraError('');
    try {
      const dataUrl = await compressImageFileToDataUrl(file, 420, 0.6);
      onSaveDeskPolaroid(
        dataUrl,
        typeof focusSession.completedMinutes === 'number'
          ? focusSession.completedMinutes
          : 0,
        focusSession.subject
      );
    } catch {
      setCameraError('Could not read selected image.');
    }
  };

  const handleSaveMotivationQuote = () => {
    if (!quoteText.trim()) return;
    onSaveDailyQuote(todayStr, quoteText.trim());
    setQuoteSaved(true);
  };

  // =========================================================================
  // 1. STRICT LOCK ANTI-CHEAT OVERLAY (0 XP EARLY QUIT WARNING)
  // =========================================================================
  const renderCheatWarningModal = () => {
    if (!focusSession.cheatWarning) return null;
    return (
      <div
        className="fixed inset-0 z-[135] flex items-center justify-center bg-slate-950/95 backdrop-blur-lg p-5"
        role="alertdialog"
        aria-modal="true"
      >
        <div className="w-full max-w-md rounded-3xl border border-rose-500/40 bg-[#140B10] p-7 text-center shadow-2xl space-y-5">
          <div className="flex justify-center">
            <CuriousMascot mood="angry" size="lg" />
          </div>
          <div className="inline-flex items-center gap-2 rounded-full bg-rose-500/15 border border-rose-500/30 px-4 py-1 text-xs font-extrabold uppercase tracking-wider text-rose-300">
            <ShieldAlert className="w-4 h-4" /> Strict Focus Lock
          </div>
          <h2 className="font-display text-2xl font-extrabold text-white">
            You are in Strict Focus Mode. Quitting early awards 0 XP.
          </h2>
          <p className="text-base text-rose-200 leading-relaxed">
            Stay locked inside your sprint until the timer completes to earn{' '}
            <strong className="font-mono text-amber-300">
              +{calculateFocusXp(focusSession.durationMins)} XP
            </strong>
            .
          </p>
          <div className="flex flex-col sm:flex-row gap-3 pt-2">
            <button
              type="button"
              onClick={onDismissCheatWarning}
              className="flex-1 rounded-2xl bg-emerald-600 hover:bg-emerald-500 text-white py-3.5 px-4 text-base font-extrabold cursor-pointer min-h-[48px]"
            >
              Stay Locked
            </button>
            <button
              type="button"
              onClick={onConfirmQuitZeroXp}
              className="flex-1 rounded-2xl border border-rose-500/35 bg-rose-950/60 hover:bg-rose-900 text-rose-200 py-3.5 px-4 text-base font-bold cursor-pointer min-h-[48px]"
            >
              Quit with 0 XP
            </button>
          </div>
        </div>
      </div>
    );
  };

  // =========================================================================
  // 2. FULL-SCREEN GIANT ANIMATED BRAIN CELEBRATION STAGE (fixed inset-0 z-[120])
  // =========================================================================
  if (focusSession.completedStage) {
    const projectedMins =
      todayMinutesStudied + (focusSession.completedMinutes || 0);
    const pct = Math.min(100, Math.round((projectedMins / dailyTargetMinutes) * 100));

    return (
      <div
        className="fixed inset-0 z-[120] w-screen h-screen overflow-y-auto bg-gradient-to-br from-[#041411] via-[#07211A] to-[#090D16] text-white"
        role="dialog"
        aria-modal="true"
        aria-label="Focus Sprint Giant Brain Celebration"
      >
        <div
          className="pointer-events-none fixed inset-0"
          style={{
            background:
              'radial-gradient(circle at 50% 28%, rgba(16,185,129,0.22), rgba(99,102,241,0.12) 40%, transparent 72%)',
          }}
        />

        <div className="relative z-10 min-h-screen max-w-2xl mx-auto px-5 py-10 flex flex-col items-center justify-center text-center space-y-6">
          {/* MASSIVE 260px Glowing Animated Brain SVG + Pulsing Neural Rings */}
          <div className="relative flex items-center justify-center w-72 h-72">
            {/* Outer Spinning Neural Ring */}
            <div className="absolute inset-0 rounded-full border-2 border-dashed border-emerald-400/35 animate-neural-ring" />
            <div
              className="absolute inset-4 rounded-full border border-indigo-400/30 animate-neural-ring"
              style={{ animationDirection: 'reverse', animationDuration: '14s' }}
            />
            <div className="animate-brain-grow flex items-center justify-center">
              <svg
                viewBox="0 0 220 220"
                className="w-60 h-60 sm:w-64 sm:h-64"
                fill="none"
                aria-hidden="true"
              >
                <defs>
                  <radialGradient id="brainGlow" cx="50%" cy="50%" r="50%">
                    <stop offset="0%" stopColor="#34D399" stopOpacity="0.45" />
                    <stop offset="70%" stopColor="#6366F1" stopOpacity="0.15" />
                    <stop offset="100%" stopColor="#041411" stopOpacity="0" />
                  </radialGradient>
                  <linearGradient id="leftLobe" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#F472B6" />
                    <stop offset="100%" stopColor="#EC4899" />
                  </linearGradient>
                  <linearGradient id="rightLobe" x1="0%" y1="0%" x2="100%" y2="100%">
                    <stop offset="0%" stopColor="#A855F7" />
                    <stop offset="100%" stopColor="#6366F1" />
                  </linearGradient>
                </defs>

                <circle cx="110" cy="110" r="102" fill="url(#brainGlow)" />

                {/* Left & Right Brain Hemispheres */}
                <path
                  d="M108 42C76 42 54 62 54 90C41 96 36 119 49 135C49 156 69 169 94 169H106V42H108Z"
                  fill="url(#leftLobe)"
                  stroke="#A7F3D0"
                  strokeWidth="3.5"
                />
                <path
                  d="M112 42C144 42 166 62 166 90C179 96 184 119 171 135C171 156 151 169 126 169H114V42H112Z"
                  fill="url(#rightLobe)"
                  stroke="#A7F3D0"
                  strokeWidth="3.5"
                />

                {/* Glowing Neural Circuits & Synapses */}
                <path
                  d="M68 88C80 78 92 84 98 72M64 118C78 112 88 122 100 112M70 144C82 138 92 146 102 138"
                  stroke="#6EE7B7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <path
                  d="M152 88C140 78 128 84 122 72M156 118C142 112 132 122 120 112M150 144C138 138 128 146 118 138"
                  stroke="#6EE7B7"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
                <circle cx="98" cy="72" r="4" fill="#FDE047" />
                <circle cx="122" cy="72" r="4" fill="#FDE047" />
                <circle cx="100" cy="112" r="4" fill="#34D399" />
                <circle cx="120" cy="112" r="4" fill="#34D399" />
                <circle cx="68" cy="88" r="3.5" fill="#38BDF8" />
                <circle cx="152" cy="88" r="3.5" fill="#38BDF8" />

                {/* Friendly Confident Face */}
                <circle cx="88" cy="100" r="5" fill="#0F172A" />
                <circle cx="132" cy="100" r="5" fill="#0F172A" />
                <circle cx="86.5" cy="98.5" r="1.8" fill="#FFFFFF" />
                <circle cx="130.5" cy="98.5" r="1.8" fill="#FFFFFF" />
                <path
                  d="M92 120C98 130 122 130 128 120"
                  stroke="#0F172A"
                  strokeWidth="4.5"
                  strokeLinecap="round"
                />
              </svg>
            </div>
          </div>

          {focusSession.isPartial ? (
            <>
              <div className="inline-flex items-center gap-2 rounded-full bg-amber-500/15 border border-amber-400/30 px-5 py-2 text-sm font-extrabold text-amber-300">
                <span className="font-mono">0 Focus XP</span> Awarded (Partial Session)
              </div>

              <h1 className="font-display text-3xl sm:text-4xl font-black tracking-tight text-white">
                Sprint Ended Early, {profile?.name || 'Student'}
              </h1>
              <p className="text-base sm:text-lg text-amber-100/90 leading-relaxed max-w-lg rounded-2xl border border-amber-400/20 bg-amber-500/10 p-4">
                Ended early at{' '}
                <strong>{focusSession.completedMinutes}m</strong> /{' '}
                <strong>{focusSession.scheduledMinutes}m</strong> —{' '}
                <strong>0 Focus XP awarded</strong> (complete the full sprint to earn XP).
              </p>
            </>
          ) : (
            <>
              <div className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/35 px-5 py-2 text-sm font-extrabold text-emerald-300">
                <Sparkles className="w-4 h-4 text-amber-300" />
                <span className="font-mono">+{focusSession.completedXp} XP</span> Earned!
              </div>

              <h1 className="font-display text-3xl sm:text-5xl font-black tracking-tight text-white">
                CONGRATULATIONS, {(profile?.name || 'STUDENT').toUpperCase()}!
              </h1>
              <p className="text-base sm:text-lg text-emerald-100/90 leading-relaxed max-w-lg">
                You completed your full{' '}
                <strong>
                  {focusSession.completedMinutes}m {focusSession.subject}
                </strong>{' '}
                focus sprint. Neural connections upgraded!
              </p>
            </>
          )}

          {/* Daily Target Boost Progress */}
          <div className="w-full rounded-2xl bg-black/35 border border-white/[0.08] p-4 text-left space-y-2">
            <div className="flex items-center justify-between text-sm font-bold">
              <span className="text-emerald-200">Daily Target Focus Boost</span>
              <span className="font-mono text-amber-300">
                {formatMinutesAsHoursMins(projectedMins)} ({pct}%)
              </span>
            </div>
            <div className="h-3.5 w-full rounded-full bg-emerald-950 overflow-hidden border border-white/[0.07]">
              <div
                className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-300 to-amber-300 transition-all duration-700"
                style={{ width: `${Math.max(8, pct)}%` }}
              />
            </div>
          </div>

          {/* Authentic Desk Polaroid Capture (+1 XP) */}
          <div className="w-full rounded-2xl bg-white/[0.04] border border-white/[0.08] p-5 text-left space-y-4">
            <div className="flex items-center justify-between gap-2 flex-wrap">
              <div>
                <h3 className="font-display text-lg font-extrabold text-white">
                  Snap Authentic Desk Polaroid (+1 XP • Stamped {focusSession.completedMinutes}m)
                </h3>
                <p className="text-sm text-emerald-100/75">
                  Records actual elapsed time (<strong>{focusSession.completedMinutes}m</strong>) into your Study Notebook Calendar for{' '}
                  <strong>{todayStr}</strong>.
                </p>
              </div>
              {focusSession.deskPhotoSaved && (
                <span className="inline-flex items-center gap-1.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 px-3 py-1 text-xs font-extrabold text-emerald-300">
                  <CheckCircle2 className="w-4 h-4" /> Polaroid Saved!
                </span>
              )}
            </div>

            {!focusSession.deskPhotoSaved && (
              <div className="space-y-3">
                {cameraOpen && (
                  <div className="space-y-2">
                    <video
                      ref={videoRef}
                      className="w-full max-h-60 rounded-2xl bg-black object-cover border border-white/[0.1]"
                      playsInline
                      muted
                    />
                    <div className="flex gap-2">
                      <button
                        type="button"
                        onClick={handleSnapCameraPhoto}
                        className="flex-1 rounded-xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-extrabold py-2.5 text-sm cursor-pointer"
                      >
                        Capture Polaroid
                      </button>
                      <button
                        type="button"
                        onClick={stopCamera}
                        className="rounded-xl border border-white/[0.12] px-4 py-2.5 text-sm font-bold cursor-pointer"
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}

                {!cameraOpen && (
                  <div className="flex flex-wrap gap-2.5">
                    <button
                      type="button"
                      onClick={handleOpenCamera}
                      className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 px-4 py-2.5 text-sm font-bold text-white cursor-pointer min-h-[44px]"
                    >
                      <Camera className="w-4 h-4" />
                      Open Camera
                    </button>
                    <button
                      type="button"
                      onClick={() => fileInputRef.current?.click()}
                      className="inline-flex items-center gap-2 rounded-xl border border-emerald-400/25 bg-emerald-500/12 hover:bg-emerald-500/20 px-4 py-2.5 text-sm font-bold text-emerald-200 cursor-pointer min-h-[44px]"
                    >
                      <Upload className="w-4 h-4" />
                      Upload Desk Photo
                    </button>
                    <input
                      ref={fileInputRef}
                      type="file"
                      accept="image/*"
                      className="hidden"
                      onChange={handleFileUpload}
                    />
                  </div>
                )}

                {cameraError && (
                  <p className="text-sm font-semibold text-amber-300">{cameraError}</p>
                )}
              </div>
            )}

            {/* Daily Motivation Note */}
            <div className="pt-2 border-t border-white/[0.08] flex flex-col sm:flex-row gap-2">
              <input
                type="text"
                value={quoteText}
                onChange={(e) => {
                  setQuoteText(e.target.value);
                  setQuoteSaved(false);
                }}
                placeholder="Write a 1-line victory quote for your notebook..."
                className="flex-1 rounded-xl bg-black/40 border border-white/[0.1] px-3.5 py-2.5 text-sm text-white placeholder:text-emerald-200/45"
              />
              <button
                type="button"
                onClick={handleSaveMotivationQuote}
                disabled={!quoteText.trim()}
                className="rounded-xl bg-indigo-600 hover:bg-indigo-500 disabled:opacity-40 px-4 py-2.5 text-sm font-bold text-white cursor-pointer min-h-[42px]"
              >
                {quoteSaved ? 'Saved!' : 'Save Note'}
              </button>
            </div>
          </div>

          <div className="w-full flex flex-col sm:flex-row gap-3 pt-1">
            <button
              type="button"
              onClick={() =>
                onContinueToLog({
                  subject: focusSession.subject,
                  topic:
                    focusSession.topic || `${focusSession.activityTag} Focus Sprint`,
                  minutes: focusSession.completedMinutes,
                })
              }
              className="flex-1 inline-flex items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-emerald-500 to-indigo-500 hover:from-emerald-400 hover:to-indigo-400 text-slate-950 font-extrabold py-4 px-5 text-base shadow-xl cursor-pointer min-h-[52px]"
            >
              <span>Continue to Log ({focusSession.completedMinutes}m) →</span>
              <ArrowRight className="w-5 h-5" />
            </button>
            <button
              type="button"
              onClick={onResetFocusCompletion}
              className="rounded-2xl border border-white/[0.12] hover:bg-white/[0.06] px-6 py-4 text-sm font-bold text-white cursor-pointer min-h-[52px]"
            >
              Done / New Sprint
            </button>
          </div>
        </div>
      </div>
    );
  }

  // =========================================================================
  // 3. ACTIVE FOCUS VIEW (SINGLE CENTERED RING — ZERO OVERLAPPING LAYERS)
  // =========================================================================
  if (focusSession.active) {
    const totalSecs = Math.max(1, (focusSession.durationMins || 25) * 60);
    const remainingSecs = Math.max(0, focusSession.secondsLeft || 0);
    const progress = 1 - remainingSecs / totalSecs;
    const radius = 122;
    const circumference = 2 * Math.PI * radius;
    const strokeOffset = circumference * (1 - progress);

    const minsDisplay = String(Math.floor(remainingSecs / 60)).padStart(2, '0');
    const secsDisplay = String(remainingSecs % 60).padStart(2, '0');

    return (
      <>
        {renderCheatWarningModal()}
        <section
          aria-label="Active Focus Timer"
          className="relative rounded-3xl min-h-[78vh] bg-gradient-to-b from-[#031B16] via-[#062C22] to-[#08131E] border border-emerald-500/20 p-6 sm:p-10 text-white shadow-2xl flex flex-col items-center justify-between overflow-hidden"
        >
          <div
            className="pointer-events-none absolute inset-0 opacity-60"
            style={{
              background:
                'radial-gradient(circle at 50% 35%, rgba(16,185,129,0.22), transparent 60%)',
            }}
          />

          <div className="relative z-10 flex flex-wrap items-center justify-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full bg-emerald-500/15 border border-emerald-400/25 px-4 py-1.5 text-sm font-bold text-emerald-200">
              {focusSession.subject} • {focusSession.activityTag}
            </span>
            {focusSession.topic && (
              <span className="rounded-full bg-white/[0.06] border border-white/[0.08] px-4 py-1.5 text-sm font-semibold text-white max-w-xs truncate">
                {focusSession.topic}
              </span>
            )}
            {focusSession.locked && (
              <span className="inline-flex items-center gap-1.5 rounded-full bg-rose-500/15 border border-rose-500/30 px-3.5 py-1.5 text-xs font-extrabold uppercase tracking-wide text-rose-200">
                <Lock className="w-3.5 h-3.5" /> Strict Lock Active
              </span>
            )}
          </div>

          <div className="relative z-10 my-6 flex items-center justify-center">
            <svg width="284" height="284" viewBox="0 0 284 284" className="drop-shadow-2xl">
              <circle
                cx="142"
                cy="142"
                r={radius}
                fill="rgba(4, 24, 20, 0.72)"
                stroke="rgba(16, 185, 129, 0.2)"
                strokeWidth="12"
              />
              <circle
                cx="142"
                cy="142"
                r={radius}
                fill="none"
                stroke="#34D399"
                strokeWidth="12"
                strokeLinecap="round"
                strokeDasharray={circumference}
                strokeDashoffset={strokeOffset}
                transform="rotate(-90 142 142)"
                className="transition-all duration-300"
              />
            </svg>
            <div className="absolute inset-0 flex flex-col items-center justify-center text-center">
              <span className="text-xs font-bold uppercase tracking-widest text-emerald-300">
                {focusSession.paused ? 'PAUSED' : 'FOCUSING'}
              </span>
              <div
                id="active-focus-clock"
                className="font-mono text-5xl sm:text-6xl font-extrabold tracking-tight text-white tabular-nums mt-1"
              >
                {minsDisplay}:{secsDisplay}
              </div>
              <span className="mt-2 font-mono text-xs font-bold text-amber-300">
                Reward: +{calculateFocusXp(focusSession.durationMins)} XP on finish
              </span>
            </div>
          </div>

          <div className="relative z-10 flex flex-col items-center gap-3 w-full max-w-lg">
            {focusSession.locked && (
              <p className="text-sm font-semibold text-emerald-200/90 text-center">
                Locked in Focus Mode — complete the full timer to earn XP.
              </p>
            )}

            <div className="flex flex-wrap items-center justify-center gap-3 w-full">
              {!focusSession.locked && (
                <button
                  type="button"
                  onClick={onPauseToggle}
                  className="inline-flex items-center gap-2 rounded-2xl bg-white/[0.1] hover:bg-white/[0.18] border border-white/[0.1] px-5 py-3 text-sm font-bold text-white cursor-pointer min-h-[46px]"
                >
                  {focusSession.paused ? (
                    <>
                      <Play className="w-4 h-4" /> Resume
                    </>
                  ) : (
                    <>
                      <Pause className="w-4 h-4" /> Pause
                    </>
                  )}
                </button>
              )}

              {!focusSession.locked && (
                <button
                  type="button"
                  onClick={onCompleteFocusEarly}
                  className="inline-flex items-center gap-2 rounded-2xl bg-emerald-500 hover:bg-emerald-400 text-slate-950 px-5 py-3 text-sm font-extrabold cursor-pointer min-h-[46px]"
                >
                  <CheckCircle2 className="w-4 h-4" /> Complete Sprint
                </button>
              )}

              <button
                type="button"
                onClick={onRequestQuitFocus}
                className="inline-flex items-center gap-2 rounded-2xl border border-rose-500/30 bg-rose-500/15 hover:bg-rose-500/25 text-rose-200 px-5 py-3 text-sm font-bold cursor-pointer min-h-[46px]"
              >
                <StopCircle className="w-4 h-4" />
                {focusSession.locked ? 'Quit (0 XP)' : 'Cancel'}
              </button>
            </div>
          </div>
        </section>
      </>
    );
  }

  // =========================================================================
  // 4. PRE-FOCUS SETUP VIEW (STRICT LOCK ONLY — NO LOG/PLAN LAUNCH CLUTTER)
  // =========================================================================
  const previewXp = calculateFocusXp(focusSession.durationMins);

  return (
    <div id="tour-focus" className="space-y-6">
      <section className="rounded-3xl bg-gradient-to-br from-[#031B16] via-[#072B23] to-[#0D1426] border border-emerald-500/20 p-5 sm:p-8 text-white shadow-2xl space-y-6">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <span className="text-xs font-extrabold uppercase tracking-wider text-emerald-300">
              Regain-Style Deep Work Zone
            </span>
            <h1 className="font-display text-2xl sm:text-3xl font-extrabold text-white mt-1">
              Focus Sprint Setup
            </h1>
            <p className="text-sm sm:text-base text-emerald-100/80 mt-1">
              Timer keeps running cleanly even if you browse PYQs, Plan, or Logs.
            </p>
          </div>

          <div className="rounded-2xl bg-black/30 border border-white/[0.08] px-4 py-3 text-right shrink-0">
            <div className="text-xs font-bold text-emerald-200">Reward on Completion</div>
            <div className="font-mono text-xl font-extrabold text-amber-300">
              +{previewXp} XP
            </div>
          </div>
        </div>

        {/* Subject & Topic */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label
              htmlFor="focus-subject-select"
              className="block text-sm font-bold text-emerald-100 mb-1.5"
            >
              I am studying...
            </label>
            <select
              id="focus-subject-select"
              value={focusSession.subject}
              onChange={(e) => onUpdateFocusSetup({ subject: e.target.value })}
              className="w-full rounded-2xl bg-black/35 border border-white/[0.1] px-4 py-3 text-base font-semibold text-white focus:outline-none focus:border-emerald-400"
            >
              {subjects.map((sub) => (
                <option key={sub} value={sub} className="bg-slate-900 text-white">
                  {sub}
                </option>
              ))}
            </select>
          </div>

          <div>
            <label
              htmlFor="focus-topic-input"
              className="block text-sm font-bold text-emerald-100 mb-1.5"
            >
              Chapter or Task Name
            </label>
            <input
              id="focus-topic-input"
              type="text"
              value={focusSession.topic}
              onChange={(e) => onUpdateFocusSetup({ topic: e.target.value })}
              placeholder="e.g., Rotational Motion PYQs"
              className="w-full rounded-2xl bg-black/35 border border-white/[0.1] px-4 py-3 text-base text-white placeholder:text-emerald-200/45 focus:outline-none focus:border-emerald-400"
            />
          </div>
        </div>

        {/* Activity Tag Pills */}
        <div>
          <span className="block text-sm font-bold text-emerald-100 mb-2">
            Study Mode Tag
          </span>
          <div className="flex flex-wrap gap-2">
            {ACTIVITY_TAGS.map((tag) => {
              const active = focusSession.activityTag === tag;
              return (
                <button
                  key={tag}
                  type="button"
                  onClick={() => onUpdateFocusSetup({ activityTag: tag })}
                  className={`rounded-xl px-4 py-2 text-sm font-bold transition-all cursor-pointer min-h-[42px] ${
                    active
                      ? 'bg-emerald-500 text-slate-950 shadow-md'
                      : 'bg-white/[0.06] text-emerald-100 hover:bg-white/[0.12] border border-white/[0.08]'
                  }`}
                >
                  {tag}
                </button>
              );
            })}
          </div>
        </div>

        {/* Duration Presets + Custom Minutes Scroller (1-360m) */}
        <div className="rounded-2xl bg-black/30 border border-white/[0.08] p-4 sm:p-5 space-y-4">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
            <span className="text-sm font-bold text-emerald-100">
              Focus Duration (Minutes • 25m = +10 XP, 45m = +15 XP, +5 per extra 15m)
            </span>
            <span className="font-mono text-sm font-extrabold text-amber-300">
              {focusSession.durationMins} mins → +{previewXp} XP
            </span>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
            {QUICK_PRESETS.map((preset) => {
              const selected = Number(durationInput) === preset.mins;
              return (
                <button
                  key={preset.mins}
                  type="button"
                  onClick={() => validateCustomDuration(String(preset.mins))}
                  className={`rounded-2xl py-3 px-3 text-center transition-all cursor-pointer min-h-[48px] ${
                    selected
                      ? 'bg-emerald-500 text-slate-950 font-extrabold shadow-lg'
                      : 'bg-white/[0.06] text-white hover:bg-white/[0.12] border border-white/[0.08] font-bold'
                  }`}
                >
                  <div className="text-sm">{preset.label}</div>
                  <div className="font-mono text-xs opacity-90">
                    +{calculateFocusXp(preset.mins)} XP
                  </div>
                </button>
              );
            })}
          </div>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3">
            <input
              type="range"
              min="1"
              max="360"
              value={Math.min(360, Math.max(1, Number(durationInput) || 25))}
              onChange={(e) => validateCustomDuration(e.target.value)}
              className="flex-1 accent-emerald-400 cursor-pointer"
              aria-label="Custom focus duration slider"
            />
            <div className="flex items-center gap-2 shrink-0">
              <label
                htmlFor="custom-focus-mins"
                className="text-sm font-bold text-emerald-100"
              >
                Custom (1–360m):
              </label>
              <input
                id="custom-focus-mins"
                type="text"
                inputMode="numeric"
                value={durationInput}
                onChange={(e) => validateCustomDuration(e.target.value)}
                className="w-24 rounded-xl bg-black/40 border border-white/[0.12] px-3 py-2 text-center font-mono text-base font-bold text-white"
              />
            </div>
          </div>

          {durationError && (
            <p className="text-sm font-bold text-rose-400 flex items-center gap-1.5">
              <AlertTriangle className="w-4 h-4 shrink-0" />
              {durationError}
            </p>
          )}
        </div>

        {/* ONLY ONE Clean Toggle: Strict Focus Lock (ON / OFF) */}
        <button
          type="button"
          onClick={() => onUpdateFocusSetup({ locked: !focusSession.locked })}
          className={`w-full rounded-2xl border p-4 text-left transition-all cursor-pointer flex items-center justify-between gap-4 ${
            focusSession.locked
              ? 'border-rose-500/40 bg-rose-500/15'
              : 'border-white/[0.08] bg-white/[0.04] hover:bg-white/[0.08]'
          }`}
        >
          <div className="flex items-start gap-3">
            <span
              className={`h-10 w-10 rounded-xl flex items-center justify-center shrink-0 ${
                focusSession.locked
                  ? 'bg-rose-500 text-white'
                  : 'bg-white/[0.08] text-emerald-200'
              }`}
            >
              {focusSession.locked ? (
                <Lock className="w-5 h-5" />
              ) : (
                <Unlock className="w-5 h-5" />
              )}
            </span>
            <div>
              <div className="text-base font-extrabold text-white">
                Strict Focus Lock: {focusSession.locked ? 'ON' : 'OFF'}
              </div>
              <p className="text-xs text-emerald-100/75 mt-0.5 leading-relaxed">
                Enforces fullscreen &amp; blocks early exit or tab switching (quitting early awards 0 XP).
              </p>
            </div>
          </div>
          <span
            className={`rounded-full px-3 py-1 font-mono text-xs font-extrabold ${
              focusSession.locked
                ? 'bg-rose-500 text-white'
                : 'bg-white/[0.08] text-slate-300'
            }`}
          >
            {focusSession.locked ? 'LOCKED' : 'RELAXED'}
          </span>
        </button>

        <div className="pt-1">
          <button
            type="button"
            onClick={handleLaunchSprint}
            disabled={Boolean(durationError)}
            className="w-full inline-flex items-center justify-center gap-2.5 rounded-2xl bg-gradient-to-r from-emerald-500 to-teal-400 hover:from-emerald-400 hover:to-teal-300 disabled:opacity-50 text-slate-950 py-4 px-6 text-lg font-extrabold shadow-xl shadow-emerald-500/25 cursor-pointer min-h-[54px]"
          >
            <Play className="w-5 h-5 fill-current" />
            <span>Start Focus Sprint</span>
          </button>
        </div>
      </section>
    </div>
  );
}
