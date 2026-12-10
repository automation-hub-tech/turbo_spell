import {
  createContext,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { insertCoinLedger, pullCoinLedger } from '../data/coinLedgerCloud';
import { appendEntry, ledgerSum, reconcileLedger, type TaggedEntry } from '../data/coinLedger';
import { pullFamily, pushFamily, readCloudConfig } from '../data/familyCloud';
import { normalizeAppData, STORAGE_KEY, emptyChild, newId, spellRepository } from '../data/repository';
import { SCHEDULE_START, hkToday, isIsoDate, wordForDate } from '../data/schedule';
import { CHILD_IDS, type AppData, type ChildId, type ChildState, type Dessert, type Word, type WordStatus } from '../types';

export type AwardResult =
  | { type: 'awarded'; coinsWon: number; total: number }
  | { type: 'already'; coinsWon: number; total: number };

export type RedeemResult =
  | { ok: true; nameZh: string; nameEn: string; price: number; total: number }
  | { ok: false; reason: string };

type SpellContextValue = {
  data: AppData;
  today: string;
  todayWord: Word | null;
  awardDailyClean: (childId: ChildId, wordId: string, date: string) => AwardResult;
  markRemembered: (childId: ChildId, wordId: string) => void;
  markNeedsPractice: (childId: ChildId, wordId: string) => void;
  redeem: (childId: ChildId, dessertId: string) => RedeemResult;
  logRedemption: (childId: ChildId, name: string, cost: number, atIso: string) => string | null;
  setCoinsPerCorrect: (value: number) => void;
  saveWord: (word: Word, isNew: boolean) => string | null;
  deleteWord: (id: string) => string | null;
  moveWord: (id: string, direction: -1 | 1) => void;
  setDateOverride: (date: string, wordId: string | null) => void;
  saveDessert: (dessert: Dessert, isNew: boolean) => void;
  deleteDessert: (id: string) => void;
  adjustCoins: (childId: ChildId, delta: number) => number;
  resetChild: (childId: ChildId) => void;
};

const SpellContext = createContext<SpellContextValue | null>(null);

function withStatus(data: AppData, childId: ChildId, wordId: string, status: WordStatus): AppData {
  const child = data.children[childId];
  return {
    ...data,
    children: {
      ...data.children,
      [childId]: {
        ...child,
        wordProgress: {
          ...child.wordProgress,
          [wordId]: { status, updatedAt: new Date().toISOString() },
        },
      },
    },
  };
}

function snapshotKey(data: AppData): string {
  return JSON.stringify(data);
}

export function SpellProvider({ children }: { children: ReactNode }) {
  const [data, setData] = useState<AppData>(() => spellRepository.load());
  const dataRef = useRef(data);
  dataRef.current = data;
  const cloudReady = useRef(false);
  const lastCloudKey = useRef('');
  const ledgerReady = useRef(false);
  const sentLedger = useRef(new Set<string>());
  const [today, setToday] = useState(() => hkToday());

  const commit = (next: AppData) => {
    dataRef.current = next;
    setData(next);
  };

  useEffect(() => {
    spellRepository.save(data);
    const config = readCloudConfig();
    if (!config) return;
    const timers: number[] = [];
    if (cloudReady.current) {
      const key = snapshotKey(data);
      if (key !== lastCloudKey.current) {
        timers.push(
          window.setTimeout(() => {
            void pushFamily(config, data).then((ok) => {
              if (ok) lastCloudKey.current = key;
            });
          }, 400),
        );
      }
    }
    if (ledgerReady.current) {
      const pending: TaggedEntry[] = [];
      for (const childId of CHILD_IDS) {
        for (const entry of data.children[childId].ledger) {
          if (!sentLedger.current.has(entry.id)) pending.push({ childId, entry });
        }
      }
      if (pending.length > 0) {
        timers.push(
          window.setTimeout(() => {
            void insertCoinLedger(config, pending).then((ok) => {
              if (!ok) return;
              for (const item of pending) sentLedger.current.add(item.entry.id);
            });
          }, 300),
        );
      }
    }
    return () => {
      for (const timer of timers) window.clearTimeout(timer);
    };
  }, [data]);

  useEffect(() => {
    const config = readCloudConfig();
    if (!config) return;
    let cancelled = false;
    const sync = async () => {
      const result = await pullFamily(config);
      if (cancelled) return;
      if (result.kind === 'unavailable') return;
      if (result.kind === 'empty') {
        cloudReady.current = true;
        const current = dataRef.current;
        const ok = await pushFamily(config, current);
        if (ok) lastCloudKey.current = snapshotKey(current);
        return;
      }
      if (result.kind !== 'data') return;
      const remoteKey = snapshotKey(result.data);
      const localKey = snapshotKey(dataRef.current);
      const localIsDirty = cloudReady.current && localKey !== lastCloudKey.current;
      if (localIsDirty) {
        const ok = await pushFamily(config, dataRef.current);
        if (ok) lastCloudKey.current = localKey;
        return;
      }
      lastCloudKey.current = remoteKey;
      cloudReady.current = true;
      if (remoteKey !== localKey) {
        dataRef.current = result.data;
        setData(result.data);
      }
    };
    void sync();
    const timer = window.setInterval(() => void sync(), 15_000);
    const onFocus = () => void sync();
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  useEffect(() => {
    const config = readCloudConfig();
    if (!config) return;
    let cancelled = false;
    const sync = async () => {
      const result = await pullCoinLedger(config);
      if (cancelled) return;
      if (result.kind === 'unavailable') {
        ledgerReady.current = false;
        return;
      }
      ledgerReady.current = true;
      const remote = result.kind === 'rows' ? result.rows : [];
      for (const row of remote) sentLedger.current.add(row.entry.id);
      const prev = dataRef.current;
      const children = { ...prev.children };
      let changed = false;
      const pending: TaggedEntry[] = [];
      for (const childId of CHILD_IDS) {
        const remoteEntries = remote.filter((row) => row.childId === childId).map((row) => row.entry);
        const ledger = reconcileLedger(children[childId].ledger, remoteEntries);
        const coins = ledgerSum(ledger);
        if (JSON.stringify(ledger) !== JSON.stringify(children[childId].ledger) || coins !== children[childId].coins) {
          children[childId] = { ...children[childId], ledger, coins };
          changed = true;
        }
        for (const entry of ledger) {
          if (!sentLedger.current.has(entry.id)) pending.push({ childId, entry });
        }
      }
      if (changed) commit({ ...prev, children });
      if (pending.length === 0) return;
      const ok = await insertCoinLedger(config, pending);
      if (!ok || cancelled) return;
      for (const item of pending) sentLedger.current.add(item.entry.id);
    };
    void sync();
    const timer = window.setInterval(() => void sync(), 15_000);
    const onFocus = () => void sync();
    window.addEventListener('focus', onFocus);
    return () => {
      cancelled = true;
      window.clearInterval(timer);
      window.removeEventListener('focus', onFocus);
    };
  }, []);

  useEffect(() => {
    const timer = window.setInterval(() => {
      setToday((current) => {
        const next = hkToday();
        return next === current ? current : next;
      });
    }, 30_000);
    const onStorage = (event: StorageEvent) => {
      if (event.key !== STORAGE_KEY || !event.newValue) return;
      try {
        const next = normalizeAppData(JSON.parse(event.newValue) as unknown);
        dataRef.current = next;
        setData(next);
      } catch {
        /* Ignore unreadable snapshots from another tab. */
      }
    };
    window.addEventListener('storage', onStorage);
    return () => {
      window.clearInterval(timer);
      window.removeEventListener('storage', onStorage);
    };
  }, []);

  const todayWord = useMemo(
    () => wordForDate(today, data.settings.words, data.settings.dateOverrides),
    [today, data.settings.words, data.settings.dateOverrides],
  );

  const value = useMemo<SpellContextValue>(() => {
    return {
      data,
      today,
      todayWord,
      awardDailyClean(childId, wordId, date) {
        const prev = dataRef.current;
        const child = prev.children[childId];
        const calendarToday = hkToday();
        const target = isIsoDate(date) ? date : calendarToday;
        if (target < SCHEDULE_START || target > calendarToday) {
          return { type: 'already', coinsWon: 0, total: child.coins };
        }
        const existing = child.dailyCompletions[target];
        if (existing?.rewarded) {
          return { type: 'already', coinsWon: existing.coinsAwarded, total: child.coins };
        }
        const coinsWon = prev.settings.coinsPerCorrect;
        const completedAt = new Date().toISOString();
        const word = prev.settings.words.find((item) => item.id === wordId);
        let nextChild: ChildState = {
          ...child,
          dailyCompletions: {
            ...child.dailyCompletions,
            [target]: {
              wordId,
              rewarded: true,
              coinsAwarded: coinsWon,
              clean: true,
              completedAt,
            },
          },
          wordProgress: {
            ...child.wordProgress,
            [wordId]: { status: 'remembered', updatedAt: completedAt },
          },
        };
        if (coinsWon > 0) {
          nextChild = appendEntry(nextChild, {
            id: newId('coin'),
            amount: coinsWon,
            happenedAt: completedAt,
            kind: 'word',
            wordId,
            wordDisplay: word?.display || wordId,
            day: target,
          });
        } else {
          nextChild = { ...nextChild, coins: ledgerSum(nextChild.ledger) };
        }
        commit({
          ...prev,
          children: { ...prev.children, [childId]: nextChild },
        });
        return { type: 'awarded', coinsWon, total: nextChild.coins };
      },
      markRemembered(childId, wordId) {
        commit(withStatus(dataRef.current, childId, wordId, 'remembered'));
      },
      markNeedsPractice(childId, wordId) {
        commit(withStatus(dataRef.current, childId, wordId, 'needs-practice'));
      },
      redeem(childId, dessertId) {
        const prev = dataRef.current;
        const dessert = prev.settings.desserts.find((item) => item.id === dessertId);
        const child = prev.children[childId];
        if (!dessert) return { ok: false, reason: '找不到這款甜品。' };
        if (child.coins < dessert.price) {
          return { ok: false, reason: `還差 ${dessert.price - child.coins} 個金幣。` };
        }
        const at = new Date().toISOString();
        let nextChild: ChildState = {
          ...child,
          redemptions: [
            {
              id: newId('redeem'),
              dessertId: dessert.id,
              nameZh: dessert.nameZh,
              nameEn: dessert.nameEn,
              price: dessert.price,
              at,
            },
            ...child.redemptions,
          ],
        };
        if (dessert.price > 0) {
          nextChild = appendEntry(nextChild, {
            id: newId('coin'),
            amount: -dessert.price,
            happenedAt: at,
            kind: 'garage',
            note: dessert.nameZh,
            day: hkToday(new Date(at)),
          });
        } else {
          nextChild = { ...nextChild, coins: ledgerSum(nextChild.ledger) };
        }
        commit({
          ...prev,
          children: { ...prev.children, [childId]: nextChild },
        });
        return { ok: true, nameZh: dessert.nameZh, nameEn: dessert.nameEn, price: dessert.price, total: nextChild.coins };
      },
      logRedemption(childId, name, cost, atIso) {
        const trimmed = name.trim().slice(0, 40);
        if (!trimmed) return '請寫獎品名字。';
        if (!Number.isInteger(cost) || cost < 0 || cost > 9999) return '請寫金幣數目。';
        const at = new Date(atIso);
        if (Number.isNaN(at.getTime())) return '請揀一個日期和時間。';
        const prev = dataRef.current;
        const child = prev.children[childId];
        if (child.coins < cost) return `金幣唔夠呀，仲差 ${cost - child.coins} 個。`;
        const atIsoValue = at.toISOString();
        let nextChild: ChildState = {
          ...child,
          redemptions: [
            {
              id: newId('redeem'),
              dessertId: 'reward',
              nameZh: trimmed,
              nameEn: '',
              price: cost,
              at: atIsoValue,
            },
            ...child.redemptions,
          ],
        };
        if (cost > 0) {
          nextChild = appendEntry(nextChild, {
            id: newId('coin'),
            amount: -cost,
            happenedAt: atIsoValue,
            kind: 'garage',
            note: trimmed,
            day: hkToday(at),
          });
        } else {
          nextChild = { ...nextChild, coins: ledgerSum(nextChild.ledger) };
        }
        commit({
          ...prev,
          children: { ...prev.children, [childId]: nextChild },
        });
        return null;
      },
      setCoinsPerCorrect(amount) {
        const prev = dataRef.current;
        const coinsPerCorrect = Math.min(99, Math.max(0, Math.round(amount)));
        commit({ ...prev, settings: { ...prev.settings, coinsPerCorrect } });
      },
      saveWord(word, isNew) {
        const prev = dataRef.current;
        if (isNew && prev.settings.words.some((item) => item.id === word.id)) {
          return '這個編號已經用過，請再儲存一次。';
        }
        const words = isNew
          ? [...prev.settings.words, word]
          : prev.settings.words.map((item) => (item.id === word.id ? word : item));
        if (!isNew && !prev.settings.words.some((item) => item.id === word.id)) {
          return '找不到這個單字。';
        }
        commit({ ...prev, settings: { ...prev.settings, words } });
        return null;
      },
      deleteWord(id) {
        const prev = dataRef.current;
        if (prev.settings.words.length <= 1) return '至少要留一個單字，賽道才有得跑。';
        const words = prev.settings.words.filter((item) => item.id !== id);
        const dateOverrides = Object.fromEntries(
          Object.entries(prev.settings.dateOverrides).filter(([, wordId]) => wordId !== id),
        );
        commit({ ...prev, settings: { ...prev.settings, words, dateOverrides } });
        return null;
      },
      moveWord(id, direction) {
        const prev = dataRef.current;
        const words = [...prev.settings.words];
        const index = words.findIndex((item) => item.id === id);
        const next = index + direction;
        if (index < 0 || next < 0 || next >= words.length) return;
        const [item] = words.splice(index, 1);
        if (!item) return;
        words.splice(next, 0, item);
        commit({ ...prev, settings: { ...prev.settings, words } });
      },
      setDateOverride(date, wordId) {
        const prev = dataRef.current;
        const dateOverrides = { ...prev.settings.dateOverrides };
        if (!wordId) delete dateOverrides[date];
        else dateOverrides[date] = wordId;
        commit({ ...prev, settings: { ...prev.settings, dateOverrides } });
      },
      saveDessert(dessert, isNew) {
        const prev = dataRef.current;
        const desserts = isNew
          ? [...prev.settings.desserts, dessert]
          : prev.settings.desserts.map((item) => (item.id === dessert.id ? dessert : item));
        commit({ ...prev, settings: { ...prev.settings, desserts } });
      },
      deleteDessert(id) {
        const prev = dataRef.current;
        commit({
          ...prev,
          settings: {
            ...prev.settings,
            desserts: prev.settings.desserts.filter((item) => item.id !== id),
          },
        });
      },
      adjustCoins(childId, delta) {
        const prev = dataRef.current;
        const child = prev.children[childId];
        const applied = Math.max(0, child.coins + Math.round(delta)) - child.coins;
        if (applied === 0) return child.coins;
        const now = new Date();
        const nextChild = appendEntry(child, {
          id: newId('coin'),
          amount: applied,
          happenedAt: now.toISOString(),
          kind: 'adjust',
          note: '家長調整',
          day: hkToday(now),
        });
        commit({
          ...prev,
          children: { ...prev.children, [childId]: nextChild },
        });
        return nextChild.coins;
      },
      resetChild(childId) {
        const prev = dataRef.current;
        const child = prev.children[childId];
        const sum = ledgerSum(child.ledger);
        let nextChild = emptyChild();
        nextChild = { ...nextChild, ledger: child.ledger, coins: sum };
        if (sum !== 0) {
          const now = new Date();
          nextChild = appendEntry(nextChild, {
            id: newId('coin'),
            amount: -sum,
            happenedAt: now.toISOString(),
            kind: 'reset',
            note: '重置',
            day: hkToday(now),
          });
        }
        commit({
          ...prev,
          children: { ...prev.children, [childId]: nextChild },
        });
      },
    };
    // commit closes over stable setData and dataRef. data/today refresh the snapshot fields.
  }, [data, today, todayWord]);

  return <SpellContext.Provider value={value}>{children}</SpellContext.Provider>;
}

export function useSpell(): SpellContextValue {
  const context = useContext(SpellContext);
  if (!context) throw new Error('useSpell must be used within SpellProvider');
  return context;
}
