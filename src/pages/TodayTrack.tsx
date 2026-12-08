import { useEffect, useState } from 'react';
import { WordArt } from '../components/Illustrations';
import { phonicsColumns } from '../data/phonicsAlign';
import { CATEGORY_COLORS } from '../data/words';
import { cantonese, letterName, mixedSpeech, speakSequence, spokenWord, stopSpeech, type SpeechPart } from '../speech/speak';
import type { Word } from '../types';

export function TodayTrack({
  word,
  dateLabel,
  completed,
  onStartSpell,
}: {
  word: Word | null;
  dateLabel: string;
  completed: boolean;
  onStartSpell: () => void;
}) {
  const [highlight, setHighlight] = useState<number | 'blend' | null>(null);
  const [letterOn, setLetterOn] = useState<number | 'word' | null>(null);
  const [busy, setBusy] = useState<'word' | 'phonics' | 'letters' | null>(null);

  useEffect(() => {
    setHighlight(null);
    setLetterOn(null);
    setBusy(null);
    return () => stopSpeech();
  }, [word?.id]);

  if (!word) {
    return (
      <section className="panel">
        <h2>今日單字賽道</h2>
        <p className="empty">單字庫是空的。請家長到維修站加單字。</p>
      </section>
    );
  }

  const finishSpeech = () => {
    setBusy(null);
    setHighlight(null);
    setLetterOn(null);
  };

  const speakEnglish = (andTip: boolean) => {
    setBusy('word');
    setHighlight('blend');
    const parts: SpeechPart[] = [
      { text: word.english, lang: 'en-US', rate: 0.84, onStart: () => setHighlight('blend') },
    ];
    if (andTip && word.tip) parts.push(...mixedSpeech(word.tip));
    speakSequence(parts, finishSpeech);
  };

  const speakChunk = (index: number) => {
    const chunk = word.phonics[index];
    if (!chunk) return;
    setBusy('phonics');
    setHighlight(index);
    if (chunk.silent || !chunk.speak.trim()) {
      speakSequence([cantonese('呢個字母唔出聲。', () => setHighlight(index))], finishSpeech);
      return;
    }
    speakSequence(
      [{ text: chunk.speak, lang: 'en-US', rate: 0.72, pitch: 1.08, onStart: () => setHighlight(index) }],
      finishSpeech,
    );
  };

  const speakTip = () => {
    if (!word.tip) return;
    setBusy('word');
    speakSequence(mixedSpeech(word.tip), finishSpeech);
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
    speakSequence(parts, finishSpeech);
  };

  const speakOneLetter = (index: number) => {
    const letter = word.english[index];
    if (!letter) return;
    setBusy('letters');
    setHighlight(null);
    setLetterOn(index);
    speakSequence(
      [
        {
          text: letterName(letter),
          lang: 'en-US',
          rate: 0.86,
          onStart: () => {
            setHighlight(null);
            setLetterOn(index);
          },
        },
      ],
      finishSpeech,
    );
  };

  const speakLetters = () => {
    const letters = word.english.split('');
    const parts: SpeechPart[] = letters.map((letter, index) => ({
      text: letterName(letter),
      lang: 'en-US',
      rate: 0.86,
      onStart: () => {
        setHighlight(null);
        setLetterOn(index);
      },
    }));
    parts.push({
      text: spokenWord(word.display, word.english),
      lang: 'en-US',
      rate: 0.84,
      onStart: () => {
        setHighlight('blend');
        setLetterOn('word');
      },
    });
    setBusy('letters');
    speakSequence(parts, finishSpeech);
  };

  return (
    <section className="panel track-panel">
      <p className="kicker">第一關</p>
      <h2>今日單字賽道</h2>
      <p className="today-summary" data-testid="today-summary">
        {dateLabel} · {word.display} · {word.chinese}
      </p>
      {completed && <p className="tip">這一天已經完成，再拼不會再加金幣。</p>}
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
      <h3 className={letterOn === 'word' ? 'word-display on' : 'word-display'} data-testid="today-word">
        {word.display}
      </h3>
      <div
        className="spell-align"
        data-testid="letter-row"
        aria-label={word.english}
        style={{ gridTemplateColumns: `repeat(${word.english.length}, minmax(0, 1fr))` }}
      >
        {word.english.split('').map((letter, index) => (
          <button
            key={`${letter}-${index}`}
            type="button"
            className={letterOn === index || letterOn === 'word' ? 'letter-tile on' : 'letter-tile'}
            style={{ gridColumn: index + 1, gridRow: 1 }}
            data-testid={`letter-${index}`}
            onClick={() => speakOneLetter(index)}
            aria-label={`讀 ${letterName(letter)}`}
          >
            {letter}
          </button>
        ))}
        {phonicsColumns(word.english, word.phonics).map((span) => {
          const chunk = word.phonics[span.index];
          return (
            <button
              key={`chunk-${span.index}`}
              type="button"
              className={highlight === span.index ? 'phonics-chunk on' : 'phonics-chunk'}
              style={{ gridColumn: `${span.start + 1} / span ${span.span}`, gridRow: 2 }}
              data-testid={`chunk-${span.index}`}
              data-span={span.span}
              onClick={() => speakChunk(span.index)}
              aria-label={chunk.silent ? `${chunk.grapheme}，呢個字母唔出聲` : `讀 ${chunk.grapheme}`}
            >
              {chunk.silent ? <s>{chunk.grapheme}</s> : chunk.grapheme}
            </button>
          );
        })}
      </div>
      <button
        type="button"
        className={highlight === 'blend' ? 'phonics-chunk blend on' : 'phonics-chunk blend'}
        onClick={() => speakEnglish(false)}
        aria-label={`讀 ${word.english}`}
      >
        {word.english}
      </button>
      <p className="chinese-display">{word.chinese}</p>
      {word.plural && (
        <p className="spell-target">
          拼字目標（單數）：<strong>{word.english}</strong>
          <span>複數 {word.plural}</span>
        </p>
      )}
      {word.tip && (
        <button className="tip tip-button" type="button" onClick={speakTip}>
          小提示：{word.tip}
          <span>點一下聽廣東話</span>
        </button>
      )}
      <div className="actions">
        <button className="btn btn-yellow btn-xl" type="button" onClick={() => speakEnglish(true)} disabled={busy === 'word'}>
          {busy === 'word' ? '朗讀中…' : '朗讀單字'}
        </button>
        <button className="btn btn-blue btn-xl" type="button" onClick={speakPhonics} disabled={busy === 'phonics'}>
          {busy === 'phonics' ? '拼讀中…' : '自然發音拼讀'}
        </button>
        <button className="btn btn-green btn-xl" type="button" onClick={speakLetters} disabled={busy === 'letters'} data-testid="spell-letters">
          {busy === 'letters' ? '讀緊…' : '逐個字母讀'}
        </button>
        <button className="btn btn-red btn-xl" type="button" onClick={onStartSpell}>
          開始拼字大挑戰
        </button>
      </div>
    </section>
  );
}
