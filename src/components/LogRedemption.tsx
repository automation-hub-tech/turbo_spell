import { useState } from 'react';
import { useSpell } from '../context/SpellContext';
import { hkInputToIso, hkNowInput } from '../data/schedule';
import type { ChildId } from '../types';

export function LogRedemption({ childId }: { childId: ChildId }) {
  const { logRedemption } = useSpell();
  const [name, setName] = useState('');
  const [when, setWhen] = useState(() => hkNowInput());
  const [note, setNote] = useState('');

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
        const error = logRedemption(childId, name, at);
        if (error) {
          setNote(error);
          return;
        }
        setName('');
        setWhen(hkNowInput());
        setNote(`已記低「${name.trim()}」。金幣沒有減少。`);
      }}
    >
      <label className="field">
        甜品名字
        <input value={name} maxLength={40} onChange={(event) => setName(event.target.value)} placeholder="例如 雪糕" />
      </label>
      <label className="field">
        日期和時間
        <input type="datetime-local" value={when} onChange={(event) => setWhen(event.target.value)} required />
      </label>
      <button className="btn btn-green" type="submit">
        記低兌換
      </button>
      {note && <p className="feedback feedback-play">{note}</p>}
    </form>
  );
}
