import type { ReactNode } from 'react';

const ink = '#1a1208';

export const ILLUSTRATION_KEYS: string[] = [
  'hand',
  'head',
  'eye',
  'ear',
  'nose',
  'mouth',
  'arm',
  'leg',
  'foot',
  'finger',
  'toe',
  'knee',
  'shoulder',
  'hair',
  'red',
  'blue',
  'yellow',
  'green',
  'orange',
  'purple',
  'pink',
  'black',
  'white',
  'brown',
  'cat',
  'dog',
  'bird',
  'fish',
  'rabbit',
  'duck',
  'pig',
  'cow',
  'horse',
  'lion',
  'mum',
  'dad',
  'brother',
  'sister',
  'baby',
  'grandma',
  'grandpa',
  'book',
  'pen',
  'pencil',
  'desk',
  'chair',
  'bag',
  'ruler',
  'eraser',
  'default',
];

const pictures = new Set<string>(ILLUSTRATION_KEYS.filter((key) => key !== 'default'));

function stroke(width = 4) {
  return { stroke: ink, strokeWidth: width, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
}

function Fallback({ title }: { title: string }) {
  return (
    <svg viewBox="0 0 240 200" role="img" aria-label={title} className="word-art">
      <rect width="240" height="200" rx="28" fill="#fff6ea" />
      <circle cx="120" cy="88" r="46" fill="#ffd000" stroke={ink} strokeWidth="6" />
      <text x="120" y="168" textAnchor="middle" fontSize="22" fontWeight="700" fill={ink} fontFamily="Noto Sans TC, sans-serif">
        {title.slice(0, 8)}
      </text>
    </svg>
  );
}

export function WordArt({ illustration, title }: { illustration: string; title: string }) {
  if (!pictures.has(illustration)) return <Fallback title={title} />;
  return <img className="word-art" src={`${import.meta.env.BASE_URL}art/${illustration}.jpg`} alt={title} />;
}

export function DessertArt({ icon, title }: { icon: string; title: string }) {
  let picture: ReactNode = (
    <g>
      <circle cx="70" cy="60" r="40" fill="#ffd000" {...stroke(4)} />
      <path d="M50 64h40M70 44v40" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    </g>
  );
  if (icon === 'ice-cream') {
    picture = (
      <g>
        <path d="M70 112 L48 58 h44z" fill="#f4a261" {...stroke(4)} />
        <circle cx="70" cy="48" r="26" fill="#ff8fab" {...stroke(4)} />
        <circle cx="52" cy="42" r="16" fill="#fff3bf" {...stroke(4)} />
        <circle cx="88" cy="42" r="16" fill="#c0eb75" {...stroke(4)} />
      </g>
    );
  } else if (icon === 'pudding') {
    picture = (
      <g>
        <path d="M34 48h72v40a20 20 0 0 1-20 20H54a20 20 0 0 1-20-20z" fill="#ffd43b" {...stroke(4)} />
        <ellipse cx="70" cy="48" rx="36" ry="12" fill="#fab005" {...stroke(4)} />
        <circle cx="70" cy="30" r="10" fill="#e03131" {...stroke(3)} />
      </g>
    );
  } else if (icon === 'cookie') {
    picture = (
      <g>
        <circle cx="70" cy="62" r="40" fill="#e0903a" {...stroke(4)} />
        <circle cx="54" cy="52" r="5" fill="#5c3310" />
        <circle cx="78" cy="48" r="5" fill="#5c3310" />
        <circle cx="66" cy="70" r="5" fill="#5c3310" />
        <circle cx="88" cy="72" r="4" fill="#5c3310" />
      </g>
    );
  } else if (icon === 'jelly') {
    picture = (
      <g>
        <path d="M36 40 h68 v36 a28 28 0 0 1-68 0z" fill="#66d9e8" {...stroke(4)} />
        <path d="M36 40 h68 v10 H36z" fill="#ffd43b" {...stroke(4)} />
        <circle cx="58" cy="78" r="6" fill="#ff6b6b" />
        <circle cx="80" cy="86" r="5" fill="#69db7c" />
        <circle cx="74" cy="68" r="4" fill="#ff922b" />
      </g>
    );
  }
  return (
    <svg viewBox="0 0 140 120" role="img" aria-label={title} className="dessert-art">
      {picture}
    </svg>
  );
}
