/** Spoken Cantonese lines. Each wrong line says the spelling is not correct, then encourages. */

export const WRONG_REPLIES = [
  '未啱喎。再試多次啦。你得嘅！',
  '今次唔啱呀。唔緊要。再嚟過！',
  '仲未啱。慢慢嚟。你一定得！',
  '今次未拼啱。再試多次啦。我信你！',
  '拼錯咗少少。唔好怕。再試下！',
  '未中呀。再聽一次。跟住再拼！',
  '今次拼得唔啱。再試多次。你好叻㗎！',
  '差少少。個字未啱。加油再嚟！',
  '唔係呢個喎。再試多次。你得㗎！',
  '今次未啱。睇清楚啲。你做到嘅！',
] as const;

export const RIGHT_REPLIES = [
  (name: string) => `好叻呀 ${name}。你啱咗！`,
  (name: string) => `哇。${name} 拼啱咗！`,
  (name: string) => `啱晒。${name} 你好叻！`,
  (name: string) => `得咗。${name} 自己拼啱咗！`,
  (name: string) => `靚呀。${name} 呢個字你識喇！`,
  (name: string) => `正呀 ${name}。你啱咗！`,
  (name: string) => `好嘢。${name} 衝到線喇！`,
  (name: string) => `恭喜 ${name}。今次啱晒！`,
  (name: string) => `叻叻。${name} 你啱咗！`,
  (name: string) => `好叻呀 ${name}。今次啱咗！`,
] as const;

export const HINTED_REPLIES = [
  '拼啱咗。不過今次用咗提示。再試多次。今次唔用提示啦。',
  '啱咗喇。今次有提示。再試多次。自己拼啦。',
  '你好叻。不過用咗提示。再嚟一次就更叻！',
  '拼啱咗。今次睇過提示。而家再自己拼一次啦。',
  '得咗。不過有提示唔計記住。再試多次。你得嘅！',
  '啱呀。提示用完啦。下一次唔使提示都得。',
  '拼中咗。今次靠咗提示。再試多次就真係識。',
  '好接近呀。你啱咗。再嚟一次。今次唔好撳提示。',
] as const;

export function pickOne<T>(items: readonly T[], previous?: T): T {
  const pool = items.length > 1 && previous !== undefined ? items.filter((item) => item !== previous) : items;
  const choice = pool[Math.floor(Math.random() * pool.length)] ?? items[0];
  if (choice === undefined) {
    throw new Error('reply list is empty');
  }
  return choice;
}
