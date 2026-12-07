import { useEffect, useState } from 'react';
import { AppHeader } from '../components/Chrome';
import { useSpell } from '../context/SpellContext';
import type { ChildId } from '../types';
import { Garage } from './Garage';
import { SpellingChallenge } from './SpellingChallenge';
import { TodayTrack } from './TodayTrack';

type Tab = 'today' | 'spell' | 'garage';
type Round =
  | { kind: 'daily' }
  | { kind: 'practice'; title: string; wordIds: string[]; nonce: number };

export function ChildPage({ childId }: { childId: ChildId }) {
  const { today, todayWord } = useSpell();
  const [tab, setTab] = useState<Tab>('today');
  const [round, setRound] = useState<Round>({ kind: 'daily' });

  useEffect(() => {
    setTab('today');
    setRound({ kind: 'daily' });
  }, [childId]);

  const startPractice = (title: string, wordIds: string[]) => {
    if (wordIds.length === 0) return;
    setRound({ kind: 'practice', title, wordIds, nonce: Date.now() });
    setTab('spell');
  };

  const dailyIds = todayWord ? [todayWord.id] : [];

  return (
    <>
      <AppHeader who={childId} />
      <main className="page">
        <nav className="section-nav" aria-label="車手選單">
          <button type="button" className={tab === 'today' ? 'on' : ''} onClick={() => setTab('today')}>
            今日單字
          </button>
          <button
            type="button"
            className={tab === 'spell' ? 'on' : ''}
            onClick={() => {
              setRound({ kind: 'daily' });
              setTab('spell');
            }}
          >
            拼字挑戰
          </button>
          <button type="button" className={tab === 'garage' ? 'on' : ''} onClick={() => setTab('garage')}>
            我的車庫
          </button>
        </nav>
        {tab === 'today' && (
          <TodayTrack
            word={todayWord}
            today={today}
            onStartSpell={() => {
              setRound({ kind: 'daily' });
              setTab('spell');
            }}
          />
        )}
        {tab === 'spell' && round.kind === 'daily' && (
          <SpellingChallenge
            key={`daily-${childId}-${today}-${todayWord?.id ?? 'none'}`}
            childId={childId}
            wordIds={dailyIds}
            practice={false}
            onPracticeWord={(wordId) => startPractice('再練一次', [wordId])}
            onGoGarage={() => setTab('garage')}
          />
        )}
        {tab === 'spell' && round.kind === 'practice' && (
          <SpellingChallenge
            key={`practice-${round.nonce}`}
            childId={childId}
            wordIds={round.wordIds}
            practice
            title={round.title}
            onExitPractice={() => setRound({ kind: 'daily' })}
            onGoGarage={() => setTab('garage')}
          />
        )}
        {tab === 'garage' && <Garage childId={childId} onPractice={startPractice} />}
      </main>
    </>
  );
}
