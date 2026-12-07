import { useEffect, useState } from 'react';
import { PhonicsBar } from '../components/Chrome';
import { WordArt } from '../components/Illustrations';
import { CATEGORY_COLORS } from '../data/words';
import { formatHKDate } from '../data/schedule';
import { speakSequence, stopSpeech } from '../speech/speak';
import type { Word } from '../types';

export function TodayTrack({
  word,
  today,
  onStartSpell,
}: {
  word: Word | null;
  today: string;
  onStartSpell: () => void;
}) {
  const [highlight, setHighlight] = useState<number | 'blend' | null>(null);
  const [busy, setBusy] = useState<'word' | 'phonics' | null>(null);

  useEffect(() => () => stopSpeech(), []);

  if (!word) {
    return (
      <section className="panel">
        <h2>今日單字賽道</h2>
        <p className="empty">單字庫是空的。請家長到維修站加單字。</p>
      </section>
    );
  }

  const speakWord = () => {
    setBusy('word');
    setHighlight('blend');
    speakSequence([{ text: word.english, lang: 'en-US', rate: 0.84, onStart: () => setHighlight('blend') }], () => {
      setBusy(null);
      setHighlight(null);
    });
  };

  const speakPhonics = () => {
    const parts: { text: string; lang: string; rate: number; onStart: () => void }[] = [];
    word.phonics.forEach((chunk, index) => {
      if (chunk.silent || !chunk.speak.trim()) return;
      parts.push({
        text: chunk.speak,
        lang: 'en-US',
        rate: 0.74,
        onStart: () => setHighlight(index),
      });
    });
    parts.push({
      text: word.english,
      lang: 'en-US',
      rate: 0.86,
      onStart: () => setHighlight('blend'),
    });
    setBusy('phonics');
    speakSequence(parts, () => {
      setBusy(null);
      setHighlight(null);
    });
  };

  return (
    <section className="panel track-panel">
      <p className="kicker">第一關</p>
      <h2>今日單字賽道</h2>
      <p className="today-summary" data-testid="today-summary">
        香港今天：{formatHKDate(today)} · {word.display} · {word.chinese}
      </p>
      <div className="art-frame">
        <WordArt illustration={word.illustration} title={`${word.chinese}的圖畫`} />
      </div>
      <p
        className="category-chip"
        style={{ background: CATEGORY_COLORS[word.category] ?? '#e7e5e4' }}
      >
        {word.category}
        {word.categoryEn ? ` · ${word.categoryEn}` : ''}
      </p>
      <h3 className="word-display" data-testid="today-word">
        {word.display}
      </h3>
      <p className="chinese-display">{word.chinese}</p>
      {word.plural && (
        <p className="spell-target">
          拼字目標（單數）：<strong>{word.english}</strong>
          <span>複數 {word.plural}</span>
        </p>
      )}
      <PhonicsBar word={word} highlight={highlight} />
      {word.tip && <p className="tip">{word.tip}</p>}
      <div className="actions">
        <button className="btn btn-yellow btn-xl" type="button" onClick={speakWord} disabled={busy === 'word'}>
          {busy === 'word' ? '朗讀中…' : '朗讀單字'}
        </button>
        <button className="btn btn-blue btn-xl" type="button" onClick={speakPhonics} disabled={busy === 'phonics'}>
          {busy === 'phonics' ? '拼讀中…' : '自然發音拼讀'}
        </button>
        <button className="btn btn-red btn-xl" type="button" onClick={onStartSpell}>
          開始拼字大挑戰
        </button>
      </div>
    </section>
  );
}
