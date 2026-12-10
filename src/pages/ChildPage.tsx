import { useEffect, useState } from 'react';
import { AppHeader } from '../components/Chrome';
import { useSpell } from '../context/SpellContext';
import { SCHEDULE_START, addDays, dayLabel, wordForDate } from '../data/schedule';
import type { ChildId } from '../types';
import { Garage } from './Garage';
import { SpellingChallenge } from './SpellingChallenge';
import { TodayTrack } from './TodayTrack';

type Tab = 'today' | 'spell' | 'garage';
type Round =
  | { kind: 'daily' }
  | { kind: 'practice'; title: string; wordIds: string[]; nonce: number };

function DateRail({
  date,
  today,
  completed,
  onChange,
}: {
  date: string;
  today: string;
  completed: boolean;
  onChange: (next: string) => void;
}) {
  const atStart = date <= SCHEDULE_START;
  const atToday = date >= today;
  return (
    <div className="date-rail" data-testid="date-rail">
      <button className="btn btn-ghost" type="button" onClick={() => onChange(addDays(date, -1))} disabled={atStart}>
        上一天
      </button>
      <div className="date-rail-label">
        <span data-testid="selected-date">{dayLabel(date, today)}</span>
        {completed && <small>已完成</small>}
        {!atToday && (
          <button className="btn btn-yellow" type="button" onClick={() => onChange(today)}>
            回到今天
          </button>
        )}
      </div>
      <button className="btn btn-ghost" type="button" onClick={() => onChange(addDays(date, 1))} disabled={atToday}>
        下一天
      </button>
    </div>
  );
}

export function ChildPage({ childId }: { childId: ChildId }) {
  const { data, today } = useSpell();
  const [tab, setTab] = useState<Tab>('today');
  const [round, setRound] = useState<Round>({ kind: 'daily' });
  const [selectedDate, setSelectedDate] = useState(today);

  useEffect(() => {
    setTab('today');
    setRound({ kind: 'daily' });
    setSelectedDate(today);
  }, [childId, today]);

  const selectedWord = wordForDate(selectedDate, data.settings.words, data.settings.dateOverrides);
  const dayDone = data.children[childId].dailyCompletions[selectedDate]?.rewarded === true;
  const showDates = tab === 'today' || (tab === 'spell' && round.kind === 'daily');

  const startPractice = (title: string, wordIds: string[]) => {
    if (wordIds.length === 0) return;
    setRound({ kind: 'practice', title, wordIds, nonce: Date.now() });
    setTab('spell');
  };

  const dailyIds = selectedWord ? [selectedWord.id] : [];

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
        {showDates && (
          <DateRail date={selectedDate} today={today} completed={dayDone} onChange={setSelectedDate} />
        )}
        {tab === 'today' && (
          <TodayTrack
            word={selectedWord}
            dateLabel={dayLabel(selectedDate, today)}
            completed={dayDone}
            onStartSpell={() => {
              setRound({ kind: 'daily' });
              setTab('spell');
            }}
          />
        )}
        {tab === 'spell' && round.kind === 'daily' && (
          <SpellingChallenge
            key={`daily-${childId}-${selectedDate}-${selectedWord?.id ?? 'none'}`}
            childId={childId}
            wordIds={dailyIds}
            practice={false}
            date={selectedDate}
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
