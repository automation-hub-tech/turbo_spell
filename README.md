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

There is no password. The GitHub Pages build passes repository secrets `SUPABASE_URL` and `SUPABASE_ANON_KEY` into Vite as `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY`. Only the anon key is used.

That build loads and saves one family row in `public.spell_family` (see `supabase/spell_family.sql`). The row holds each child's progress and redemptions, and the admin word list. Darren and Jasper stay separate.

Coins live in `public.spell_coin_ledger` (see `supabase/spell_coin_ledger.sql`). Every increase and decrease is its own row, with the date. Completing a word on a clean first spelling writes a row. Buying something in the garage writes a row. A child's total is the sum of that child's rows. Day 1 stays 2026-12-09. Coins are still awarded only for the first clean spelling of a day.

The same snapshot is always kept in this browser under `localStorage` key `turbo-spell.v1`, including the ledger rows. If the Supabase values are missing, or a table is not there yet, the app keeps using that local copy. `AppData` in `src/types.ts` is the snapshot. The local port is `SpellRepository` in `src/data/repository.ts`.

## Daily words

Hong Kong dates (`Asia/Hong_Kong`). The bank starts on **2026-12-09** with **Hand（手）**. Later days follow the ordered bank. After the last word, the schedule wraps. Admin can override any date.

A clean spelling (no hint on that attempt) marks the word **已記住** and, for today's word, awards coins once. The default reward is 3 and can be changed in Admin. Hints or a wrong full answer keep the word on the **未記住** list. Practice mode never adds coins.

## Speech

`朗讀單字`, `自然發音拼讀`, and `聽發音拼字` call `speechSynthesis` from the button click. One zh-HK voice says the Cantonese and the English words. It prefers Sinji, then Tracy, then any other Hong Kong voice.
