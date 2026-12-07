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
    <path
      fill={skin}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      d="M88 168c-24-4-34-28-26-48 6-14 18-18 26-12l2-20c2-16 20-18 24-2l2 18 4-42c2-16 22-18 26-2l-2 42 4-36c2-14 20-14 22 2l-2 34 8-24c4-14 22-10 22 6l-12 32c16 8 24 26 16 44-8 20-30 32-54 32z"
    />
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
    <rect x="22" y="78" width="46" height="44" rx="14" fill="#4dabf7" {...stroke(6)} />
    <rect x="58" y="86" width="72" height="28" rx="14" fill={skin} {...stroke(6)} />
    <path
      fill={skin}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      d="M124 82h28c16 0 28 12 28 26v6c0 14-12 24-26 24h-24c-8 0-14-8-12-16l4-10c-10 2-16-8-12-16 4-8 8-14 14-14z"
    />
  </Frame>
);

const leg: Art = ({ title }) => (
  <Frame title={title} bg="#e7f8ff">
    <path
      fill={skin}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      d="M98 28h44v92c0 8 10 14 22 16 12 8 14 26 2 34H76c-12-8-10-26 4-34 12-4 18-10 18-18V28z"
    />
    <path d="M98 28h44v26H98z" fill="#4dabf7" {...stroke(6)} />
  </Frame>
);

const foot: Art = ({ title }) => (
  <Frame title={title} bg="#fff4d6">
    <path
      fill={skin}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      d="M48 124c0-18 22-28 42-22 8-16 22-22 34-14 8-14 24-16 34-4 10-10 26-6 32 6 8 16 2 32-16 38-10 4-70 10-112 4-22-4-34-8-34-8z"
    />
    <circle cx="86" cy="92" r="12" fill={skin} stroke={ink} strokeWidth="5" />
    <circle cx="108" cy="80" r="11" fill={skin} stroke={ink} strokeWidth="5" />
    <circle cx="130" cy="76" r="11" fill={skin} stroke={ink} strokeWidth="5" />
    <circle cx="152" cy="82" r="10" fill={skin} stroke={ink} strokeWidth="5" />
    <circle cx="170" cy="94" r="9" fill={skin} stroke={ink} strokeWidth="5" />
  </Frame>
);

const finger: Art = ({ title }) => (
  <Frame title={title} bg="#fff0d8">
    <rect x="98" y="36" width="44" height="132" rx="22" fill={skin} {...stroke(6)} />
    <ellipse cx="120" cy="58" rx="12" ry="7" fill="#f6c7b4" stroke="#e09a86" strokeWidth="3" />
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
    <path
      fill={skin}
      stroke={ink}
      strokeWidth="6"
      strokeLinejoin="round"
      strokeLinecap="round"
      d="M86 22h36v70c0 10 8 16 18 18l52 8v32l-58-8c-28-6-48-28-48-56V22z"
    />
    <circle cx="128" cy="112" r="18" fill={skin} stroke={ink} strokeWidth="6" />
    <path d="M116 112c6 8 18 8 24 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
  </Frame>
);

const shoulder: Art = ({ title }) => (
  <Frame title={title} bg="#efe7ff">
    <path d="M62 188V120c0-22 22-36 50-36h8c28 0 50 14 50 36v68H62z" fill="#9775fa" {...stroke(6)} />
    <circle cx="112" cy="64" r="28" fill={skin} {...stroke(5)} />
    <path d="M90 52c8-18 40-22 50 2-12-10-18-14-25-14s-15 4-25 12z" fill="#3b2414" />
    <circle cx="104" cy="70" r="3" fill={ink} />
    <circle cx="122" cy="70" r="3" fill={ink} />
    <path d="M108 82q8 8 16 0" fill="none" stroke={ink} strokeWidth="3" strokeLinecap="round" />
    <path d="M150 112c22 8 28 36 12 48-10-14-12-26-16-32-6 16-4 32-14 40-8 6-16-4-12-14 4-12 8-20 6-28-8-4-10-14 24-14z" fill={skin} {...stroke(6)} />
  </Frame>
);

const hair: Art = ({ title }) => (
  <Frame title={title} bg="#fff6cc">
    <path d="M68 150c-6-20 4-70 20-96 18-28 46-36 64-20 20 18 28 70 18 108-8-36-22-52-50-52s-44 18-52 60z" fill="#3b2414" {...stroke(6)} />
    <circle cx="120" cy="118" r="40" fill={skin} {...stroke(5)} />
    <path d="M82 104c8-28 22-40 38-40s30 12 38 40c-12-16-24-22-38-22s-26 6-38 22z" fill="#3b2414" />
    <circle cx="106" cy="116" r="4" fill={ink} />
    <circle cx="134" cy="116" r="4" fill={ink} />
    <path d="M108 134q12 10 24 0" fill="none" stroke={ink} strokeWidth="4" strokeLinecap="round" />
  </Frame>
);

function colorArt(fill: string, sky: string): Art {
  return ({ title }) => (
    <Frame title={title} bg={sky}>
      <circle cx="120" cy="100" r="64" fill={fill} stroke={ink} strokeWidth="6" />
      <ellipse cx="98" cy="76" rx="18" ry="10" fill="rgba(255,255,255,.5)" />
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
    <path d="M62 136v42M90 140v38M130 140v38M158 134v44" stroke="#c9854a" strokeWidth="14" strokeLinecap="round" />
    <path d="M52 178h20M80 178h20M120 178h20M148 178h20" stroke={ink} strokeWidth="6" strokeLinecap="round" />
    <ellipse cx="108" cy="124" rx="56" ry="28" fill="#c9854a" {...stroke(6)} />
    <path d="M142 112c8-16 16-36 8-52l-22 18c-6 8-8 20-4 30z" fill="#c9854a" {...stroke(5)} />
    <ellipse cx="156" cy="70" rx="28" ry="16" fill="#c9854a" {...stroke(5)} />
    <path d="M140 78c6-20 18-28 28-22" fill="#8d5524" />
    <circle cx="166" cy="66" r="3.5" fill={ink} />
    <path d="M180 72h16" stroke={ink} strokeWidth="4" strokeLinecap="round" />
    <path d="M48 116c-16 6-18 20-6 24 8-8 14-12 22-8" fill="#8d5524" {...stroke(4)} />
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
