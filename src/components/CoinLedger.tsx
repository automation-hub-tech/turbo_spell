import { hkDateTimeLabel } from '../data/schedule';
import type { CoinEntry } from '../types';

function detail(entry: CoinEntry): string {
  if (entry.kind === 'word') {
    const name = entry.wordDisplay || entry.wordId || '單字';
    return entry.day ? `完成 ${name} · ${entry.day}` : `完成 ${name}`;
  }
  if (entry.kind === 'garage') return `兌換 ${entry.note || '獎品'}`;
  if (entry.kind === 'opening') return '原本結餘';
  if (entry.kind === 'reset') return '重置';
  return entry.note || '家長調整';
}

export function CoinLedger({ entries }: { entries: CoinEntry[] }) {
  if (entries.length === 0) return <p className="empty">還沒有金幣紀錄。</p>;
  const rows = [...entries].reverse();
  return (
    <ul className="ledger" data-testid="coin-ledger">
      {rows.map((entry) => (
        <li key={entry.id}>
          <time dateTime={entry.happenedAt}>{hkDateTimeLabel(entry.happenedAt)}</time>
          <span>{detail(entry)}</span>
          <strong>
            {entry.amount > 0 ? '+' : ''}
            {entry.amount}
          </strong>
        </li>
      ))}
    </ul>
  );
}
