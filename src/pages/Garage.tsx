import { CoinLedger } from '../components/CoinLedger';
import { CoinIcon } from '../components/Graphics';
import { LogRedemption } from '../components/LogRedemption';
import { useSpell } from '../context/SpellContext';
import { hkDateTimeLabel } from '../data/schedule';
import { wordsForStatus } from '../data/repository';
import type { ChildId } from '../types';

export function Garage({
  childId,
  onPractice,
}: {
  childId: ChildId;
  onPractice: (title: string, wordIds: string[]) => void;
}) {
  const { data } = useSpell();
  const child = data.children[childId];
  const remembered = wordsForStatus(data, childId, 'remembered');
  const practice = wordsForStatus(data, childId, 'needs-practice');

  return (
    <section className="panel garage">
      <p className="kicker">第三關</p>
      <h2>我的車庫</h2>
      <div className="coin-hero" data-testid="coin-balance-garage">
        <CoinIcon size={72} />
        <div>
          <p className="kicker">金幣餘額</p>
          <p className="coin-hero-value">{child.coins}</p>
        </div>
      </div>
      <h3>金幣紀錄</h3>
      <CoinLedger entries={child.ledger} />
      <p className="rule">
        已記住：有一次完全沒有用提示就拼對。未記住：拼錯，或要用提示才拼對。練習模式不會再加金幣。
      </p>
      <h3>兌換紀錄</h3>
      <LogRedemption childId={childId} />
      {child.redemptions.length === 0 ? (
        <p className="empty">還沒有兌換紀錄。寫低獎品同金幣，金幣夠先換到。</p>
      ) : (
        <ul className="history" data-testid="redemption-log">
          {child.redemptions.map((entry) => (
            <li key={entry.id}>
              <strong>{entry.nameZh}</strong>
              {(entry.price > 0 || entry.dessertId === 'reward') && <span>用咗 {entry.price} 個金幣</span>}
              <time dateTime={entry.at}>{hkDateTimeLabel(entry.at)}</time>
            </li>
          ))}
        </ul>
      )}
      <div className="word-lists">
        <div className="word-list">
          <h3>已記住單字</h3>
          {remembered.length === 0 ? (
            <p className="empty">還沒有已記住的單字。先去今日賽道衝線吧！</p>
          ) : (
            <ul className="word-chips">
              {remembered.map((item) => (
                <li key={item.id} data-testid="remembered-word">
                  <span>{item.display}</span>
                </li>
              ))}
            </ul>
          )}
          <button
            className="btn btn-blue"
            type="button"
            disabled={remembered.length === 0}
            onClick={() =>
              onPractice(
                '複習已記住單字',
                remembered.map((item) => item.id),
              )
            }
          >
            複習已記住單字
          </button>
        </div>
        <div className="word-list">
          <h3>未記住單字</h3>
          {practice.length === 0 ? (
            <p className="empty">沒有要特訓的單字。拼錯或用了提示的字會出現在這裡。</p>
          ) : (
            <ul className="word-chips">
              {practice.map((item) => (
                <li key={item.id} data-testid="practice-word">
                  <span>{item.display}</span>
                </li>
              ))}
            </ul>
          )}
          <button
            className="btn btn-orange"
            type="button"
            disabled={practice.length === 0}
            onClick={() =>
              onPractice(
                '特訓未記住單字',
                practice.map((item) => item.id),
              )
            }
          >
            特訓未記住單字
          </button>
        </div>
      </div>
    </section>
  );
}
