import React from 'react';
import { Check, Palette, SlidersHorizontal, Sparkles, Type } from 'lucide-react';
import { FONT_OPTIONS, THEME_OPTIONS } from '../utils/storage';
import { formatTrackBadge } from '../data/examBank';

export default function SettingsTab({
  themeId,
  fontId,
  profile,
  onSelectTheme,
  onSelectFont,
  onOpenSetupWizard,
  onOpenTour,
}) {
  return (
    <div id="tour-settings" className="space-y-6">
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <span className="text-xs font-extrabold uppercase tracking-wider text-indigo-500">
            Appearance &amp; Workspace Preferences
          </span>
          <h1 className="font-display text-2xl sm:text-3xl font-extrabold mt-0.5">
            Settings, Themes &amp; Fonts
          </h1>
          <p className="text-sm sm:text-base text-slate-500 dark:text-slate-400 mt-1">
            Switch between {THEME_OPTIONS.length} high-contrast study palettes and {FONT_OPTIONS.length} live fonts—persisted locally in your browser.
          </p>
        </div>

        <div className="flex flex-wrap gap-2.5">
          <button
            type="button"
            onClick={onOpenSetupWizard}
            className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 hover:bg-indigo-500 px-4 py-2.5 text-sm font-bold text-white cursor-pointer min-h-[44px]"
          >
            <SlidersHorizontal className="w-4 h-4" />
            Curriculum &amp; Targets ({profile.studentClass} • {formatTrackBadge(profile.examStream, profile.studentClass)})
          </button>
          <button
            type="button"
            onClick={onOpenTour}
            className="inline-flex items-center gap-2 rounded-xl border border-rose-400/50 bg-rose-500/10 hover:bg-rose-500/20 px-4 py-2.5 text-sm font-bold text-rose-500 cursor-pointer min-h-[44px]"
          >
            <Sparkles className="w-4 h-4" />
            Take Tour
          </button>
        </div>
      </section>

      {/* 7 Curated Themes */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Palette className="w-5 h-5 text-indigo-500" />
          <h2 className="font-display text-xl font-extrabold">
            Curated Themes ({THEME_OPTIONS.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-3.5">
          {THEME_OPTIONS.map((t) => {
            const active = themeId === t.id;
            return (
              <button
                key={t.id}
                type="button"
                onClick={() => onSelectTheme(t)}
                className={`text-left rounded-2xl border p-4 transition-all hover:scale-[1.02] cursor-pointer space-y-3 ${
                  active
                    ? 'border-indigo-500 ring-2 ring-indigo-500/35 bg-indigo-500/10'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 hover:border-indigo-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <div className="flex -space-x-1.5">
                    {t.swatches.map((hex, i) => (
                      <span
                        key={i}
                        className="h-6 w-6 rounded-full border border-white/40 shadow"
                        style={{ backgroundColor: hex }}
                      />
                    ))}
                  </div>
                  {active && (
                    <span className="flex h-6 w-6 items-center justify-center rounded-full bg-indigo-600 text-white">
                      <Check className="w-3.5 h-3.5" />
                    </span>
                  )}
                </div>

                <div>
                  <div className="font-display text-base font-extrabold">
                    {t.name}
                  </div>
                  <div className="text-xs text-slate-500 dark:text-slate-400 mt-0.5">
                    {t.desc}
                  </div>
                </div>

                <span className="inline-block rounded-md bg-slate-500/15 px-2.5 py-0.5 text-xs font-bold uppercase text-slate-500 dark:text-slate-300">
                  {t.mode} mode
                </span>
              </button>
            );
          })}
        </div>
      </section>

      {/* Live Font Switchers */}
      <section className="rounded-3xl border border-[var(--ss-border)] bg-[var(--ss-surface)] p-5 sm:p-6 shadow-sm space-y-4">
        <div className="flex items-center gap-2">
          <Type className="w-5 h-5 text-emerald-500" />
          <h2 className="font-display text-xl font-extrabold">
            Live Font Switcher ({FONT_OPTIONS.length})
          </h2>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-3.5">
          {FONT_OPTIONS.map((f) => {
            const active = fontId === f.id;
            const previewFamily =
              f.id === 'inter'
                ? "'Inter', sans-serif"
                : f.id === 'outfit'
                ? "'Outfit', sans-serif"
                : f.id === 'space-grotesk'
                ? "'Space Grotesk', sans-serif"
                : f.id === 'comic-sans'
                ? "'Comic Sans MS', 'Comic Sans', 'Comic Neue', 'Chalkboard SE', cursive, sans-serif"
                : "'Plus Jakarta Sans', sans-serif";

            return (
              <button
                key={f.id}
                type="button"
                onClick={() => onSelectFont(f)}
                className={`text-left rounded-2xl border p-4 transition-all hover:scale-[1.02] cursor-pointer space-y-2 ${
                  active
                    ? 'border-emerald-500 ring-2 ring-emerald-500/30 bg-emerald-500/10'
                    : 'border-[var(--ss-border)] bg-[var(--ss-surface-2)]/60 hover:border-emerald-400'
                }`}
              >
                <div className="flex items-center justify-between">
                  <span className="text-xs font-extrabold uppercase text-emerald-500">
                    {f.tag}
                  </span>
                  {active && <Check className="w-4 h-4 text-emerald-500" />}
                </div>
                <div
                  className="text-xl font-extrabold"
                  style={{ fontFamily: previewFamily }}
                >
                  {f.name}
                </div>
                <p
                  className="text-xs text-slate-500 dark:text-slate-400"
                  style={{ fontFamily: previewFamily }}
                >
                  Aa Bb 123 • Focused Study
                </p>
              </button>
            );
          })}
        </div>
      </section>
    </div>
  );
}
