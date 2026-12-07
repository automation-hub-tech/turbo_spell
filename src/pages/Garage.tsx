import { useState } from 'react';
import { Celebration } from '../components/Chrome';
import { CoinIcon } from '../components/Graphics';
import { DessertArt } from '../components/Illustrations';
import { useSpell } from '../context/SpellContext';
import { hkDateTimeLabel } from '../data/schedule';
import { wordsForStatus } from '../data/repository';
import { speakSequence } from '../speech/speak';
import { CHILDREN, type ChildId } from '../types';

export function Garage({
  childId,
  onPractice,
}: {
  childId: ChildId;
  onPractice: (title: string, wordIds: string[]) => void;
}) {
  const { data, redeem } = useSpell();
  const child = data.children[childId];
  const name = CHILDREN[childId].name;
  const remembered = wordsForStatus(data, childId, 'remembered');
  const practice = wordsForStatus(data, childId, 'needs-practice');
  const [party, setParty] = useState<string | null>(null);
  const [note, setNote] = useState('');

  const onRedeem = (dessertId: string) => {
    const result = redeem(childId, dessertId);
    if (!result.ok) {
      setNote(result.reason);
      speakSequence([{ text: '金幣還不夠，再去拼字賺金幣吧。', lang: 'zh-HK', rate: 0.95 }]);
      return;
    }
    const message = `兌換成功！${name} 換到了${result.nameZh}！還有 ${result.total} 個金幣。`;
    setNote(message);
    setParty(message);
    speakSequence([{ text: `兌換成功！你換到了${result.nameZh}！`, lang: 'zh-HK', rate: 0.95 }]);
  };

  return (
    <section className="panel garage">
      {party && (
        <Celebration title="甜品到手！" message={party} actionLabel="太好了" onClose={() => setParty(null)} />
      )}
      <p className="kicker">第三關</p>
      <h2>我的車庫與甜品店</h2>
      <div className="coin-hero" data-testid="coin-balance-garage">
        <CoinIcon size={72} />
        <div>
          <p className="kicker">金幣餘額</p>
          <p className="coin-hero-value">{child.coins}</p>
        </div>
      </div>
      <p className="rule">
        已記住：有一次完全沒有用提示就拼對。未記住：拼錯，或要用提示才拼對。練習模式不會再加金幣。
      </p>
      {note && <p className="feedback feedback-play">{note}</p>}
      <div className="shop-grid">
        {data.settings.desserts.length === 0 && <p className="empty">甜品店還沒有甜品。</p>}
        {data.settings.desserts.map((dessert) => {
          const short = child.coins < dessert.price;
          return (
            <article key={dessert.id} className="dessert-card">
              <DessertArt icon={dessert.icon} title={dessert.nameZh} />
              <h3>
                {dessert.nameZh}
                <span>{dessert.nameEn}</span>
              </h3>
              <p className="price-tag">{dessert.price} 金幣</p>
              <button
                className="btn btn-red btn-xl"
                type="button"
                disabled={short}
                onClick={() => onRedeem(dessert.id)}
              >
                {short ? `還差 ${dessert.price - child.coins} 個金幣` : '兌換'}
              </button>
            </article>
          );
        })}
      </div>
      <h3>兌換紀錄</h3>
      {child.redemptions.length === 0 ? (
        <p className="empty">還沒有兌換紀錄。儲夠金幣就來甜品店吧！</p>
      ) : (
        <ul className="history" data-testid="redemption-log">
          {child.redemptions.map((entry) => (
            <li key={entry.id}>
              <strong>
                {entry.nameZh} {entry.nameEn}
              </strong>
              <span>用了 {entry.price} 金幣</span>
              <time dateTime={entry.at}>{hkDateTimeLabel(entry.at)}</time>
            </li>
          ))}
        </ul>
      )}
      <div className="list-grid">
        <div>
          <h3>已記住單字</h3>
          {remembered.length === 0 ? (
            <p className="empty">還沒有已記住的單字。先去今日賽道衝線吧！</p>
          ) : (
            <ul className="word-chips">
              {remembered.map((item) => (
                <li key={item.id}>
                  <span>{item.display}</span>
                  <small>{item.chinese}</small>
                </li>
              ))}
            </ul>
          )}
          <button
            className="btn btn-blue btn-xl"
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
        <div>
          <h3>未記住單字</h3>
          {practice.length === 0 ? (
            <p className="empty">沒有要特訓的單字。拼錯或用了提示的字會出現在這裡。</p>
          ) : (
            <ul className="word-chips">
              {practice.map((item) => (
                <li key={item.id}>
                  <span>{item.display}</span>
                  <small>{item.chinese}</small>
                </li>
              ))}
            </ul>
          )}
          <button
            className="btn btn-orange btn-xl"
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
