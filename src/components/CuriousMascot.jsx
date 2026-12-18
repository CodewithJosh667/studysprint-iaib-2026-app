import React from 'react';

/**
 * Charismatic animated robot "Curious":
 * Sleek dark armor, glowing eyes, bright red builder cap, red flag, and walking legs.
 * Supports mood: 'idle' | 'walking' | 'celebrating' | 'angry'
 */
export default function CuriousMascot({
  mood = 'idle',
  size = 'md',
  withFlag = true,
  className = '',
}) {
  const sizeMap = {
    xs: 'w-10 h-10',
    sm: 'w-14 h-14',
    md: 'w-20 h-20',
    lg: 'w-28 h-28',
  };

  const animClass =
    mood === 'celebrating'
      ? 'animate-celebrate-jump'
      : mood === 'angry'
      ? 'animate-angry-shake'
      : 'animate-robot-walk';

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        sizeMap[size] || sizeMap.md
      } ${animClass} ${className}`}
      aria-hidden="true"
    >
      <svg viewBox="0 0 110 110" className="w-full h-full drop-shadow-lg" fill="none">
        {/* Floor Shadow */}
        <ellipse cx="56" cy="103" rx="22" ry="4.5" fill="#000000" fillOpacity="0.35" />

        {/* Celebration Sparkles */}
        {mood === 'celebrating' && (
          <>
            <path d="M18 18L20 23L25 25L20 27L18 32L16 27L11 25L16 23L18 18Z" fill="#FDE047" />
            <path d="M92 16L94 21L99 23L94 25L92 30L90 25L85 23L90 21L92 16Z" fill="#34D399" />
          </>
        )}

        {/* Red Flag (Left Hand) */}
        {withFlag && mood !== 'angry' && (
          <g>
            <line x1="25" y1="36" x2="25" y2="76" stroke="#D97706" strokeWidth="3" strokeLinecap="round" />
            <polygon points="25,36 8,43 25,50" fill="#EF4444" stroke="#991B1B" strokeWidth="1.5" />
          </g>
        )}

        {/* Left Arm */}
        <rect x="24" y="64" width="12" height="7" rx="3.5" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />

        {/* Walking / Bobbing Legs */}
        <g className="animate-leg-left">
          <rect x="42" y="84" width="9" height="12" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="39" y="93" width="14" height="6" rx="3" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
        </g>
        <g className="animate-leg-right">
          <rect x="61" y="84" width="9" height="12" rx="3" fill="#1E293B" stroke="#0F172A" strokeWidth="1.5" />
          <rect x="59" y="93" width="14" height="6" rx="3" fill="#475569" stroke="#0F172A" strokeWidth="1.5" />
        </g>

        {/* Torso (Dark Sleek Armor + Red Core) */}
        <rect x="37" y="60" width="38" height="26" rx="8" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        <rect x="45" y="66" width="22" height="14" rx="4" fill="#0F172A" />
        <rect
          x="52"
          y="69"
          width="8"
          height="8"
          rx="2"
          fill={mood === 'celebrating' ? '#10B981' : '#EF4444'}
        />

        {/* Right Arm (Pointing / Waving) */}
        {mood === 'angry' ? (
          <g className="animate-point-finger">
            <rect x="75" y="62" width="18" height="7" rx="3.5" fill="#EF4444" stroke="#7F1D1D" strokeWidth="1.5" />
            <circle cx="94" cy="65.5" r="4" fill="#FCA5A5" />
          </g>
        ) : (
          <g>
            <rect x="75" y="60" width="12" height="7" rx="3.5" transform="rotate(-22 75 60)" fill="#334155" stroke="#0F172A" strokeWidth="1.5" />
            <circle cx="87" cy="56" r="4" fill="#64748B" />
          </g>
        )}

        {/* Head Armor */}
        <rect x="32" y="25" width="48" height="36" rx="12" fill="#1E293B" stroke="#0F172A" strokeWidth="2.5" />
        {/* Ear Pods */}
        <rect x="26" y="36" width="6" height="14" rx="3" fill="#EF4444" stroke="#7F1D1B" strokeWidth="1.5" />
        <rect x="80" y="36" width="6" height="14" rx="3" fill="#EF4444" stroke="#7F1D1B" strokeWidth="1.5" />

        {/* Visor */}
        <rect
          x="38"
          y="33"
          width="36"
          height="21"
          rx="7"
          fill={mood === 'angry' ? '#3B0A0A' : '#090D16'}
        />

        {/* Eyes */}
        {mood === 'angry' ? (
          <>
            <line x1="41" y1="36" x2="51" y2="41" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
            <line x1="71" y1="36" x2="61" y2="41" stroke="#EF4444" strokeWidth="3.2" strokeLinecap="round" />
            <rect x="43" y="42" width="7" height="7" rx="2" fill="#EF4444" />
            <rect x="62" y="42" width="7" height="7" rx="2" fill="#EF4444" />
          </>
        ) : mood === 'celebrating' ? (
          <>
            <path d="M42 45Q46 39 50 45" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" />
            <path d="M62 45Q66 39 70 45" stroke="#34D399" strokeWidth="3.2" strokeLinecap="round" />
          </>
        ) : (
          <>
            <g className="animate-blink-eye">
              <rect x="43" y="39" width="7" height="9" rx="2.5" fill="#F8FAFC" />
            </g>
            <g className="animate-blink-eye">
              <rect x="62" y="39" width="7" height="9" rx="2.5" fill="#F8FAFC" />
            </g>
          </>
        )}

        {/* Red Builder Cap + Antenna */}
        <path d="M33 29C34 15 44 11 56 11C68 11 78 15 79 29H33Z" fill="#EF4444" stroke="#7F1D1D" strokeWidth="2" />
        <path d="M31 27H86C86 31 76 32 62 31H31V27Z" fill="#DC2626" stroke="#7F1D1D" strokeWidth="1.5" />
        <line x1="56" y1="4" x2="56" y2="12" stroke="#94A3B8" strokeWidth="2.5" strokeLinecap="round" />
        <circle cx="56" cy="4" r="3" fill="#EF4444" />
      </svg>
    </div>
  );
}
