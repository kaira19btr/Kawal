import React, { useId } from 'react';
import { cn } from '../lib/utils';

export interface KawalLogoProps {
  size?: 'sm' | 'md' | 'lg' | 'xl';
  variant?: 'light' | 'dark' | 'mono';
  isAuthenticating?: boolean;
  showWordmark?: boolean;
  onClick?: () => void;
  className?: string;
}

const SIZE_MAP = {
  sm: 36,
  md: 46,
  lg: 112,
  xl: 176,
};

export const KawalLogo: React.FC<KawalLogoProps> = ({
  size = 'md',
  variant = 'dark',
  isAuthenticating = false,
  showWordmark = false,
  onClick,
  className,
}) => {
  const uid = useId().replace(/:/g, '');
  const px = SIZE_MAP[size];
  const isLarge = size === 'lg' || size === 'xl';

  const shieldId = `kw-shield-${uid}`;
  const edgeId = `kw-edge-${uid}`;
  const goldId = `kw-gold-${uid}`;
  const glassId = `kw-glass-${uid}`;
  const windowId = `kw-window-${uid}`;
  const glowId = `kw-glow-${uid}`;
  const softGlowId = `kw-softglow-${uid}`;
  const shadowId = `kw-shadow-${uid}`;
  const clipId = `kw-clip-${uid}`;

  const svgContent = (
    <div
      className={cn(
        'relative inline-flex items-center justify-center select-none',
        onClick && 'cursor-pointer group',
        className
      )}
    >
      {/* Ambient backdrop glow for lg/xl or authenticating */}
      {(isLarge || isAuthenticating) && variant !== 'mono' && (
        <span
          aria-hidden="true"
          className={cn(
            'pointer-events-none absolute rounded-full blur-2xl transition-opacity duration-500',
            isAuthenticating
              ? 'inset-0 bg-cyan-400/50 animate-pulse'
              : 'inset-2 bg-cyan-400/30 group-hover:bg-cyan-300/45'
          )}
        />
      )}

      {/* Futuristic Authenticating HUD Rings & Holographic Aura */}
      {isAuthenticating && (
        <>
          <span
            aria-hidden="true"
            className="kw-auth-ring pointer-events-none absolute -inset-2 rounded-full border-2 border-cyan-300/80 shadow-[0_0_24px_rgba(39,224,255,0.65)]"
          />
          <span
            aria-hidden="true"
            className="kw-auth-ring pointer-events-none absolute -inset-2 rounded-full border border-amber-300/70"
            style={{ animationDelay: '0.38s' }}
          />
          <span
            aria-hidden="true"
            className="kw-auth-ring pointer-events-none absolute -inset-2 rounded-full border border-emerald-300/60"
            style={{ animationDelay: '0.76s' }}
          />
        </>
      )}

      <svg
        width={px}
        height={px}
        viewBox="0 0 240 240"
        role="img"
        aria-label="Logo KAWAL — Perisai Akuntabilitas 5 Pilar"
        className={cn(
          'relative overflow-visible transition-transform duration-300',
          onClick && 'group-hover:scale-[1.04]',
          variant !== 'mono' && 'drop-shadow-[0_6px_16px_rgba(38,191,255,0.38)]'
        )}
      >
        <defs>
          <linearGradient id={shieldId} x1="0.08" y1="0.02" x2="0.92" y2="1">
            <stop offset="0" stopColor="#2b2f9e" />
            <stop offset="0.48" stopColor="#2f6bff" />
            <stop offset="1" stopColor="#27e0ff" />
          </linearGradient>
          <linearGradient id={edgeId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffffff" stopOpacity="0.95" />
            <stop offset="0.35" stopColor="#9eeeff" stopOpacity="0.55" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.1" />
          </linearGradient>
          <linearGradient id={goldId} x1="0" y1="0" x2="0.9" y2="1">
            <stop stopColor="#fff1a6" />
            <stop offset="0.42" stopColor="#ffe27a" />
            <stop offset="1" stopColor="#ff9f1c" />
          </linearGradient>
          <linearGradient id={glassId} x1="0" y1="0" x2="1" y2="1">
            <stop stopColor="#ffffff" stopOpacity="0.9" />
            <stop offset="0.35" stopColor="#bcecff" stopOpacity="0.22" />
            <stop offset="1" stopColor="#ffffff" stopOpacity="0.06" />
          </linearGradient>
          <radialGradient id={windowId}>
            <stop stopColor="#ffffff" />
            <stop offset="0.58" stopColor="#e5f8ff" />
            <stop offset="1" stopColor="#8edfff" />
          </radialGradient>
          <filter id={glowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="3.5" result="b" />
            <feMerge>
              <feMergeNode in="b" />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <filter id={softGlowId} x="-60%" y="-60%" width="220%" height="220%">
            <feGaussianBlur stdDeviation="8" />
          </filter>
          <filter id={shadowId} x="-40%" y="-40%" width="180%" height="190%">
            <feGaussianBlur in="SourceAlpha" stdDeviation="3" result="blur" />
            <feOffset dy="4" result="off" />
            <feComponentTransfer>
              <feFuncA type="linear" slope="0.34" />
            </feComponentTransfer>
            <feMerge>
              <feMergeNode />
              <feMergeNode in="SourceGraphic" />
            </feMerge>
          </filter>
          <clipPath id={clipId}>
            <path d="M120 15 199 47 193 137Q185 190 120 226 55 190 47 137L41 47Z" />
          </clipPath>
        </defs>

        {variant === 'mono' ? (
          <g>
            <path
              d="M120 15 199 47 193 137Q185 190 120 226 55 190 47 137L41 47Z"
              fill="none"
              stroke="currentColor"
              strokeWidth="5"
            />
            <path
              d="M120 28 187 55 181 135Q174 178 120 209 66 178 59 135L53 55Z"
              fill="currentColor"
              fillOpacity="0.08"
              stroke="currentColor"
              strokeOpacity="0.7"
              strokeWidth="2"
            />
            <circle cx="120" cy="108" r="45" fill="none" stroke="currentColor" strokeWidth="3" />
            <path
              d="M105 91Q105 78 120 68Q135 78 135 91V118Q120 130 105 118ZM105 101 91 112Q88 126 106 132L119 134V121ZM135 101 149 112Q152 126 134 132L121 134V121ZM120 128V153M99 151H141M105 151 99 162M135 151 141 162"
              fill="currentColor"
              stroke="currentColor"
              strokeWidth="3"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <circle cx="137" cy="133" r="10" fill="currentColor" />
            <path
              d="m132 133 3 3 7-7"
              fill="none"
              stroke={variant === 'mono' ? '#101d3b' : '#ffffff'}
              strokeWidth="2.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <ellipse
              cx="120"
              cy="120"
              rx="108"
              ry="86"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeOpacity="0.8"
              transform="rotate(-27 120 120)"
            />
          </g>
        ) : (
          <g>
            {/* Outer subtle orbit */}
            <ellipse
              cx="120"
              cy="120"
              rx="102"
              ry="79"
              fill="none"
              stroke="#4deaff"
              strokeOpacity={isAuthenticating ? '0.55' : '0.22'}
              strokeWidth={isAuthenticating ? '1.8' : '1.2'}
              transform="rotate(-27 120 120)"
            />
            <ellipse
              className={isLarge ? 'kw-orbit-ring' : undefined}
              cx="120"
              cy="120"
              rx="108"
              ry="86"
              fill="none"
              stroke={`url(#${edgeId})`}
              strokeWidth="2.5"
              transform="rotate(-27 120 120)"
              filter={isLarge ? `url(#${glowId})` : undefined}
            />

            {/* Futuristic Counter-Rotating HUD Scanner Reticle during Authentication */}
            {isAuthenticating && (
              <g className="kw-hud-rot" filter={`url(#${glowId})`}>
                <circle
                  cx="120"
                  cy="120"
                  r="114"
                  fill="none"
                  stroke="#27e0ff"
                  strokeWidth="2"
                  strokeDasharray="18 10 6 10"
                  strokeOpacity="0.88"
                />
                <circle
                  cx="120"
                  cy="120"
                  r="98"
                  fill="none"
                  stroke="#ffbd42"
                  strokeWidth="1.4"
                  strokeDasharray="8 14"
                  strokeOpacity="0.8"
                />
                <path
                  d="M120 4V15M120 225V236M4 120H15M225 120H236"
                  stroke="#27e0ff"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              </g>
            )}

            {/* Main layered glass shield */}
            <g
              className={isLarge ? 'kw-shield-in' : undefined}
              filter={`url(#${shadowId})`}
            >
              <path
                d="M120 15 199 47 193 137Q185 190 120 226 55 190 47 137L41 47Z"
                fill={`url(#${shieldId})`}
                stroke="#9cefff"
                strokeOpacity="0.85"
                strokeWidth="2.5"
              />
              <path
                d="M120 22 191 51 185 136Q178 182 120 216 62 182 55 136L49 51Z"
                fill="none"
                stroke={`url(#${edgeId})`}
                strokeWidth="2"
              />
              <path
                d="M54 52Q120 20 186 52"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.65"
                strokeWidth="3"
                strokeLinecap="round"
              />
              <path
                d="M57 60Q120 32 183 60"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.16"
                strokeWidth="9"
                strokeLinecap="round"
              />
            </g>

            {/* Clipped interior: subtle hash grid, particles, radial window, golden chair, verified check, sheen */}
            <g clipPath={`url(#${clipId})`}>
              <g opacity="0.22" stroke="#baf8ff" strokeWidth="0.75">
                <path d="M42 76H198M42 92H198M42 108H198M42 124H198M42 140H198M42 156H198M42 172H198" />
                <path d="M64 42V202M80 38V210M96 30V218M144 30V218M160 38V210M176 42V202" />
                <path
                  d="M48 90h22v12h14m70 44h20v-12h20M58 166h26v-10h12m64-94h14v12h18"
                  fill="none"
                />
              </g>

              {isLarge && (
                <g fill="#d9fbff" opacity="0.78">
                  <circle className="kw-particle" cx="76" cy="168" r="1.8" />
                  <circle
                    className="kw-particle"
                    cx="164"
                    cy="150"
                    r="1.5"
                    style={{ animationDelay: '-1.6s' }}
                  />
                  <circle
                    className="kw-particle"
                    cx="145"
                    cy="86"
                    r="1.4"
                    style={{ animationDelay: '-3.2s' }}
                  />
                </g>
              )}

              <circle cx="120" cy="111" r="52" fill="#061d54" opacity="0.25" />
              <circle
                cx="120"
                cy="108"
                r="47"
                fill={`url(#${glassId})`}
                stroke="#ffffff"
                strokeOpacity="0.55"
                strokeWidth="1.5"
              />
              <circle cx="120" cy="108" r="42" fill={`url(#${windowId})`} opacity="0.97" />
              <path
                d="M91 77Q120 57 149 77"
                fill="none"
                stroke="#ffffff"
                strokeOpacity="0.92"
                strokeWidth="3"
                strokeLinecap="round"
              />

              {/* Golden Chair — "Kursi Kampus Bukan Komoditas" */}
              <g
                className={isLarge ? 'kw-chair-float' : undefined}
                filter={`url(#${shadowId})`}
              >
                <path
                  d="M105 91Q105 78 120 68Q135 78 135 91V118Q135 124 120 129Q105 124 105 118Z"
                  fill={`url(#${goldId})`}
                  stroke="#fff4bd"
                  strokeWidth="1.2"
                />
                <path
                  d="M105 101 91 112Q88 126 106 132L119 134V121Q106 117 105 101Z"
                  fill={`url(#${goldId})`}
                />
                <path
                  d="M135 101 149 112Q152 126 134 132L121 134V121Q134 117 135 101Z"
                  fill={`url(#${goldId})`}
                />
                <path
                  d="M120 128V153M99 151H141M105 151 99 162M135 151 141 162"
                  fill="none"
                  stroke="#ffb52c"
                  strokeWidth="5"
                  strokeLinecap="round"
                />
                <path
                  d="M109 84Q120 73 131 84"
                  fill="none"
                  stroke="#ffffff"
                  strokeOpacity="0.82"
                  strokeWidth="2"
                  strokeLinecap="round"
                />
              </g>

              {/* Emerald verified badge */}
              <g filter={`url(#${glowId})`}>
                <circle cx="137" cy="133" r="11" fill="#13c99a" stroke="#e4fff7" strokeWidth="2" />
                <path
                  d="m132 133 3.3 3.3 6.6-7"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </g>

              {isLarge && (
                <path
                  className="kw-sheen-sweep"
                  d="M44 46 82 34 198 184 160 196Z"
                  fill="#ffffff"
                  opacity="0.18"
                  filter={`url(#${softGlowId})`}
                />
              )}

              {/* Holographic Laser Scan Beam during Authentication */}
              {isAuthenticating && (
                <g className="kw-scan-beam" filter={`url(#${glowId})`}>
                  <rect x="35" y="102" width="170" height="16" fill="#27e0ff" opacity="0.24" />
                  <line
                    x1="35"
                    y1="110"
                    x2="205"
                    y2="110"
                    stroke="#a5f3fc"
                    strokeWidth="3"
                  />
                </g>
              )}
            </g>

            {/* 5 Pillar Nodes orbiting the shield */}
            <g
              className={
                isAuthenticating
                  ? 'kw-nodes-rot-fast'
                  : isLarge
                  ? 'kw-nodes-rot'
                  : undefined
              }
              filter={isLarge ? `url(#${glowId})` : undefined}
            >
              <g className={isLarge ? 'kw-node-item' : undefined}>
                <circle cx="20" cy="112" r="7" fill="#27e0ff" />
                <circle cx="20" cy="112" r="3.4" fill="#ffffff" />
              </g>
              <g
                className={isLarge ? 'kw-node-item' : undefined}
                style={{ animationDelay: '0.6s' }}
              >
                <circle cx="71" cy="34" r="7" fill="#9b75ff" />
                <circle cx="71" cy="34" r="3.4" fill="#ffffff" />
              </g>
              <g
                className={isLarge ? 'kw-node-item' : undefined}
                style={{ animationDelay: '1.2s' }}
              >
                <circle cx="171" cy="49" r="7" fill="#20d6b2" />
                <circle cx="171" cy="49" r="3.4" fill="#ffffff" />
              </g>
              <g
                className={isLarge ? 'kw-node-item' : undefined}
                style={{ animationDelay: '1.8s' }}
              >
                <circle cx="216" cy="128" r="7" fill="#ffbd42" />
                <circle cx="216" cy="128" r="3.4" fill="#ffffff" />
              </g>
              <g
                className={isLarge ? 'kw-node-item' : undefined}
                style={{ animationDelay: '2.4s' }}
              >
                <circle cx="122" cy="207" r="7" fill="#ed68d4" />
                <circle cx="122" cy="207" r="3.4" fill="#ffffff" />
              </g>
            </g>
          </g>
        )}
      </svg>
    </div>
  );

  const wordmark = showWordmark && (
    <div className="flex flex-col leading-tight">
      <span
        className={cn(
          'font-display font-extrabold tracking-[0.2em]',
          size === 'sm' ? 'text-sm' : size === 'md' ? 'text-base' : 'text-xl',
          variant === 'light'
            ? 'text-slate-900 dark:text-amber-300'
            : variant === 'mono'
            ? 'text-current'
            : 'bg-gradient-to-r from-amber-200 via-amber-400 to-amber-200 bg-clip-text text-transparent'
        )}
      >
        KAWAL
      </span>
      <span
        className={cn(
          'bg-clip-text text-[10px] font-bold tracking-wider',
          variant === 'light'
            ? 'bg-gradient-to-r from-[#101d3b] via-[#1c4b82] to-teal-700 text-transparent dark:from-cyan-200 dark:via-teal-200 dark:to-amber-300'
            : variant === 'mono'
            ? 'text-current'
            : 'bg-gradient-to-r from-cyan-200 via-teal-200 to-amber-300 text-transparent'
        )}
      >
        Kursi Kampus Bukan Komoditas
      </span>
    </div>
  );

  if (onClick) {
    return (
      <button
        type="button"
        onClick={onClick}
        title="Klik untuk melihat filosofi & struktur 5 pilar logo KAWAL"
        className={cn(
          'inline-flex items-center gap-2.5 rounded-xl text-left transition-opacity hover:opacity-95 focus-visible:outline-2 focus-visible:outline-amber-400',
          className
        )}
      >
        {svgContent}
        {wordmark}
      </button>
    );
  }

  return (
    <div className={cn('inline-flex items-center gap-2.5', className)}>
      {svgContent}
      {wordmark}
    </div>
  );
};
