import { CHILDREN } from '../types';

const ink = '#1a1208';

export function TurboMark({ size = 74 }: { size?: number }) {
  const squares = [];
  for (let row = 0; row < 3; row += 1) {
    for (let col = 0; col < 4; col += 1) {
      squares.push(
        <rect
          key={`${row}-${col}`}
          x={22 + col * 6}
          y={14 + row * 6}
          width="6"
          height="6"
          fill={(row + col) % 2 === 0 ? ink : '#fff'}
        />,
      );
    }
  }
  return (
    <svg className="turbo-mark" width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="37" fill={ink} />
      <circle cx="40" cy="40" r="33" fill="#ffd000" />
      <rect x="16" y="14" width="4" height="24" rx="1.2" fill={ink} />
      {squares}
      <path d="M22 58a18 18 0 0 1 36 0" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
      <path d="M40 58 L55 42" stroke="#e10600" strokeWidth="4.5" strokeLinecap="round" />
      <circle cx="40" cy="58" r="4.5" fill="#e10600" stroke={ink} strokeWidth="2" />
    </svg>
  );
}

export function CoinIcon({ size = 42 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <circle cx="32" cy="32" r="28" fill="#ffd000" stroke={ink} strokeWidth="4" />
      <circle cx="32" cy="32" r="20" fill="none" stroke="#e10600" strokeWidth="3" />
      <polygon
        points="32,16 36.2,26.2 47,26.8 38.6,33.6 41.4,44 32,37.8 22.6,44 25.4,33.6 17,26.8 27.8,26.2"
        fill="#e10600"
      />
    </svg>
  );
}

export function RaceCar({ driver }: { driver: 'darren' | 'jasper' }) {
  const body = CHILDREN[driver].color;
  return (
    <svg
      className="race-car"
      viewBox="40 50 350 128"
      role="img"
      aria-label={driver === 'darren' ? 'Darren 的藍色賽車' : 'Jasper 的橙色賽車'}
    >
      <ellipse cx="200" cy="172" rx="130" ry="5" fill="#1a1208" opacity="0.12" />
      <circle cx="104" cy="136" r="34" fill="#1a1208" />
      <circle cx="248" cy="136" r="34" fill="#1a1208" />
      <circle cx="104" cy="136" r="14" fill="#f4f1ea" />
      <circle cx="248" cy="136" r="14" fill="#f4f1ea" />
      <circle cx="104" cy="136" r="5" fill="#1a1208" />
      <circle cx="248" cy="136" r="5" fill="#1a1208" />
      <path
        fill={body}
        stroke={ink}
        strokeWidth="4"
        strokeLinejoin="round"
        d="M52 146 L52 118 Q52 106 74 104 L148 100 L176 64 L228 64 L258 102 L350 108 L360 116 L360 146 L290 146 A42 42 0 0 0 206 146 L146 146 A42 42 0 0 0 62 146 Z"
      />
      <path fill={body} stroke={ink} strokeWidth="4" strokeLinejoin="round" d="M310 124 L310 76 L322 76 L322 124 Z" />
      <path fill={body} stroke={ink} strokeWidth="4" strokeLinejoin="round" d="M334 126 L334 76 L346 76 L346 126 Z" />
      <path fill={body} stroke={ink} strokeWidth="4" strokeLinejoin="round" d="M300 62 L374 62 L374 78 L300 78 Z" />
      <path fill="#d7f3ff" d="M160 96 L172 76 L184 76 L176 98 Z" />
      <path fill="#d7f3ff" d="M190 74 L220 74 L222 98 L184 100 Z" />
      <path fill="#d7f3ff" d="M234 80 L248 94 L250 100 L238 100 Z" />
      <path fill="#fff" d="M156 114 H230 V122 H156 Z" />
      <rect x="56" y="110" width="14" height="8" rx="2" fill="#fff6c2" />
      <rect x="348" y="122" width="10" height="12" rx="2" fill="#ffd000" />
    </svg>
  );
}

export function PitHelmet() {
  return (
    <svg className="race-car" viewBox="0 0 280 150" aria-hidden="true">
      <ellipse cx="140" cy="128" rx="90" ry="12" fill="#f3d48a" />
      <path
        d="M70 92 a70 58 0 0 1 140 0 v24 H70 Z"
        fill="#ffd000"
        stroke={ink}
        strokeWidth="5"
      />
      <path d="M78 96 h124 v20 H78 Z" fill="#1a1208" />
      <rect x="118" y="70" width="44" height="18" rx="4" fill="#e10600" stroke={ink} strokeWidth="4" />
      <circle cx="104" cy="78" r="8" fill="#fff" stroke={ink} strokeWidth="3" />
      <path d="M40 118 h36 M204 118 h36" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    </svg>
  );
}
