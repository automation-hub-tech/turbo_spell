import type { AppData, ChildId, ChildState, Dessert, PhonicsChunk, Word } from '../types';
import { CHILD_IDS } from '../types';
import { ledgerSum, sanitizeLedger } from './coinLedger';
import { phonicsVoice } from '../speech/speak';
import { SEED_DESSERTS } from './desserts';
import { SEED_WORDS } from './words';

/**
 * Persistence port.
 *
 * localStorage is always written, and it is the copy used when Supabase is
 * not configured or the family table is missing. When the Pages build has
 * the anon key, `familyCloud` also loads and saves this same snapshot as
 * one `spell_family` row: each child's progress, redemptions, and the admin
 * word list. Coin totals are the sum of `spell_coin_ledger` rows. The number
 * stored on a child is that sum, kept so a browser without the table still works.
 */
export interface SpellRepository {
  load(): AppData;
  save(data: AppData): void;
}

export const STORAGE_KEY = 'turbo-spell.v1';

export function emptyChild(): ChildState {
  return {
    coins: 0,
    ledger: [],
    dailyCompletions: {},
    wordProgress: {},
    redemptions: [],
  };
}

export function createSeedData(): AppData {
  return {
    version: 1,
    settings: {
      coinsPerCorrect: 3,
      words: SEED_WORDS.map((word) => structuredClone(word)),
      desserts: SEED_DESSERTS.map((dessert) => ({ ...dessert })),
      dateOverrides: {},
    },
    children: {
      darren: emptyChild(),
      jasper: emptyChild(),
    },
  };
}

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function clampInt(value: unknown, fallback: number, min: number, max: number): number {
  const number = typeof value === 'number' ? value : Number(value);
  if (!Number.isFinite(number)) return fallback;
  return Math.min(max, Math.max(min, Math.round(number)));
}

function sanitizeWord(value: unknown): Word | null {
  if (!isRecord(value)) return null;
  const id = typeof value.id === 'string' ? value.id.trim() : '';
  const english = typeof value.english === 'string' ? value.english.trim().toLowerCase() : '';
  const display = typeof value.display === 'string' ? value.display.trim() : '';
  const chinese = typeof value.chinese === 'string' ? value.chinese.trim() : '';
  const category = typeof value.category === 'string' ? value.category.trim() : '';
  if (!id || !/^[a-z]+$/.test(english) || !display || !chinese || !category) return null;
  const phonicsRaw = Array.isArray(value.phonics) ? value.phonics : [];
  const phonics: PhonicsChunk[] = [];
  for (const chunk of phonicsRaw) {
    if (!isRecord(chunk)) continue;
    const grapheme = typeof chunk.grapheme === 'string' ? chunk.grapheme.trim() : '';
    const speak = typeof chunk.speak === 'string' ? chunk.speak.trim() : '';
    if (!grapheme) continue;
    phonics.push({ grapheme, speak, silent: chunk.silent === true });
  }
  if (phonics.length === 0) return null;
  const categoryEn = typeof value.categoryEn === 'string' ? value.categoryEn.trim() : '';
  const illustration =
    typeof value.illustration === 'string' && value.illustration.trim()
      ? value.illustration.trim()
      : english;
  const plural = typeof value.plural === 'string' ? value.plural.trim() : '';
  const tip = typeof value.tip === 'string' ? value.tip.trim() : '';
  return alignSeedCopy({
    id,
    english,
    display,
    chinese,
    category,
    categoryEn,
    phonics,
    illustration,
    plural: plural || undefined,
    tip: tip || undefined,
  });
}

/** Keep saved browsers on the current first-day word and spoken tips. */
function alignSeedCopy(word: Word): Word {
  let next = word;
  if (next.id === 'hand') {
    const display = next.display === 'Hand / Hands' ? 'Hand' : next.display;
    const dropPlural =
      next.plural === 'hands' && (next.display === 'Hand / Hands' || display === 'Hand');
    if (display !== next.display || dropPlural) {
      next = { ...next, display, plural: dropPlural ? undefined : next.plural };
    }
  }
  if (
    next.tip === 'eye 是常見字，整顆字一起讀。' ||
    next.tip === 'eye 係常見字，成個字一齊讀。' ||
    next.tip === 'eye 係個好熟嘅字，成個字一齊讀。'
  ) {
    next = { ...next, tip: 'eye 係個好熟嘅字。成個字一齊讀就得。' };
  }
  if (
    next.tip === '開頭的 k 不發音。' ||
    next.tip === '開頭個 k 唔發音。' ||
    next.tip === '開頭個 k 唔出聲。'
  ) {
    next = { ...next, tip: '開頭嗰個 k 唔出聲。' };
  }
  const shortAWord = next.id === 'black' || next.id === 'cat' || next.id === 'rabbit' || next.id === 'dad' || next.id === 'bag';
  const phonics = next.phonics.map((chunk) => {
    const letterA = chunk.grapheme.trim().toLowerCase() === 'a';
    const speak = letterA && next.id === 'baby' ? 'ay' : letterA && shortAWord ? 'ah' : phonicsVoice(chunk.grapheme, chunk.speak);
    return speak === chunk.speak ? chunk : { ...chunk, speak };
  });
  if (phonics.some((chunk, index) => chunk !== next.phonics[index])) {
    next = { ...next, phonics };
  }
  return next;
}

function sanitizeDessert(value: unknown): Dessert | null {
  if (!isRecord(value)) return null;
  const id = typeof value.id === 'string' ? value.id.trim() : '';
  const nameZh = typeof value.nameZh === 'string' ? value.nameZh.trim() : '';
  const nameEn = typeof value.nameEn === 'string' ? value.nameEn.trim() : '';
  if (!id || !nameZh || !nameEn) return null;
  const icon = typeof value.icon === 'string' && value.icon.trim() ? value.icon.trim() : 'treat';
  return {
    id,
    nameZh,
    nameEn,
    price: clampInt(value.price, 1, 1, 999),
    icon,
  };
}

function sanitizeChild(value: unknown, childId: ChildId): ChildState {
  const blank = emptyChild();
  if (!isRecord(value)) return blank;
  const legacyCoins = clampInt(value.coins, 0, 0, 99999);
  const dailyCompletions: ChildState['dailyCompletions'] = {};
  if (isRecord(value.dailyCompletions)) {
    for (const [date, entry] of Object.entries(value.dailyCompletions)) {
      if (!isRecord(entry) || typeof entry.wordId !== 'string') continue;
      dailyCompletions[date] = {
        wordId: entry.wordId,
        rewarded: entry.rewarded === true,
        coinsAwarded: clampInt(entry.coinsAwarded, 0, 0, 999),
        clean: entry.clean === true,
        completedAt: typeof entry.completedAt === 'string' ? entry.completedAt : new Date(0).toISOString(),
      };
    }
  }
  const wordProgress: ChildState['wordProgress'] = {};
  if (isRecord(value.wordProgress)) {
    for (const [wordId, entry] of Object.entries(value.wordProgress)) {
      if (!isRecord(entry)) continue;
      const status = entry.status === 'remembered' ? 'remembered' : 'needs-practice';
      if (entry.status !== 'remembered' && entry.status !== 'needs-practice') continue;
      wordProgress[wordId] = {
        status,
        updatedAt: typeof entry.updatedAt === 'string' ? entry.updatedAt : new Date(0).toISOString(),
      };
    }
  }
  const redemptions: ChildState['redemptions'] = [];
  if (Array.isArray(value.redemptions)) {
    for (const entry of value.redemptions) {
      if (!isRecord(entry)) continue;
      if (typeof entry.id !== 'string' || typeof entry.nameZh !== 'string') continue;
      redemptions.push({
        id: entry.id,
        dessertId: typeof entry.dessertId === 'string' ? entry.dessertId : '',
        nameZh: entry.nameZh,
        nameEn: typeof entry.nameEn === 'string' ? entry.nameEn : '',
        price: clampInt(entry.price, 0, 0, 9999),
        at: typeof entry.at === 'string' ? entry.at : new Date(0).toISOString(),
      });
    }
  }
  const ledger = sanitizeLedger(value.ledger, childId, legacyCoins);
  return { coins: ledgerSum(ledger), ledger, dailyCompletions, wordProgress, redemptions };
}

export function normalizeAppData(value: unknown): AppData {
  const seed = createSeedData();
  if (!isRecord(value)) return seed;
  const settings = isRecord(value.settings) ? value.settings : {};
  const words = Array.isArray(settings.words)
    ? settings.words.map(sanitizeWord).filter((word): word is Word => word !== null)
    : seed.settings.words;
  const desserts = Array.isArray(settings.desserts)
    ? settings.desserts.map(sanitizeDessert).filter((dessert): dessert is Dessert => dessert !== null)
    : seed.settings.desserts;
  const dateOverrides: Record<string, string> = {};
  if (isRecord(settings.dateOverrides)) {
    for (const [date, wordId] of Object.entries(settings.dateOverrides)) {
      if (typeof wordId === 'string' && /^\d{4}-\d{2}-\d{2}$/.test(date)) {
        dateOverrides[date] = wordId;
      }
    }
  }
  const childrenRaw = isRecord(value.children) ? value.children : {};
  const children = {} as AppData['children'];
  for (const id of CHILD_IDS) {
    children[id] = sanitizeChild(childrenRaw[id], id);
  }
  return {
    version: 1,
    settings: {
      coinsPerCorrect: clampInt(settings.coinsPerCorrect, 3, 0, 99),
      words: words.length > 0 ? words : seed.settings.words,
      desserts,
      dateOverrides,
    },
    children,
  };
}

export function createLocalStorageRepository(storage: Storage | null = safeStorage()): SpellRepository {
  return {
    load() {
      if (!storage) return createSeedData();
      const raw = storage.getItem(STORAGE_KEY);
      if (!raw) return createSeedData();
      try {
        return normalizeAppData(JSON.parse(raw) as unknown);
      } catch {
        return createSeedData();
      }
    },
    save(data: AppData) {
      storage?.setItem(STORAGE_KEY, JSON.stringify(data));
    },
  };
}

function safeStorage(): Storage | null {
  try {
    if (typeof localStorage === 'undefined') return null;
    return localStorage;
  } catch {
    return null;
  }
}

export const spellRepository = createLocalStorageRepository();

export function newId(prefix: string): string {
  return `${prefix}-${Math.random().toString(36).slice(2, 8)}${Date.now().toString(36).slice(-3)}`;
}

export function wordsForStatus(
  data: AppData,
  childId: ChildId,
  status: 'remembered' | 'needs-practice',
): Word[] {
  const progress = data.children[childId].wordProgress;
  return data.settings.words.filter((word) => progress[word.id]?.status === status);
}
