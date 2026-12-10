export type ChildId = 'darren' | 'jasper';

export type PhonicsChunk = {
  grapheme: string;
  /** What speechSynthesis should say. Ignored when silent is true. */
  speak: string;
  silent?: boolean;
};

export type Word = {
  id: string;
  /** Lowercase spelling target. Plural pairs use the singular, e.g. hand. */
  english: string;
  /** Kid-facing label, e.g. "Hand" or "Foot / Feet". */
  display: string;
  chinese: string;
  category: string;
  categoryEn: string;
  phonics: PhonicsChunk[];
  /** Key into the inline SVG library. */
  illustration: string;
  plural?: string;
  tip?: string;
};

export type Dessert = {
  id: string;
  nameZh: string;
  nameEn: string;
  price: number;
  icon: string;
};

export type Redemption = {
  id: string;
  dessertId: string;
  nameZh: string;
  nameEn: string;
  price: number;
  /** ISO timestamp. Display in Asia/Hong_Kong. */
  at: string;
};

export type WordStatus = 'remembered' | 'needs-practice';

export type WordProgress = {
  status: WordStatus;
  updatedAt: string;
};

export type DailyCompletion = {
  wordId: string;
  rewarded: boolean;
  coinsAwarded: number;
  clean: boolean;
  completedAt: string;
};

/** One increase or decrease. `coins` on a child is the sum of these rows. */
export type CoinKind = 'word' | 'garage' | 'adjust' | 'opening' | 'reset';

export type CoinEntry = {
  id: string;
  /** Positive adds coins. Negative spends them. Never zero. */
  amount: number;
  /** ISO timestamp. Display in Asia/Hong_Kong. */
  happenedAt: string;
  kind: CoinKind;
  wordId?: string;
  wordDisplay?: string;
  note?: string;
  /** Hong Kong calendar date YYYY-MM-DD. */
  day?: string;
};

export type ChildState = {
  /** Sum of `ledger`. Not an independent balance. */
  coins: number;
  ledger: CoinEntry[];
  dailyCompletions: Record<string, DailyCompletion>;
  wordProgress: Record<string, WordProgress>;
  redemptions: Redemption[];
};

export type AppSettings = {
  coinsPerCorrect: number;
  words: Word[];
  desserts: Dessert[];
  /** Calendar date YYYY-MM-DD (Hong Kong) → word id. */
  dateOverrides: Record<string, string>;
};

/** Domain snapshot. A future Supabase repository should load and save this shape. */
export type AppData = {
  version: 1;
  settings: AppSettings;
  children: Record<ChildId, ChildState>;
};

export const CHILD_IDS: ChildId[] = ['darren', 'jasper'];

export const CHILDREN: Record<
  ChildId,
  { id: ChildId; name: string; color: string; number: string }
> = {
  darren: { id: 'darren', name: 'Darren', color: '#1572d6', number: '1' },
  jasper: { id: 'jasper', name: 'Jasper', color: '#ff6a00', number: '2' },
};
