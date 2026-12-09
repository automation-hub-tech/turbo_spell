import { Link } from 'react-router-dom';
import type { Word } from '../types';
import { CHILDREN, type ChildId } from '../types';
import { useSpell } from '../context/SpellContext';
import { CoinIcon, TurboMark } from './Graphics';

export function AppHeader({ who }: { who?: ChildId | 'admin' }) {
  const { data } = useSpell();
  const child = who === 'darren' || who === 'jasper' ? CHILDREN[who] : null;
  const coins = child ? data.children[child.id].coins : null;

  return (
    <div className="sticky-head">
      <div className="checker-bar" aria-hidden="true" />
      <header className="topbar">
        <Link to="/" className="brand">
          <TurboMark />
          <span className="brand-text">
            <span className="brand-en">Turbo Spell</span>
            <span className="brand-zh">極速拼字王 (Testing)</span>
          </span>
        </Link>
        <div className="top-actions">
          {coins !== null && (
            <div className="coin-pill" data-testid="coin-balance">
              <CoinIcon size={36} />
              <span>{coins}</span>
            </div>
          )}
          {child && (
            <span className="who-pill" style={{ background: child.color }}>
              {child.name}
            </span>
          )}
          {who === 'admin' && <span className="who-pill admin-pill">維修站</span>}
          {who && (
            <Link to="/" className="btn btn-ghost">
              換車手
            </Link>
          )}
        </div>
      </header>
    </div>
  );
}

export function PhonicsBar({
  word,
  highlight,
  onChunk,
  onBlend,
}: {
  word: Word;
  highlight: number | 'blend' | null;
  onChunk?: (index: number) => void;
  onBlend?: () => void;
}) {
  return (
    <div className="phonics" aria-label="自然發音">
      {word.phonics.map((chunk, index) => (
        <span className="phonics-piece" key={`${chunk.grapheme}-${index}`}>
          {index > 0 && <span className="phonics-dash">-</span>}
          <button
            type="button"
            className={highlight === index ? 'phonics-chunk on' : 'phonics-chunk'}
            onClick={() => onChunk?.(index)}
            aria-label={chunk.silent ? `${chunk.grapheme}，呢個字母唔出聲` : `讀 ${chunk.grapheme}`}
          >
            {chunk.silent ? <s>{chunk.grapheme}</s> : chunk.grapheme}
          </button>
        </span>
      ))}
      <span className="phonics-arrow" aria-hidden="true">
        →
      </span>
      <button
        type="button"
        className={highlight === 'blend' ? 'phonics-chunk blend on' : 'phonics-chunk blend'}
        onClick={() => onBlend?.()}
        aria-label={`讀 ${word.english}`}
      >
        {word.english}
      </button>
    </div>
  );
}

export function Celebration({
  title,
  message,
  actionLabel,
  onClose,
}: {
  title: string;
  message: string;
  actionLabel: string;
  onClose: () => void;
}) {
  return (
    <div className="celebration" role="dialog" aria-modal="true" aria-label={title}>
      <div className="confetti" aria-hidden="true">
        {Array.from({ length: 16 }, (_, index) => (
          <span
            key={index}
            className={`bit bit-${index % 6}`}
            style={{ left: `${(index * 19) % 100}%`, animationDelay: `${(index % 7) * 0.07}s` }}
          />
        ))}
      </div>
      <div className="celebration-card">
        <p className="kicker">終點衝線</p>
        <h2>{title}</h2>
        <p className="celebration-message" data-testid="celebration-message">
          {message}
        </p>
        <button className="btn btn-green btn-xl" type="button" onClick={onClose}>
          {actionLabel}
        </button>
      </div>
    </div>
  );
}
