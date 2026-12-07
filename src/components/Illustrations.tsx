import type { ReactElement, ReactNode } from 'react';

const ink = '#1a1208';
const skin = '#ffc39a';

type Art = (props: { title: string }) => ReactElement;

function Frame({ title, bg, children }: { title: string; bg: string; children: ReactNode }) {
  return (
    <svg viewBox="0 0 240 200" role="img" aria-label={title} className="word-art">
      <rect width="240" height="200" rx="32" fill={bg} />
      <rect x="5" y="5" width="230" height="190" rx="28" fill="none" stroke={ink} strokeWidth="6" />
      {children}
    </svg>
  );
}

function stroke(width = 5) {
  return { stroke: ink, strokeWidth: width, strokeLinejoin: 'round' as const, strokeLinecap: 'round' as const };
}

const hand: Art = ({ title }) => (
  <Frame title={title} bg="#ffe8d2">
    <g fill={skin} {...stroke()}>
      <rect x="96" y="28" width="22" height="62" rx="11" />
      <rect x="120" y="18" width="22" height="74" rx="11" />
      <rect x="144" y="28" width="22" height="64" rx="11" />
      <rect x="166" y="42" width="20" height="50" rx="10" />
      <path d="M78 96c-18 10-28 32-18 50 8 16 28 20 44 16l86 6c20 2 34-12 32-30-2-20-18-32-38-34H108c-12 0-22 2-30-8z" />
      <path d="M64 118c-16 4-24 20-16 32 8 12 24 12 34 4" />
    </g>
  </Frame>
);

const head: Art = ({ title }) => (
  <Frame title={title} bg="#fff1c9">
    <circle cx="120" cy="104" r="62" fill={skin} {...stroke(6)} />
    <path d="M70 86c8-40 102-48 124-8" fill="#3b2414" />
    <circle cx="98" cy="104" r="6" fill={ink} />
    <circle cx="142" cy="104" r="6" fill={ink} />
    <path d="M104 132q16 16 32 0" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
    <circle cx="84" cy="118" r="8" fill="#ffb4c8" />
    <circle cx="156" cy="118" r="8" fill="#ffb4c8" />
  </Frame>
);

const eye: Art = ({ title }) => (
  <Frame title={title} bg="#e7f6ff">
    <ellipse cx="120" cy="104" rx="78" ry="46" fill="#fff" {...stroke(6)} />
    <circle cx="120" cy="104" r="26" fill="#3aa0ff" {...stroke()} />
    <circle cx="120" cy="104" r="12" fill={ink} />
    <circle cx="112" cy="96" r="5" fill="#fff" />
  </Frame>
);

const ear: Art = ({ title }) => (
  <Frame title={title} bg="#fff0e4">
    <path
      d="M150 36c40 10 58 58 40 96-14 30-48 40-70 24 18-8 28-28 22-48-8-24-6-52 8-72z"
      fill={skin}
      {...stroke(6)}
    />
    <path d="M138 70c16 8 22 28 12 46-8 14-20 16-28 8" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
  </Frame>
);

const nose: Art = ({ title }) => (
  <Frame title={title} bg="#fff6ea">
    <path d="M120 36c8 28 8 52 0 78" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    <path d="M86 112c10 22 58 22 68 0-16 16-52 16-68 0z" fill={skin} {...stroke(6)} />
    <circle cx="102" cy="116" r="6" fill="#e39b88" />
    <circle cx="138" cy="116" r="6" fill="#e39b88" />
  </Frame>
);

const mouth: Art = ({ title }) => (
  <Frame title={title} bg="#ffe3ea">
    <path d="M48 92c20-28 124-28 144 0-28 48-116 48-144 0z" fill="#ff5d73" {...stroke(6)} />
    <path d="M62 96c18 20 98 20 116 0" fill="#fff" />
    <path d="M78 108c14 16 70 16 84 0" fill="#ff8b9a" />
  </Frame>
);

const arm: Art = ({ title }) => (
  <Frame title={title} bg="#e8fff1">
    <path d="M54 150c20-70 40-78 62-40 10 18 28 18 40 4 18-22 48-10 52 16 4 28-20 40-40 28-16-10-22-8-30 8-14 28-58 30-84-16z" fill={skin} {...stroke(6)} />
    <circle cx="168" cy="78" r="22" fill={skin} {...stroke()} />
  </Frame>
);

const leg: Art = ({ title }) => (
  <Frame title={title} bg="#e7f8ff">
    <path d="M96 28h40c8 0 12 8 10 16l-8 78h-44L86 44c-2-8 2-16 10-16z" fill="#4dabf7" {...stroke(6)} />
    <rect x="86" y="112" width="62" height="28" rx="12" fill={skin} {...stroke()} />
    <rect x="78" y="132" width="78" height="28" rx="12" fill="#ffd43b" {...stroke()} />
  </Frame>
);

const foot: Art = ({ title }) => (
  <Frame title={title} bg="#fff4d6">
    <path d="M52 112c8-28 40-40 70-28 18 8 40 6 62 18 16 10 22 28 10 40-18 18-120 28-150 8-14-10-8-28 8-38z" fill={skin} {...stroke(6)} />
    <path d="M70 108c10-16 22-16 28-4" fill="none" stroke={ink} strokeWidth="4" />
  </Frame>
);

const finger: Art = ({ title }) => (
  <Frame title={title} bg="#fff0d8">
    <path d="M108 168c-8-30-6-70 8-108 6-16 22-16 28 0 10 36 12 78 4 108z" fill="#ffd000" {...stroke(6)} />
    <path d="M70 150c6-20 16-28 28-16M168 154c-4-22-16-30-28-14" fill="none" stroke={skin} strokeWidth="16" strokeLinecap="round" />
    <path d="M70 150c6-20 16-28 28-16M168 154c-4-22-16-30-28-14" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
  </Frame>
);

const toe: Art = ({ title }) => (
  <Frame title={title} bg="#ffe8f3">
    <ellipse cx="124" cy="132" rx="70" ry="32" fill={skin} {...stroke(6)} />
    <circle cx="78" cy="92" r="16" fill="#ffd000" {...stroke()} />
    <circle cx="110" cy="78" r="14" fill={skin} {...stroke()} />
    <circle cx="140" cy="76" r="13" fill={skin} {...stroke()} />
    <circle cx="168" cy="84" r="12" fill={skin} {...stroke()} />
  </Frame>
);

const knee: Art = ({ title }) => (
  <Frame title={title} bg="#e9fff6">
    <path d="M70 40h36v52l48 62H96L70 92Z" fill="#74c0fc" {...stroke(6)} />
    <circle cx="118" cy="96" r="22" fill="#ffd000" {...stroke(5)} />
    <rect x="146" y="150" width="46" height="18" rx="8" fill="#ff922b" {...stroke()} />
  </Frame>
);

const shoulder: Art = ({ title }) => (
  <Frame title={title} bg="#efe7ff">
    <circle cx="120" cy="58" r="24" fill={skin} {...stroke()} />
    <path d="M78 168 V112 Q120 78 186 100" fill="#9775fa" {...stroke(6)} />
    <circle cx="168" cy="92" r="22" fill="#ffd000" {...stroke(5)} />
    <path d="M46 150c18-8 28-28 24-40" fill="none" stroke={skin} strokeWidth="18" strokeLinecap="round" />
    <path d="M46 150c18-8 28-28 24-40" fill="none" stroke={ink} strokeWidth="5" strokeLinecap="round" />
  </Frame>
);

const hair: Art = ({ title }) => (
  <Frame title={title} bg="#fff6cc">
    <path d="M48 110c0-60 32-84 72-84s72 24 72 84c-16-28-40-36-72-36s-56 8-72 36z" fill="#3b2414" {...stroke(6)} />
    <circle cx="120" cy="124" r="40" fill={skin} {...stroke()} />
    <path d="M86 108c10 16 58 16 68 0" fill="#3b2414" />
  </Frame>
);

function colorArt(fill: string, sky: string): Art {
  return ({ title }) => (
    <Frame title={title} bg={sky}>
      <circle cx="120" cy="78" r="48" fill={fill} stroke={ink} strokeWidth="6" />
      <ellipse cx="102" cy="62" rx="14" ry="8" fill="rgba(255,255,255,.7)" />
      <g transform="translate(50,128)">
        <rect x="28" y="0" width="64" height="22" rx="8" fill={fill} stroke={ink} strokeWidth="5" />
        <rect x="8" y="16" width="124" height="26" rx="10" fill={fill} stroke={ink} strokeWidth="5" />
        <circle cx="36" cy="46" r="12" fill="#222" stroke={ink} strokeWidth="4" />
        <circle cx="108" cy="46" r="12" fill="#222" stroke={ink} strokeWidth="4" />
        <circle cx="36" cy="46" r="4" fill="#ffd000" />
        <circle cx="108" cy="46" r="4" fill="#ffd000" />
      </g>
    </Frame>
  );
}

function animalFace(input: {
  bg: string;
  fur: string;
  ears: ReactNode;
  extra?: ReactNode;
  snout?: string;
}): Art {
  return ({ title }) => (
    <Frame title={title} bg={input.bg}>
      {input.ears}
      <circle cx="120" cy="112" r="58" fill={input.fur} {...stroke(6)} />
      <circle cx="98" cy="104" r="7" fill={ink} />
      <circle cx="142" cy="104" r="7" fill={ink} />
      <ellipse cx="120" cy="126" rx="16" ry="12" fill={input.snout ?? '#ffd0b5'} {...stroke(4)} />
      <circle cx="120" cy="124" r="4" fill="#e8590c" />
      {input.extra}
    </Frame>
  );
}

const cat = animalFace({
  bg: '#fff4e0',
  fur: '#ffa94d',
  ears: (
    <g fill="#ffa94d" {...stroke(5)}>
      <path d="M70 96 L86 40 L112 86 Z" />
      <path d="M170 96 L154 40 L128 86 Z" />
    </g>
  ),
  extra: (
    <g fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round">
      <path d="M40 126h28M40 138h24M172 126h28M176 138h24" />
    </g>
  ),
});

const dog = animalFace({
  bg: '#e7f5ff',
  fur: '#f4a261',
  snout: '#ffe8cc',
  ears: (
    <g fill="#d4845a" {...stroke(5)}>
      <ellipse cx="62" cy="110" rx="22" ry="36" />
      <ellipse cx="178" cy="110" rx="22" ry="36" />
    </g>
  ),
});

const bird: Art = ({ title }) => (
  <Frame title={title} bg="#e7f5ff">
    <ellipse cx="128" cy="118" rx="62" ry="40" fill="#4dabf7" {...stroke(6)} />
    <circle cx="168" cy="78" r="28" fill="#4dabf7" {...stroke(5)} />
    <circle cx="176" cy="74" r="5" fill={ink} />
    <path d="M190 80 l28 8-28 10z" fill="#ffd43b" {...stroke(4)} />
    <path d="M90 112c-30 8-40 28-20 32 16-12 28-16 40-10z" fill="#ffe066" {...stroke(4)} />
    <path d="M110 156 l-8 22 M140 158 l8 20" stroke={ink} strokeWidth="5" strokeLinecap="round" />
  </Frame>
);

const fish: Art = ({ title }) => (
  <Frame title={title} bg="#d0f4ff">
    <ellipse cx="118" cy="104" rx="62" ry="36" fill="#22b8cf" {...stroke(6)} />
    <path d="M170 104 l42-28 v56z" fill="#15aabf" {...stroke(5)} />
    <circle cx="86" cy="96" r="6" fill={ink} />
    <path d="M104 78c10 12 28 12 40 0" fill="#99e9f2" />
  </Frame>
);

const rabbit: Art = ({ title }) => (
  <Frame title={title} bg="#fff0f6">
    <ellipse cx="92" cy="78" rx="16" ry="40" fill="#fff" {...stroke(5)} />
    <ellipse cx="148" cy="78" rx="16" ry="40" fill="#fff" {...stroke(5)} />
    <ellipse cx="92" cy="84" rx="7" ry="22" fill="#ffc9c9" />
    <ellipse cx="148" cy="84" rx="7" ry="22" fill="#ffc9c9" />
    <circle cx="120" cy="126" r="46" fill="#fff" {...stroke(6)} />
    <circle cx="104" cy="120" r="5" fill={ink} />
    <circle cx="136" cy="120" r="5" fill={ink} />
    <path d="M114 134h12l-6 8z" fill="#ff6b6b" />
  </Frame>
);

const duck: Art = ({ title }) => (
  <Frame title={title} bg="#fff9db">
    <ellipse cx="116" cy="124" rx="58" ry="36" fill="#ffd43b" {...stroke(6)} />
    <circle cx="164" cy="84" r="28" fill="#ffd43b" {...stroke(5)} />
    <path d="M186 86 h34 c0 16-14 20-34 12z" fill="#ff922b" {...stroke(4)} />
    <circle cx="172" cy="78" r="4" fill={ink} />
  </Frame>
);

const pig: Art = ({ title }) => (
  <Frame title={title} bg="#ffe3e3">
    <ellipse cx="78" cy="70" rx="16" ry="20" fill="#ffb3c1" {...stroke(4)} />
    <ellipse cx="162" cy="70" rx="16" ry="20" fill="#ffb3c1" {...stroke(4)} />
    <circle cx="120" cy="112" r="56" fill="#ff8fa3" {...stroke(6)} />
    <ellipse cx="120" cy="124" rx="22" ry="16" fill="#ffc9d4" {...stroke(4)} />
    <circle cx="112" cy="124" r="3" fill={ink} />
    <circle cx="128" cy="124" r="3" fill={ink} />
    <circle cx="100" cy="100" r="5" fill={ink} />
    <circle cx="140" cy="100" r="5" fill={ink} />
  </Frame>
);

const cow: Art = ({ title }) => (
  <Frame title={title} bg="#f1f3f5">
    <path d="M62 70c-10-24 10-36 24-20M178 70c10-24-10-36-24-20" fill="none" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    <ellipse cx="120" cy="116" rx="70" ry="50" fill="#fff" {...stroke(6)} />
    <circle cx="86" cy="100" r="14" fill="#343a40" />
    <circle cx="150" cy="128" r="16" fill="#343a40" />
    <ellipse cx="120" cy="132" rx="18" ry="12" fill="#ffc9c9" {...stroke(4)} />
    <circle cx="100" cy="108" r="5" fill={ink} />
    <circle cx="140" cy="108" r="5" fill={ink} />
  </Frame>
);

const horse: Art = ({ title }) => (
  <Frame title={title} bg="#fff4e6">
    <path d="M150 36c30 8 40 40 24 58-6-20-24-24-36-12" fill="#8d5524" {...stroke(5)} />
    <ellipse cx="112" cy="100" rx="48" ry="36" fill="#c9854a" {...stroke(6)} />
    <rect x="150" y="84" width="46" height="28" rx="12" fill="#c9854a" {...stroke(5)} />
    <circle cx="96" cy="92" r="5" fill={ink} />
    <circle cx="186" cy="98" r="5" fill="#e8590c" />
    <path d="M78 132c16 20 70 18 96 0" fill="none" stroke={ink} strokeWidth="5" />
  </Frame>
);

const lion: Art = ({ title }) => (
  <Frame title={title} bg="#fff3bf">
    <circle cx="120" cy="108" r="70" fill="#f08c00" {...stroke(6)} />
    <circle cx="120" cy="112" r="42" fill="#ffd43b" {...stroke(5)} />
    <circle cx="106" cy="106" r="5" fill={ink} />
    <circle cx="134" cy="106" r="5" fill={ink} />
    <path d="M114 124h12l-6 8z" fill="#e8590c" />
  </Frame>
);

function person(input: { bg: string; shirt: string; hair: ReactNode; extra?: ReactNode }): Art {
  return ({ title }) => (
    <Frame title={title} bg={input.bg}>
      <path d="M72 188 V132 Q120 96 168 132 V188 Z" fill={input.shirt} {...stroke(6)} />
      <circle cx="120" cy="86" r="36" fill={skin} {...stroke(5)} />
      {input.hair}
      <circle cx="108" cy="86" r="4" fill={ink} />
      <circle cx="132" cy="86" r="4" fill={ink} />
      <path d="M110 100q10 10 20 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
      {input.extra}
    </Frame>
  );
}

const mum = person({
  bg: '#ffe3f1',
  shirt: '#ff6b9d',
  hair: <path d="M78 90c-4-48 16-62 42-62s48 16 46 62c-8-20-24-28-44-28s-36 8-44 28z" fill="#3b2414" />,
  extra: <circle cx="156" cy="70" r="10" fill="#ff4d6d" {...stroke(3)} />,
});

const dad = person({
  bg: '#e7f5ff',
  shirt: '#1c7ed6',
  hair: <path d="M86 70c4-28 64-32 74-4-8-16-22-20-38-18-18 2-30 10-36 22z" fill="#3b2414" />,
});

const brother = person({
  bg: '#e6fcf5',
  shirt: '#12b886',
  hair: <path d="M86 62h68v16c-10 10-58 10-68 0z" fill="#f76707" {...stroke(4)} />,
});

const sister = person({
  bg: '#fff0f6',
  shirt: '#fcc419',
  hair: (
    <g fill="#3b2414">
      <path d="M84 88c-2-40 16-58 36-58s40 18 38 58c-10-22-22-28-38-28s-28 6-36 28z" />
      <circle cx="78" cy="108" r="12" />
      <circle cx="162" cy="108" r="12" />
    </g>
  ),
  extra: <path d="M150 58 l8-16 8 16-8 4z" fill="#ff6b6b" {...stroke(3)} />,
});

const baby: Art = ({ title }) => (
  <Frame title={title} bg="#e7f5ff">
    <rect x="48" y="78" width="144" height="86" rx="28" fill="#a5d8ff" {...stroke(6)} />
    <circle cx="120" cy="92" r="32" fill={skin} {...stroke(5)} />
    <circle cx="110" cy="90" r="4" fill={ink} />
    <circle cx="130" cy="90" r="4" fill={ink} />
    <path d="M112 104q8 8 16 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
    <path d="M86 64c6-16 62-16 68 0" fill="#3b2414" />
  </Frame>
);

const grandma = person({
  bg: '#fff0f6',
  shirt: '#e599f7',
  hair: (
    <g>
      <circle cx="120" cy="58" r="18" fill="#ced4da" {...stroke(4)} />
      <path d="M84 92c0-36 72-40 76 2-12-20-24-24-40-22-18 0-30 8-36 20z" fill="#ced4da" />
    </g>
  ),
  extra: (
    <g fill="none" stroke={ink} strokeWidth="3">
      <circle cx="108" cy="86" r="10" />
      <circle cx="132" cy="86" r="10" />
      <path d="M118 86h4" />
    </g>
  ),
});

const grandpa = person({
  bg: '#f8f9fa',
  shirt: '#495057',
  hair: <path d="M88 78c2-24 62-28 68-2-14-8-54-8-68 2z" fill="#adb5bd" />,
  extra: <path d="M104 98c6 10 26 10 32 0" fill="none" stroke="#868e96" strokeWidth="4" />,
});

const book: Art = ({ title }) => (
  <Frame title={title} bg="#fff4e6">
    <path d="M46 48h70c8 18 8 86 0 108H46z" fill="#ff6b6b" {...stroke(5)} />
    <path d="M194 48h-70c-8 18-8 86 0 108h70z" fill="#4dabf7" {...stroke(5)} />
    <path d="M116 48v108" stroke={ink} strokeWidth="5" />
  </Frame>
);

const pen: Art = ({ title }) => (
  <Frame title={title} bg="#e7f5ff">
    <rect x="108" y="28" width="24" height="120" rx="8" fill="#1c7ed6" transform="rotate(18 120 100)" {...stroke(5)} />
    <path d="M92 150 l18 22 10-16z" fill="#ffd43b" {...stroke(4)} />
  </Frame>
);

const pencil: Art = ({ title }) => (
  <Frame title={title} bg="#fff9db">
    <rect x="104" y="24" width="28" height="112" rx="4" fill="#ffd43b" transform="rotate(16 118 100)" {...stroke(5)} />
    <path d="M96 146 l16 28 14-20z" fill="#ffc9a8" {...stroke(4)} />
    <path d="M108 146 l8 14 6-10z" fill="#343a40" />
  </Frame>
);

const desk: Art = ({ title }) => (
  <Frame title={title} bg="#fff4e6">
    <rect x="36" y="78" width="168" height="22" rx="6" fill="#e67700" {...stroke(5)} />
    <path d="M52 100 v58 M188 100 v58 M70 158 h100" stroke={ink} strokeWidth="8" strokeLinecap="round" />
    <rect x="92" y="48" width="46" height="30" rx="4" fill="#ffd43b" {...stroke(4)} />
  </Frame>
);

const chair: Art = ({ title }) => (
  <Frame title={title} bg="#e6fcf5">
    <path d="M78 40 v70 M162 40 v70" stroke={ink} strokeWidth="10" strokeLinecap="round" />
    <path d="M70 48 h100" stroke="#12b886" strokeWidth="12" strokeLinecap="round" />
    <rect x="62" y="100" width="116" height="20" rx="6" fill="#ff922b" {...stroke(5)} />
    <path d="M74 120 v40 M166 120 v40" stroke={ink} strokeWidth="8" strokeLinecap="round" />
  </Frame>
);

const bag: Art = ({ title }) => (
  <Frame title={title} bg="#ffe8cc">
    <path d="M78 78 h84 v80 a16 16 0 0 1-16 16 H94 a16 16 0 0 1-16-16z" fill="#f76707" {...stroke(6)} />
    <path d="M96 78c0-28 48-28 48 0" fill="none" stroke={ink} strokeWidth="8" />
    <rect x="104" y="104" width="32" height="22" rx="4" fill="#ffd43b" {...stroke(4)} />
  </Frame>
);

const ruler: Art = ({ title }) => (
  <Frame title={title} bg="#e7f5ff">
    <rect x="36" y="78" width="168" height="42" rx="8" fill="#ffd43b" transform="rotate(-8 120 100)" {...stroke(6)} />
    <path d="M58 86 v16 M86 80 v22 M114 86 v16 M142 80 v22 M170 88 v14" stroke={ink} strokeWidth="4" strokeLinecap="round" />
  </Frame>
);

const eraser: Art = ({ title }) => (
  <Frame title={title} bg="#fff0f6">
    <rect x="48" y="78" width="144" height="52" rx="16" fill="#ff8fa3" {...stroke(6)} />
    <rect x="48" y="78" width="42" height="52" rx="16" fill="#74c0fc" {...stroke(6)} />
    <path d="M78 78 v52" stroke={ink} strokeWidth="4" />
  </Frame>
);

const fallback: Art = ({ title }) => (
  <Frame title={title} bg="#fff4d6">
    <circle cx="120" cy="104" r="62" fill="#ffd000" {...stroke(6)} />
    <path d="M78 104a42 42 0 0 1 84 0" fill="none" stroke="#e10600" strokeWidth="8" strokeLinecap="round" />
    <path d="M120 104 L150 82" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    <text
      x="120"
      y="168"
      textAnchor="middle"
      fontSize={title.length > 4 ? 22 : 28}
      fontWeight="700"
      fill={ink}
      fontFamily="Noto Sans TC, sans-serif"
    >
      {title.slice(0, 8)}
    </text>
  </Frame>
);

const library: Record<string, Art> = {
  hand,
  head,
  eye,
  ear,
  nose,
  mouth,
  arm,
  leg,
  foot,
  finger,
  toe,
  knee,
  shoulder,
  hair,
  red: colorArt('#e10600', '#ffe3e3'),
  blue: colorArt('#1572d6', '#d0ebff'),
  yellow: colorArt('#ffd000', '#fff3bf'),
  green: colorArt('#12a150', '#d3f9d8'),
  orange: colorArt('#ff6a00', '#ffe8cc'),
  purple: colorArt('#9b5de5', '#f3d9ff'),
  pink: colorArt('#ff4d8d', '#ffdeeb'),
  black: colorArt('#1a1208', '#fff3bf'),
  white: colorArt('#fffdf8', '#dbe4ff'),
  brown: colorArt('#8d5524', '#fff4e6'),
  cat,
  dog,
  bird,
  fish,
  rabbit,
  duck,
  pig,
  cow,
  horse,
  lion,
  mum,
  dad,
  brother,
  sister,
  baby,
  grandma,
  grandpa,
  book,
  pen,
  pencil,
  desk,
  chair,
  bag,
  ruler,
  eraser,
  default: fallback,
};

export const ILLUSTRATION_KEYS = Object.keys(library);

export function WordArt({ illustration, title }: { illustration: string; title: string }) {
  const Art = library[illustration] ?? library.default;
  return <Art title={title} />;
}

export function DessertArt({ icon, title }: { icon: string; title: string }) {
  return (
    <svg viewBox="0 0 140 120" role="img" aria-label={title} className="dessert-art">
      {icon === 'ice-cream' && (
        <g>
          <path d="M70 112 L48 58 h44z" fill="#f4a261" {...stroke(4)} />
          <circle cx="70" cy="48" r="26" fill="#ff8fab" {...stroke(4)} />
          <circle cx="52" cy="42" r="16" fill="#fff3bf" {...stroke(4)} />
          <circle cx="88" cy="42" r="16" fill="#c0eb75" {...stroke(4)} />
        </g>
      )}
      {icon === 'pudding' && (
        <g>
          <path d="M34 48h72v40a20 20 0 0 1-20 20H54a20 20 0 0 1-20-20z" fill="#ffd43b" {...stroke(4)} />
          <ellipse cx="70" cy="48" rx="36" ry="12" fill="#fab005" {...stroke(4)} />
          <circle cx="70" cy="30" r="10" fill="#e03131" {...stroke(3)} />
        </g>
      )}
      {icon === 'cookie' && (
        <g>
          <circle cx="70" cy="62" r="40" fill="#e0903a" {...stroke(4)} />
          <circle cx="54" cy="52" r="5" fill="#5c3310" />
          <circle cx="78" cy="48" r="5" fill="#5c3310" />
          <circle cx="66" cy="70" r="5" fill="#5c3310" />
          <circle cx="88" cy="72" r="4" fill="#5c3310" />
        </g>
      )}
      {icon === 'jelly' && (
        <g>
          <path d="M36 40 h68 v36 a28 28 0 0 1-68 0z" fill="#66d9e8" {...stroke(4)} />
          <path d="M36 40 h68 v10 H36z" fill="#ffd43b" {...stroke(4)} />
          <circle cx="58" cy="78" r="6" fill="#ff6b6b" />
          <circle cx="80" cy="86" r="5" fill="#69db7c" />
          <circle cx="74" cy="68" r="4" fill="#ff922b" />
        </g>
      )}
      {icon !== 'ice-cream' && icon !== 'pudding' && icon !== 'cookie' && icon !== 'jelly' && (
        <g>
          <circle cx="70" cy="60" r="40" fill="#ffd000" {...stroke(4)} />
          <path d="M50 64h40M70 44v40" stroke={ink} strokeWidth="6" strokeLinecap="round" />
        </g>
      )}
    </svg>
  );
}
