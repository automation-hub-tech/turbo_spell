# Turbo Spell 極速拼字王

Racing-themed English spelling app for Darren and Jasper. The interface is Traditional Chinese. Target words and phonics stay in English.

## Run

```bash
npm install
npm run dev
```

Open http://127.0.0.1:5173

Routes:

- `/` home, tap a profile card to switch
- `/darren` Darren's track
- `/jasper` Jasper's track
- `/admin` parent pit stop

Direct URLs work in `npm run dev` and `npm run preview` (Vite SPA fallback). There is no password.

## Persistence

Progress is stored in this browser under `localStorage` key `turbo-spell.v1`. No Supabase project was connected, so the app does not invent credentials or wait on a backend.

`AppData` in `src/types.ts` is the snapshot a later Supabase repository can load and save. The port is `SpellRepository` in `src/data/repository.ts`.

Saved per child: coin balance, daily completion, remembered / needs-practice lists, and dessert redemptions. Admin settings (coin reward, word bank order, date overrides, desserts) live in the same snapshot.

## Daily words

Hong Kong dates (`Asia/Hong_Kong`). The bank starts on **2026-12-07** with **Hand（手）**. Later days follow the ordered bank. After the last word, the schedule wraps. Admin can override any date.

A clean spelling (no hint on that attempt) marks the word **已記住** and, for today's word, awards coins once. The default reward is 3 and can be changed in Admin. Hints or a wrong full answer keep the word on the **未記住** list. Practice mode never adds coins.

## Speech

`朗讀單字`, `自然發音拼讀`, and `聽發音拼字` call `speechSynthesis` from the button click. One zh-HK voice says the Cantonese and the English words. It prefers Sinji, then Tracy, then any other Hong Kong voice.
