const ink = '#1a1208';

export function TurboMark({ size = 74 }: { size?: number }) {
  return (
    <svg className="turbo-mark" width={size} height={size} viewBox="0 0 80 80" aria-hidden="true">
      <circle cx="40" cy="40" r="36" fill="#ffd000" stroke={ink} strokeWidth="4" />
      <path d="M12 18h14v14H12zm14 14h14v14H26zM40 18h14v14H40zM12 46h14v14H12z" fill={ink} />
      <path d="M18 52a22 22 0 0 1 44 0" fill="none" stroke="#e10600" strokeWidth="6" strokeLinecap="round" />
      <path d="M40 52 L57 36" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      <circle cx="40" cy="52" r="4.5" fill="#e10600" stroke={ink} strokeWidth="2" />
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

export function RaceCar({
  body,
  number,
  numberFill = '#fff',
}: {
  body: string;
  number: string;
  numberFill?: string;
}) {
  return (
    <svg className="race-car" viewBox="0 0 280 150" aria-hidden="true">
      <path d="M8 96 H40" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <path d="M8 112 H28" stroke={ink} strokeWidth="6" strokeLinecap="round" />
      <rect x="48" y="78" width="196" height="40" rx="16" fill={body} stroke={ink} strokeWidth="5" />
      <path d="M92 78 L118 42 H176 L208 78" fill={body} stroke={ink} strokeWidth="5" strokeLinejoin="round" />
      <rect x="124" y="50" width="40" height="22" rx="4" fill="#dff3ff" stroke={ink} strokeWidth="4" />
      <circle cx="98" cy="120" r="20" fill="#222" stroke={ink} strokeWidth="5" />
      <circle cx="198" cy="120" r="20" fill="#222" stroke={ink} strokeWidth="5" />
      <circle cx="98" cy="120" r="7" fill="#ffd000" />
      <circle cx="198" cy="120" r="7" fill="#ffd000" />
      <text
        x="150"
        y="106"
        textAnchor="middle"
        fontSize="28"
        fontWeight="700"
        fill={numberFill}
        stroke={ink}
        strokeWidth="2"
        fontFamily="Fredoka, sans-serif"
      >
        {number}
      </text>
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
