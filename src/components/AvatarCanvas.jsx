import React from 'react';
import { DEFAULT_AVATAR_CONFIG } from '../utils/storage';

export default function AvatarCanvas({ config, size = 'md', className = '', forceSvg = false }) {
  const c = { ...DEFAULT_AVATAR_CONFIG, ...(config || {}) };
  const dims =
    size === 'xs'
      ? 'w-8 h-8'
      : size === 'sm'
      ? 'w-10 h-10'
      : size === 'lg'
      ? 'w-20 h-20'
      : size === 'xl'
      ? 'w-28 h-28'
      : 'w-12 h-12';

  const usePhoto = !forceSvg && c.mode === 'photo' && Boolean(c.customPhotoData);

  return (
    <div
      className={`${dims} rounded-2xl overflow-hidden shrink-0 shadow-inner border border-white/10 ${className}`}
      style={{ backgroundColor: c.bgColor }}
    >
      {usePhoto ? (
        <img
          src={c.customPhotoData}
          alt="Student profile avatar"
          className="w-full h-full object-cover"
        />
      ) : (
        <svg viewBox="0 0 120 120" className="w-full h-full" fill="none">
        {/* Back Hair for longer styles */}
        {c.hairStyle === 'wavy' && (
          <path
            d="M28 52C26 32 40 18 60 18C80 18 94 32 92 52L94 84C84 88 36 88 26 84L28 52Z"
            fill={c.hairColor}
          />
        )}
        {c.hairStyle === 'bob' && (
          <path
            d="M30 48C30 28 42 18 60 18C78 18 90 28 90 48L91 74C82 78 38 78 29 74L30 48Z"
            fill={c.hairColor}
          />
        )}
        {c.hairStyle === 'curly' && (
          <g fill={c.hairColor}>
            <circle cx="34" cy="42" r="13" />
            <circle cx="86" cy="42" r="13" />
            <circle cx="44" cy="28" r="14" />
            <circle cx="76" cy="28" r="14" />
            <circle cx="60" cy="24" r="15" />
          </g>
        )}

        {/* Outfit / Torso */}
        <path
          d="M24 120C24 94 38 84 60 84C82 84 96 94 96 120H24Z"
          fill={c.outfitColor}
        />
        {c.outfitStyle === 'hoodie' && (
          <>
            <path
              d="M44 86C48 96 72 96 76 86"
              stroke="#0F172A"
              strokeOpacity="0.35"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <line x1="53" y1="95" x2="53" y2="112" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="67" y1="95" x2="67" y2="112" stroke="#E2E8F0" strokeWidth="2.5" strokeLinecap="round" />
          </>
        )}
        {c.outfitStyle === 'blazer' && (
          <>
            <path d="M48 85L60 108L72 85Z" fill="#FFFFFF" />
            <path d="M58 92L60 112L62 92Z" fill="#EF4444" />
          </>
        )}
        {c.outfitStyle === 'collar' && (
          <path d="M46 85L60 98L74 85" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" />
        )}

        {/* Neck */}
        <rect x="52" y="72" width="16" height="16" rx="6" fill={c.skinTone} />

        {/* Ears */}
        <circle cx="34" cy="54" r="6" fill={c.skinTone} />
        <circle cx="86" cy="54" r="6" fill={c.skinTone} />

        {/* Head */}
        <rect x="35" y="28" width="50" height="50" rx="22" fill={c.skinTone} />

        {/* Front Hair */}
        {c.hairStyle === 'quiff' && (
          <path
            d="M35 46C35 28 45 18 62 18C76 18 85 26 85 44C80 34 70 30 58 32C46 34 40 38 35 46Z"
            fill={c.hairColor}
          />
        )}
        {c.hairStyle === 'short' && (
          <path
            d="M35 44C36 27 46 21 60 21C74 21 84 27 85 44C76 35 44 35 35 44Z"
            fill={c.hairColor}
          />
        )}
        {c.hairStyle === 'spiky' && (
          <path
            d="M35 44L38 25L48 31L55 17L64 29L74 18L80 31L85 26L85 44C74 36 46 36 35 44Z"
            fill={c.hairColor}
          />
        )}
        {c.hairStyle === 'bun' && (
          <>
            <circle cx="60" cy="17" r="10" fill={c.hairColor} />
            <path
              d="M35 45C36 28 46 22 60 22C74 22 84 28 85 45C75 36 45 36 35 45Z"
              fill={c.hairColor}
            />
          </>
        )}
        {(c.hairStyle === 'wavy' || c.hairStyle === 'bob') && (
          <path
            d="M35 44C38 28 48 23 60 23C72 23 82 28 85 44C76 35 66 34 60 39C54 34 44 35 35 44Z"
            fill={c.hairColor}
          />
        )}

        {/* Hats */}
        {c.hatStyle === 'cap' && (
          <g>
            <path d="M33 38C34 22 46 16 60 16C74 16 86 22 87 38H33Z" fill={c.hatColor} />
            <path d="M32 37H94C94 41 86 43 74 42H32V37Z" fill={c.hatColor} />
          </g>
        )}
        {c.hatStyle === 'beanie' && (
          <g>
            <path d="M34 38C35 20 46 14 60 14C74 14 85 20 86 38H34Z" fill={c.hatColor} />
            <rect x="33" y="33" width="54" height="8" rx="4" fill="#FFFFFF" fillOpacity="0.22" />
            <circle cx="60" cy="12" r="5" fill={c.hatColor} />
          </g>
        )}
        {c.hatStyle === 'headband' && (
          <rect x="35" y="32" width="50" height="6" rx="3" fill={c.hatColor} />
        )}
        {c.hatStyle === 'grad' && (
          <g>
            <polygon points="60,10 92,22 60,34 28,22" fill={c.hatColor} />
            <rect x="44" y="25" width="32" height="9" rx="2" fill={c.hatColor} />
            <line x1="88" y1="23" x2="88" y2="38" stroke="#FDE047" strokeWidth="2.5" />
          </g>
        )}

        {/* Brows */}
        {c.browStyle === 'natural' && (
          <>
            <path d="M44 45Q49 43 54 45" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M66 45Q71 43 76 45" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
        {c.browStyle === 'arched' && (
          <>
            <path d="M44 46Q49 41 54 45" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
            <path d="M66 45Q71 41 76 46" stroke="#1E293B" strokeWidth="2.4" strokeLinecap="round" />
          </>
        )}
        {c.browStyle === 'bold' && (
          <>
            <line x1="43" y1="44" x2="54" y2="44" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" />
            <line x1="66" y1="44" x2="77" y2="44" stroke="#0F172A" strokeWidth="3.4" strokeLinecap="round" />
          </>
        )}

        {/* Eyes */}
        {c.eyeStyle === 'normal' && (
          <>
            <circle cx="49" cy="52" r="3.2" fill="#0F172A" />
            <circle cx="71" cy="52" r="3.2" fill="#0F172A" />
            <circle cx="50" cy="51" r="1" fill="#FFFFFF" />
            <circle cx="72" cy="51" r="1" fill="#FFFFFF" />
          </>
        )}
        {c.eyeStyle === 'happy' && (
          <>
            <path d="M45 53Q49 48 53 53" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
            <path d="M67 53Q71 48 75 53" stroke="#0F172A" strokeWidth="2.8" strokeLinecap="round" />
          </>
        )}
        {c.eyeStyle === 'focused' && (
          <>
            <rect x="45" y="50" width="8" height="4" rx="2" fill="#0F172A" />
            <rect x="67" y="50" width="8" height="4" rx="2" fill="#0F172A" />
          </>
        )}
        {c.eyeStyle === 'wink' && (
          <>
            <circle cx="49" cy="52" r="3.2" fill="#0F172A" />
            <path d="M67 52Q71 49 75 52" stroke="#0F172A" strokeWidth="2.6" strokeLinecap="round" />
          </>
        )}

        {/* Glasses */}
        {c.glassesStyle === 'round' && (
          <g stroke="#0F172A" strokeWidth="2.2">
            <circle cx="49" cy="52" r="7.5" fill="#FFFFFF" fillOpacity="0.15" />
            <circle cx="71" cy="52" r="7.5" fill="#FFFFFF" fillOpacity="0.15" />
            <line x1="56.5" y1="52" x2="63.5" y2="52" />
          </g>
        )}
        {c.glassesStyle === 'square' && (
          <g stroke="#0F172A" strokeWidth="2.2">
            <rect x="41" y="46" width="16" height="11" rx="2.5" fill="#FFFFFF" fillOpacity="0.15" />
            <rect x="63" y="46" width="16" height="11" rx="2.5" fill="#FFFFFF" fillOpacity="0.15" />
            <line x1="57" y1="51" x2="63" y2="51" />
          </g>
        )}
        {c.glassesStyle === 'shades' && (
          <g>
            <rect x="40" y="46" width="17" height="11" rx="3" fill="#0F172A" />
            <rect x="63" y="46" width="17" height="11" rx="3" fill="#0F172A" />
            <line x1="57" y1="50" x2="63" y2="50" stroke="#0F172A" strokeWidth="2.5" />
          </g>
        )}

        {/* Mouth */}
        {c.mouthStyle === 'smile' && (
          <path d="M53 64Q60 70 67 64" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
        )}
        {c.mouthStyle === 'grin' && (
          <path d="M52 63Q60 73 68 63Z" fill="#FFFFFF" stroke="#7C2D12" strokeWidth="2" />
        )}
        {c.mouthStyle === 'calm' && (
          <line x1="54" y1="65" x2="66" y2="65" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
        )}
        {c.mouthStyle === 'smirk' && (
          <path d="M54 65Q62 67 67 62" stroke="#7C2D12" strokeWidth="2.5" strokeLinecap="round" />
        )}
        </svg>
      )}
    </div>
  );
}
