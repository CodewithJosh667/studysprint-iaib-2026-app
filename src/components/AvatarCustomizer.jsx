import React, { useRef, useState } from 'react';
import { Check, ImagePlus, Shuffle, Sparkles, Trash2 } from 'lucide-react';
import AvatarCanvas from './AvatarCanvas';
import { compressGalleryAvatarImage } from '../utils/imageUtils';

const TABS = [
  { id: 'gallery', label: 'Gallery Photo' },
  { id: 'hair_hats', label: 'Hair & Hats' },
  { id: 'skin', label: 'Skin Tone' },
  { id: 'eyes', label: 'Eyes' },
  { id: 'brows', label: 'Eyebrows' },
  { id: 'mouth', label: 'Mouth' },
  { id: 'outfit', label: 'Outfit' },
  { id: 'glasses', label: 'Glasses' },
  { id: 'background', label: 'Background Color' },
];

const HAIR_COLORS = ['#1E1B18', '#5C3A21', '#92400E', '#D97706', '#EF4444', '#EC4899', '#3B82F6', '#E2E8F0'];
const HAT_COLORS = ['#334155', '#1E293B', '#7F1D1D', '#065F46', '#3730A3', '#92400E'];
const SKIN_TONES = ['#FFDBAC', '#F1C27D', '#E0AC69', '#C68642', '#8D5524', '#5C3818'];
const OUTFIT_COLORS = ['#1D4ED8', '#4F46E5', '#059669', '#DC2626', '#7C3AED', '#0F172A', '#D97706'];
const BG_COLORS = ['#1E293B', '#312E81', '#064E3B', '#4C1D95', '#831843', '#0F172A', '#1E3A8A', '#78350F'];

const HAIR_STYLES = [
  { id: 'none', label: 'None' },
  { id: 'quiff', label: 'Quiff' },
  { id: 'short', label: 'Short' },
  { id: 'spiky', label: 'Spiky' },
  { id: 'curly', label: 'Curly' },
  { id: 'bob', label: 'Bob' },
  { id: 'wavy', label: 'Wavy' },
  { id: 'bun', label: 'Bun' },
];

const HAT_STYLES = [
  { id: 'none', label: 'No Hat' },
  { id: 'cap', label: 'Cap' },
  { id: 'beanie', label: 'Beanie' },
  { id: 'headband', label: 'Band' },
  { id: 'grad', label: 'Grad Cap' },
];

export default function AvatarCustomizer({ initialConfig, onSave, onCancel }) {
  const [draft, setDraft] = useState(initialConfig);
  const [activeTab, setActiveTab] = useState(
    initialConfig?.mode === 'photo' ? 'gallery' : 'hair_hats'
  );
  const [photoError, setPhotoError] = useState('');
  const galleryInputRef = useRef(null);

  const pickRandom = (arr) => arr[Math.floor(Math.random() * arr.length)];

  const handleGalleryUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    setPhotoError('');
    try {
      const dataUrl = await compressGalleryAvatarImage(file);
      setDraft((prev) => ({
        ...prev,
        mode: 'photo',
        customPhotoData: dataUrl,
      }));
      setActiveTab('gallery');
    } catch (err) {
      setPhotoError(err?.message || 'Could not load image from gallery.');
    } finally {
      e.target.value = '';
    }
  };

  const handleRandomize = () => {
    setDraft((prev) => ({
      ...prev,
      mode: 'svg',
      hairStyle: pickRandom(HAIR_STYLES).id,
      hatStyle: pickRandom(HAT_STYLES).id,
      hairColor: pickRandom(HAIR_COLORS),
      hatColor: pickRandom(HAT_COLORS),
      skinTone: pickRandom(SKIN_TONES),
      eyeStyle: pickRandom(['normal', 'happy', 'focused', 'wink']),
      browStyle: pickRandom(['natural', 'arched', 'bold']),
      mouthStyle: pickRandom(['smile', 'grin', 'calm', 'smirk']),
      outfitStyle: pickRandom(['hoodie', 'blazer', 'tee', 'collar']),
      outfitColor: pickRandom(OUTFIT_COLORS),
      glassesStyle: pickRandom(['none', 'round', 'square', 'shades']),
      bgColor: pickRandom(BG_COLORS),
    }));
  };

  const updateSvgDraft = (updater) => {
    setDraft((prev) => ({
      ...updater(prev),
      mode: 'svg',
    }));
  };

  return (
    <div className="rounded-2xl border border-slate-200 dark:border-slate-800 bg-slate-50/70 dark:bg-[#0B0D14] p-4 space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="text-sm font-extrabold text-slate-900 dark:text-white">
          Edit your avatar — Customize or pick an image from your gallery
        </div>
        <button
          type="button"
          onClick={() => galleryInputRef.current?.click()}
          className="inline-flex items-center gap-1.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-3 py-1.5 text-xs font-extrabold shadow cursor-pointer"
        >
          <ImagePlus className="w-3.5 h-3.5" />
          Upload from Gallery
        </button>
        <input
          ref={galleryInputRef}
          type="file"
          accept="image/*"
          onChange={handleGalleryUpload}
          className="hidden"
          aria-label="Choose avatar image from gallery"
        />
      </div>

      <div className="flex flex-col md:flex-row gap-4">
        {/* Live Preview + Randomize / Gallery Switch */}
        <div className="flex flex-col items-center gap-2.5 shrink-0">
          <AvatarCanvas config={draft} size="xl" />
          <div className="flex flex-wrap items-center justify-center gap-1.5">
            <button
              type="button"
              onClick={handleRandomize}
              className="inline-flex items-center gap-1.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-[#141724] px-3 py-1.5 text-xs font-bold text-slate-700 dark:text-slate-200 hover:border-indigo-400 cursor-pointer"
            >
              <Shuffle className="w-3.5 h-3.5" />
              Randomize
            </button>
            {draft.mode === 'photo' && (
              <button
                type="button"
                onClick={() => {
                  setDraft((d) => ({ ...d, mode: 'svg' }));
                  setActiveTab('hair_hats');
                }}
                className="inline-flex items-center gap-1 rounded-xl border border-indigo-400/50 bg-indigo-500/10 px-2.5 py-1.5 text-xs font-bold text-indigo-400 cursor-pointer"
              >
                <Sparkles className="w-3.5 h-3.5" /> Use SVG
              </button>
            )}
          </div>
        </div>

        {/* Category Tabs & Options */}
        <div className="flex-1 min-w-0 space-y-3">
          <div className="flex gap-1.5 overflow-x-auto no-scrollbar pb-1">
            {TABS.map((t) => (
              <button
                key={t.id}
                type="button"
                onClick={() => setActiveTab(t.id)}
                className={`shrink-0 rounded-lg px-2.5 py-1.5 text-xs font-bold transition cursor-pointer ${
                  activeTab === t.id
                    ? 'bg-white dark:bg-white text-slate-950 shadow-xs'
                    : 'bg-slate-200/70 dark:bg-[#141724] text-slate-600 dark:text-slate-300'
                }`}
              >
                {t.label}
              </button>
            ))}
          </div>

          {activeTab === 'gallery' && (
            <div className="rounded-xl border border-dashed border-emerald-500/40 bg-emerald-500/5 p-4 space-y-3">
              <p className="text-sm font-bold text-slate-800 dark:text-slate-200">
                Take an image from your gallery to use as your avatar everywhere in StudySprint:
              </p>
              <div className="flex flex-wrap items-center gap-2.5">
                <button
                  type="button"
                  onClick={() => galleryInputRef.current?.click()}
                  className="inline-flex items-center gap-2 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white px-4 py-2 text-xs font-extrabold cursor-pointer"
                >
                  <ImagePlus className="w-4 h-4" />
                  Choose Image from Gallery
                </button>
                {draft.customPhotoData && draft.mode !== 'photo' && (
                  <button
                    type="button"
                    onClick={() => setDraft((d) => ({ ...d, mode: 'photo' }))}
                    className="rounded-xl border border-emerald-500/50 bg-emerald-500/15 px-3 py-2 text-xs font-bold text-emerald-500 cursor-pointer"
                  >
                    Use Uploaded Photo
                  </button>
                )}
                {draft.customPhotoData && (
                  <button
                    type="button"
                    onClick={() =>
                      setDraft((d) => ({
                        ...d,
                        mode: 'svg',
                        customPhotoData: '',
                      }))
                    }
                    className="inline-flex items-center gap-1 rounded-xl border border-rose-500/40 bg-rose-500/10 px-3 py-2 text-xs font-bold text-rose-500 cursor-pointer"
                  >
                    <Trash2 className="w-3.5 h-3.5" /> Remove Photo
                  </button>
                )}
              </div>
              {photoError && (
                <p className="text-xs font-bold text-rose-500">{photoError}</p>
              )}
              <p className="text-xs text-slate-500 dark:text-slate-400">
                Your photo is automatically cropped &amp; compressed locally in your browser (never uploaded to any server).
              </p>
            </div>
          )}

          {activeTab === 'hair_hats' && (
            <div className="space-y-3">
              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">Hair Color</div>
                <div className="flex flex-wrap gap-1.5">
                  {HAIR_COLORS.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => updateSvgDraft((d) => ({ ...d, hairColor: col }))}
                      className={`h-6 w-6 rounded-full border-2 flex items-center justify-center cursor-pointer ${
                        draft.hairColor === col ? 'border-indigo-500 scale-110' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: col }}
                    >
                      {draft.hairColor === col && <Check className="w-3 h-3 text-white drop-shadow" />}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">Hair Style</div>
                <div className="grid grid-cols-4 gap-1.5">
                  {HAIR_STYLES.map((hs) => (
                    <button
                      key={hs.id}
                      type="button"
                      onClick={() => updateSvgDraft((d) => ({ ...d, hairStyle: hs.id }))}
                      className={`rounded-xl border p-1.5 flex flex-col items-center gap-1 text-xs font-bold cursor-pointer ${
                        draft.hairStyle === hs.id
                          ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      <AvatarCanvas config={{ ...draft, hairStyle: hs.id }} size="xs" forceSvg />
                      {hs.label}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <div className="text-xs font-semibold text-slate-500 mb-1.5">Hats &amp; Hat Color</div>
                <div className="flex flex-wrap gap-1.5 mb-2">
                  {HAT_COLORS.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => updateSvgDraft((d) => ({ ...d, hatColor: col }))}
                      className={`h-5 w-5 rounded-full border-2 cursor-pointer ${
                        draft.hatColor === col ? 'border-white ring-1 ring-indigo-500' : 'border-transparent'
                      }`}
                      style={{ backgroundColor: col }}
                    />
                  ))}
                </div>
                <div className="flex flex-wrap gap-1.5">
                  {HAT_STYLES.map((ht) => (
                    <button
                      key={ht.id}
                      type="button"
                      onClick={() => updateSvgDraft((d) => ({ ...d, hatStyle: ht.id }))}
                      className={`rounded-lg border px-2.5 py-1 text-xs font-bold cursor-pointer ${
                        draft.hatStyle === ht.id
                          ? 'border-indigo-500 bg-indigo-600 text-white'
                          : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-600 dark:text-slate-300'
                      }`}
                    >
                      {ht.label}
                    </button>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'skin' && (
            <div className="flex flex-wrap gap-2.5">
              {SKIN_TONES.map((tone) => (
                <button
                  key={tone}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, skinTone: tone }))}
                  className={`h-10 w-10 rounded-xl border-2 cursor-pointer ${
                    draft.skinTone === tone ? 'border-indigo-500 scale-105' : 'border-slate-300 dark:border-slate-700'
                  }`}
                  style={{ backgroundColor: tone }}
                />
              ))}
            </div>
          )}

          {activeTab === 'eyes' && (
            <div className="grid grid-cols-4 gap-2">
              {['normal', 'happy', 'focused', 'wink'].map((eye) => (
                <button
                  key={eye}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, eyeStyle: eye }))}
                  className={`rounded-xl border p-2 flex flex-col items-center gap-1 text-xs font-bold capitalize cursor-pointer ${
                    draft.eyeStyle === eye
                      ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <AvatarCanvas config={{ ...draft, eyeStyle: eye }} size="xs" forceSvg />
                  {eye}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'brows' && (
            <div className="grid grid-cols-3 gap-2">
              {['natural', 'arched', 'bold'].map((b) => (
                <button
                  key={b}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, browStyle: b }))}
                  className={`rounded-xl border p-2 flex flex-col items-center gap-1 text-xs font-bold capitalize cursor-pointer ${
                    draft.browStyle === b
                      ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <AvatarCanvas config={{ ...draft, browStyle: b }} size="xs" forceSvg />
                  {b}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'mouth' && (
            <div className="grid grid-cols-4 gap-2">
              {['smile', 'grin', 'calm', 'smirk'].map((m) => (
                <button
                  key={m}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, mouthStyle: m }))}
                  className={`rounded-xl border p-2 flex flex-col items-center gap-1 text-xs font-bold capitalize cursor-pointer ${
                    draft.mouthStyle === m
                      ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <AvatarCanvas config={{ ...draft, mouthStyle: m }} size="xs" forceSvg />
                  {m}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'outfit' && (
            <div className="space-y-3">
              <div className="flex flex-wrap gap-2">
                {OUTFIT_COLORS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => updateSvgDraft((d) => ({ ...d, outfitColor: col }))}
                    className={`h-7 w-7 rounded-full border-2 cursor-pointer ${
                      draft.outfitColor === col ? 'border-white ring-2 ring-indigo-500' : 'border-transparent'
                    }`}
                    style={{ backgroundColor: col }}
                  />
                ))}
              </div>
              <div className="grid grid-cols-4 gap-2">
                {['hoodie', 'blazer', 'tee', 'collar'].map((o) => (
                  <button
                    key={o}
                    type="button"
                    onClick={() => updateSvgDraft((d) => ({ ...d, outfitStyle: o }))}
                    className={`rounded-xl border py-2 text-xs font-bold capitalize cursor-pointer ${
                      draft.outfitStyle === o
                        ? 'border-indigo-500 bg-indigo-600 text-white'
                        : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-700 dark:text-slate-300'
                    }`}
                  >
                    {o}
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeTab === 'glasses' && (
            <div className="grid grid-cols-4 gap-2">
              {['none', 'round', 'square', 'shades'].map((g) => (
                <button
                  key={g}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, glassesStyle: g }))}
                  className={`rounded-xl border p-2 flex flex-col items-center gap-1 text-xs font-bold capitalize cursor-pointer ${
                    draft.glassesStyle === g
                      ? 'border-indigo-500 bg-indigo-500/15 text-indigo-600 dark:text-indigo-300'
                      : 'border-slate-200 dark:border-slate-800 bg-white dark:bg-[#141724] text-slate-700 dark:text-slate-300'
                  }`}
                >
                  <AvatarCanvas config={{ ...draft, glassesStyle: g }} size="xs" forceSvg />
                  {g}
                </button>
              ))}
            </div>
          )}

          {activeTab === 'background' && (
            <div className="flex flex-wrap gap-2.5">
              {BG_COLORS.map((col) => (
                <button
                  key={col}
                  type="button"
                  onClick={() => updateSvgDraft((d) => ({ ...d, bgColor: col }))}
                  className={`h-10 w-10 rounded-xl border-2 cursor-pointer ${
                    draft.bgColor === col ? 'border-white ring-2 ring-indigo-500 scale-105' : 'border-transparent'
                  }`}
                  style={{ backgroundColor: col }}
                />
              ))}
            </div>
          )}
        </div>
      </div>

      {/* Save / Cancel */}
      <div className="flex items-center gap-2 pt-2 border-t border-slate-200 dark:border-slate-800">
        <button
          type="button"
          onClick={() => onSave(draft)}
          className="rounded-xl bg-white dark:bg-white text-slate-950 hover:bg-slate-100 border border-slate-300 px-4 py-2 text-xs font-black tracking-wide uppercase shadow-xs cursor-pointer"
        >
          Save Avatar
        </button>
        <button
          type="button"
          onClick={onCancel}
          className="rounded-xl border border-[var(--ss-border)] px-4 py-2 text-xs font-bold text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-800 cursor-pointer"
        >
          Cancel
        </button>
      </div>
    </div>
  );
}
