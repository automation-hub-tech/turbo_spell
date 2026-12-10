import { useState } from 'react';
import { useSpell } from '../context/SpellContext';
import { hkInputToIso, hkNowInput } from '../data/schedule';
import type { ChildId } from '../types';

export function LogRedemption({ childId }: { childId: ChildId }) {
  const { data, logRedemption } = useSpell();
  const [name, setName] = useState('');
  const [costText, setCostText] = useState('');
  const [when, setWhen] = useState(() => hkNowInput());
  const [note, setNote] = useState('');
  const coins = data.children[childId].coins;

  return (
    <form
      className="log-form"
      onSubmit={(event) => {
        event.preventDefault();
        const at = hkInputToIso(when);
        if (!at) {
          setNote('請揀一個日期和時間。');
          return;
        }
        if (!/^\d{1,4}$/.test(costText)) {
          setNote('請寫金幣數目。');
          return;
        }
        const cost = Number(costText);
        const before = coins;
        const error = logRedemption(childId, name, cost, at);
        if (error) {
          setNote(error);
          return;
        }
        const saved = name.trim();
        setName('');
        setCostText('');
        setWhen(hkNowInput());
        setNote(`換咗「${saved}」，用咗 ${cost} 個金幣。而家有 ${before - cost} 個。`);
      }}
    >
      <label className="field">
        獎品名字
        <input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} placeholder="例如 雪糕" />
      </label>
      <label className="field">
        金幣
        <input
          inputMode="numeric"
          value={costText}
          onChange={(event) => setCostText(event.target.value.replace(/\D/g, '').slice(0, 4))}
          placeholder="例如 5"
          aria-label="金幣"
        />
      </label>
      <label className="field">
        日期和時間
        <input type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} required />
      </label>
      <button className="btn btn-green" type="submit">
        兌換獎品
      </button>
      {note && (
        <p className="feedback feedback-play" data-testid="reward-note">
          {note}
        </p>
      )}
    </form>
  );
}
