import { useEffect, useRef, useState } from 'react';
import { Celebration, PhonicsBar } from '../components/Chrome';
import { WordArt } from '../components/Illustrations';
import { useSpell } from '../context/SpellContext';
import { CATEGORY_COLORS } from '../data/words';
import { dayLabel } from '../data/schedule';
import { HINTED_REPLIES, RIGHT_REPLIES, WRONG_REPLIES, pickOne } from '../speech/replies';
import { cantonese, mixedSpeech, phonicsVoice, speakSequence, stopSpeech } from '../speech/speak';
import { CHILDREN, type ChildId, type Word } from '../types';

type Tile = { id: string; letter: string; distractor: boolean };
type Board = {
  pool: Tile[];
  placed: Tile[];
  input: string;
  hinted: boolean;
  hintLevel: number;
};
type Phase = 'play' | 'short' | 'wrong' | 'hinted-win' | 'win';

function shuffle<T>(items: T[]): T[] {
  const next = [...items];
  for (let index = next.length - 1; index > 0; index -= 1) {
    const swap = Math.floor(Math.random() * (index + 1));
    const current = next[index];
    next[index] = next[swap] as T;
    next[swap] = current as T;
  }
  return next;
}

function makeTiles(english: string): Tile[] {
  const letters = english.split('');
  const used = new Set(letters);
  const pool = shuffle('abcdefghijklmnopqrstuvwxyz'.split('').filter((letter) => !used.has(letter)));
  const distractors = pool.slice(0, Math.min(3, pool.length));
  return shuffle([
    ...letters.map((letter, index) => ({ id: `L${index}-${letter}`, letter, distractor: false })),
    ...distractors.map((letter, index) => ({ id: `D${index}-${letter}`, letter, distractor: true })),
  ]);
}

function freshBoard(english: string): Board {
  return { pool: makeTiles(english), placed: [], input: '', hinted: false, hintLevel: 0 };
}

export function SpellingChallenge({
  childId,
  wordIds,
  practice,
  date,
  title,
  onExitPractice,
  onPracticeWord,
  onGoGarage,
}: {
  childId: ChildId;
  wordIds: string[];
  practice: boolean;
  date?: string;
  title?: string;
  onExitPractice?: () => void;
  onPracticeWord?: (wordId: string) => void;
  onGoGarage?: () => void;
}) {
  const { data, today, awardDailyClean, markRemembered, markNeedsPractice } = useSpell();
  const child = data.children[childId];
  const name = CHILDREN[childId].name;
  const words = wordIds
    .map((id) => data.settings.words.find((item) => item.id === id))
    .filter((item): item is Word => Boolean(item));
  const [index, setIndex] = useState(0);
  const word = words[index] ?? null;
  const [mode, setMode] = useState<'tiles' | 'keyboard'>('tiles');
  const [boardFor, setBoardFor] = useState(word?.id ?? '');
  const [board, setBoard] = useState<Board>(() => freshBoard(word?.english ?? 'a'));
  const [phase, setPhase] = useState<Phase>('play');
  const [message, setMessage] = useState('');
  const [highlight, setHighlight] = useState<number | 'blend' | null>(null);
  const [celebration, setCelebration] = useState<string | null>(null);
  const checking = useRef(false);
  const lastWrong = useRef<string | undefined>(undefined);
  const lastRight = useRef<(typeof RIGHT_REPLIES)[number] | undefined>(undefined);
  const lastHinted = useRef<string | undefined>(undefined);
  const [spoken, setSpoken] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);

  useEffect(() => () => stopSpeech(), []);
  useEffect(() => {
    if (mode === 'keyboard') inputRef.current?.focus({ preventScroll: true });
  }, [mode, word?.id]);

  if (word && word.id !== boardFor) {
    setBoardFor(word.id);
    setBoard(freshBoard(word.english));
    setMode('tiles');
    setPhase('play');
    setMessage('');
    setHighlight(null);
  }

  if (!word || word.id !== boardFor) {
    return (
      <section className="panel">
        <h2>拼字大挑戰</h2>
        <p className="empty">{words.length === 0 ? '這個清單還沒有單字。' : '下一題準備中…'}</p>
      </section>
    );
  }

  const playDate = date ?? today;
  const completion = child.dailyCompletions[playDate];
  const locked = !practice && completion?.rewarded === true;
  const dayName = dayLabel(playDate, today);
  const answer = mode === 'keyboard' ? board.input : board.placed.map((tile) => tile.letter).join('');
  const showPhonics = board.hintLevel >= 2;

  const update = (next: Board) => {
    setBoard(next);
    if (phase === 'wrong' || phase === 'short' || phase === 'hinted-win') setPhase('play');
  };

  const placeTile = (tile: Tile) => {
    if (board.placed.length >= word.english.length) return;
    update({
      ...board,
      placed: [...board.placed, tile],
      pool: board.pool.filter((item) => item.id !== tile.id),
    });
  };

  const removeAt = (slot: number) => {
    const tile = board.placed[slot];
    if (!tile) return;
    update({
      ...board,
      placed: board.placed.filter((_, item) => item !== slot),
      pool: [...board.pool, tile],
    });
  };

  const clearLetters = () => {
    update({ ...board, placed: [], pool: [...board.pool, ...board.placed], input: '' });
  };

  const restart = () => {
    setBoard(freshBoard(word.english));
    setPhase('play');
    setMessage('重新開始了。這一次還沒有用提示。');
    setHighlight(null);
  };

  const giveHint = () => {
    const nextLevel = Math.min(3, board.hintLevel + 1);
    if (nextLevel === 1) {
      const letter = word.english[0] ?? '';
      const all = [...board.pool, ...board.placed];
      const match =
        all.find((tile) => tile.letter === letter && !tile.distractor) ??
        all.find((tile) => tile.letter === letter);
      const keep = board.placed[0]?.letter === letter;
      setBoard({
        ...board,
        hinted: true,
        hintLevel: 1,
        placed: keep ? board.placed : match ? [match] : [],
        pool: keep ? board.pool : all.filter((tile) => tile.id !== match?.id),
        input: board.input.toLowerCase().startsWith(letter) ? board.input.toUpperCase() : letter.toUpperCase(),
      });
      setMessage('第一個字母放好了。用了提示，這一次拼對也不會算已記住。');
      speakSequence(mixedSpeech('睇吓頭一個字母呀。慢慢嚟。'));
    } else if (nextLevel === 2) {
      const chunkIndex = word.phonics.findIndex((chunk) => !chunk.silent && chunk.speak.trim());
      setBoard({ ...board, hinted: true, hintLevel: 2 });
      setHighlight(chunkIndex >= 0 ? chunkIndex : 0);
      setMessage('看看發音的第一段。用了提示，要再試一次不用提示才算記住。');
      const chunk = word.phonics[chunkIndex];
      speakSequence([
        cantonese('聽吓呢段先。'),
        {
          text: chunk ? phonicsVoice(chunk.grapheme, chunk.speak) : word.english,
          lang: 'en-US',
          rate: 0.75,
          onStart: () => setHighlight(chunkIndex),
        },
      ]);
    } else {
      setBoard({ ...board, hinted: true, hintLevel: 3 });
      setMessage('淡淡的字母是答案影子。這一次仍然不算記住，也不會有金幣。');
      speakSequence(mixedSpeech('答案個影子出咗嚟喇。你自己再擺多次試下。'));
    }
    setPhase('play');
  };

  const listen = () => {
    speakSequence([{ text: word.english, lang: 'en-US', rate: 0.84 }]);
  };

  const speakChunk = (index: number) => {
    const chunk = word.phonics[index];
    if (!chunk) return;
    setHighlight(index);
    if (chunk.silent || !chunk.speak.trim()) {
      speakSequence([cantonese('呢個字母唔出聲。')]);
      return;
    }
    speakSequence([
      { text: phonicsVoice(chunk.grapheme, chunk.speak), lang: 'en-US', rate: 0.72, onStart: () => setHighlight(index) },
    ]);
  };

  const switchMode = (next: 'tiles' | 'keyboard') => {
    setMode(next);
    setBoard({
      ...freshBoard(word.english),
      hinted: board.hinted,
      hintLevel: board.hintLevel,
    });
    setMessage(next === 'keyboard' ? '換成鍵盤了。字母已清空。' : '換成字母輪了。字母已清空。');
  };

  const check = () => {
    if (checking.current) return;
    checking.current = true;
    window.setTimeout(() => {
      checking.current = false;
    }, 250);

    if (answer.length < word.english.length) {
      setPhase('short');
      setMessage('還沒拼完喔，每個格子都放上字母再衝線。');
      speakSequence(mixedSpeech('仲未拼完喎。每個格都放咗字母先衝線啦！'));
      return;
    }

    if (answer.toLowerCase() !== word.english.toLowerCase()) {
      markNeedsPractice(childId, word.id);
      const line = pickOne(WRONG_REPLIES, lastWrong.current);
      lastWrong.current = line;
      const first = (word.english[0] ?? '').toUpperCase();
      setSpoken(line);
      setPhase('wrong');
      setMessage(`${line} 小提示：開頭字母是 ${first}。這個字先放進特訓清單。`);
      speakSequence(mixedSpeech(line));
      return;
    }

    if (board.hinted) {
      markNeedsPractice(childId, word.id);
      const line = pickOne(HINTED_REPLIES, lastHinted.current);
      lastHinted.current = line;
      setSpoken(line);
      setPhase('hinted-win');
      setMessage(`${name} 拼對了！這次用了提示，所以先放進特訓清單。按「重新開始」，不用提示再拼對，才算記住。`);
      speakSequence(mixedSpeech(line));
      return;
    }

    const cheer = pickOne(RIGHT_REPLIES, lastRight.current);
    lastRight.current = cheer;
    const cheerLine = cheer(name);

    if (practice) {
      markRemembered(childId, word.id);
      setSpoken(cheerLine);
      setPhase('win');
      setMessage(`${cheerLine} 練習不會加金幣。`);
      speakSequence(mixedSpeech(cheerLine));
      return;
    }

    const result = awardDailyClean(childId, word.id, playDate);
    if (result.type === 'awarded') {
      const praise = `${cheerLine} 你贏到 ${result.coinsWon} 個金幣呀。而家有 ${result.total} 個。`;
      setSpoken(praise);
      setCelebration(praise);
      setPhase('win');
      setMessage(praise);
      speakSequence(mixedSpeech(praise));
      return;
    }
    setMessage(dayName === '今天' ? '今日金幣已經拿過了，再練習不會再加金幣。' : '這一天的金幣已經拿過了，再練習不會再加金幣。');
    setPhase('win');
  };

  const slots = Math.max(word.english.length, answer.length);
  const shake = phase === 'wrong' || phase === 'short';

  if (locked) {
    return (
      <section className="panel">
        {celebration && (
          <Celebration
            title="衝過終點！"
            message={celebration}
            actionLabel="看我的成績"
            onClose={() => setCelebration(null)}
          />
        )}
        <p className="kicker">{dayName}完成</p>
        <h2>{dayName === '今天' ? '今日賽道已衝線！' : `${dayName}的賽道已衝線！`}</h2>
        <div className="lock-banner" data-testid="locked-daily">
          <WordArt illustration={word.illustration} title={`${word.chinese}的圖畫`} />
          <h3 className="word-display">{word.display}</h3>
          <p className="chinese-display">{word.chinese}</p>
          <p>
            {name} 已記住這個字
            {completion?.coinsAwarded ? `，獲得了 ${completion.coinsAwarded} 個金幣` : ''}。再練不會再加金幣。
          </p>
        </div>
        <div className="actions">
          {onPracticeWord && (
            <button className="btn btn-blue btn-xl" type="button" onClick={() => onPracticeWord(word.id)}>
              再練一次（不加金幣）
            </button>
          )}
          {onGoGarage && (
            <button className="btn btn-yellow btn-xl" type="button" onClick={onGoGarage}>
              去我的車庫
            </button>
          )}
        </div>
      </section>
    );
  }

  return (
    <section className="panel">
      <p className="kicker">{practice ? '練習模式 · 不加金幣' : '第二關'}</p>
      <h2>{practice ? title ?? '拼字練習' : '拼字大挑戰'}</h2>
      {practice && (
        <p className="practice-banner" data-testid="practice-banner">
          第 {index + 1} 題，共 {words.length} 題
          {onExitPractice && (
            <button className="btn btn-ghost" type="button" onClick={onExitPractice}>
              回到今日單字
            </button>
          )}
        </p>
      )}
      <div className="challenge-head">
        <div className="art-frame art-small">
          <WordArt illustration={word.illustration} title={`${word.chinese}的圖畫`} />
        </div>
        <div>
          <p className="category-chip" style={{ background: CATEGORY_COLORS[word.category] ?? '#e7e5e4' }}>
            {word.category}
          </p>
          <p className="chinese-display">{word.chinese}</p>
          <p className="spell-target">聽聲音，拼出英文。圖畫和中文可以看。</p>
        </div>
      </div>
      <button className="btn btn-red btn-xl btn-block" type="button" onClick={listen}>
        聽發音拼字
      </button>
      <div className="spell-stack">
      <div className="mode-switch" role="group" aria-label="拼字方式">
        <button
          className={mode === 'tiles' ? 'btn btn-yellow on' : 'btn btn-ghost'}
          type="button"
          aria-pressed={mode === 'tiles'}
          onClick={() => switchMode('tiles')}
        >
          字母輪
        </button>
        <button
          className={mode === 'keyboard' ? 'btn btn-yellow on' : 'btn btn-ghost'}
          type="button"
          aria-pressed={mode === 'keyboard'}
          onClick={() => switchMode('keyboard')}
        >
          鍵盤輸入
        </button>
      </div>
      <div className={shake ? 'slots shake' : 'slots'} data-testid="letter-slots">
        {Array.from({ length: slots }, (_, slot) => {
          const typed = answer[slot] ?? '';
          const ghost = !typed && board.hintLevel >= 3 ? (word.english[slot] ?? '') : '';
          const extra = slot >= word.english.length;
          return (
            <button
              key={slot}
              type="button"
              className={extra ? 'slot bad' : ghost ? 'slot ghost' : 'slot'}
              onClick={() => mode === 'tiles' && removeAt(slot)}
              disabled={mode !== 'tiles' || !board.placed[slot]}
              aria-label={`第 ${slot + 1} 格 ${(typed || ghost).toUpperCase() || '空'}`}
            >
              {(typed || ghost).toUpperCase()}
            </button>
          );
        })}
      </div>
      {mode === 'tiles' ? (
        <div className="wheel" data-testid="letter-wheel">
          {board.pool.map((tile) => (
            <button
              key={tile.id}
              type="button"
              className="tile"
              onClick={() => placeTile(tile)}
              aria-label={`字母 ${tile.letter.toUpperCase()}`}
            >
              {tile.letter.toUpperCase()}
            </button>
          ))}
        </div>
      ) : (
        <div className="keyboard-box">
          <p className="keyboard-caption">用鍵盤打出這個字</p>
          <input
            ref={inputRef}
            className="spell-input"
            value={board.input}
            autoCapitalize="characters"
            autoCorrect="off"
            autoComplete="off"
            spellCheck={false}
            inputMode="text"
            aria-label="鍵盤拼字"
            onChange={(event) =>
              update({
                ...board,
                input: event.target.value.toUpperCase().replace(/[^A-Z]/g, '').slice(0, 20),
              })
            }
            onKeyDown={(event) => {
              if (event.key === 'Enter') {
                event.preventDefault();
                check();
              }
            }}
          />
        </div>
      )}
      {showPhonics && (
        <PhonicsBar word={word} highlight={highlight} onChunk={speakChunk} onBlend={listen} />
      )}
      <p className={`feedback feedback-${phase}`} aria-live="polite" data-testid="spell-feedback" data-spoken={spoken}>
        {message || '點字母放進格子，或者用鍵盤打字，然後按衝線。'}
      </p>
      <div className="actions">
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => {
            if (mode === 'tiles') removeAt(board.placed.length - 1);
            else update({ ...board, input: board.input.slice(0, -1) });
          }}
          disabled={mode === 'tiles' ? board.placed.length === 0 : board.input.length === 0}
        >
          刪除
        </button>
        <button className="btn btn-ghost" type="button" onClick={clearLetters}>
          清空
        </button>
        <button className="btn btn-green btn-xl" type="button" onClick={check} data-testid="check-answer">
          衝線
        </button>
      </div>
      <div className="actions">
        <button className="btn btn-orange" type="button" onClick={giveHint} disabled={board.hintLevel >= 3}>
          {board.hintLevel === 0 ? '提示一下' : board.hintLevel === 1 ? '再提示（看發音）' : board.hintLevel === 2 ? '再提示（字母影子）' : '提示用完了'}
        </button>
        <button className="btn btn-ghost" type="button" onClick={restart}>
          重新開始
        </button>
      </div>
      <p className="rule">
        不用提示，自己拼對，就可以拿到 {data.settings.coinsPerCorrect} 個金幣，並放進已記住。用了提示再拼對，會去特訓清單。不小心按了提示，可以按「重新開始」。格子沒填滿就衝線，只會提醒你，不會記入未記住。
      </p>
      </div>
      {phase === 'win' && practice && (
        <div className="actions">
          <button className="btn btn-yellow btn-xl" type="button" onClick={restart}>
            再練這一題
          </button>
          {index < words.length - 1 ? (
            <button className="btn btn-blue btn-xl" type="button" onClick={() => setIndex((value) => value + 1)}>
              下一題
            </button>
          ) : (
            onGoGarage && (
              <button className="btn btn-green btn-xl" type="button" onClick={onGoGarage}>
                練習完成，回車庫
              </button>
            )
          )}
        </div>
      )}
    </section>
  );
}
