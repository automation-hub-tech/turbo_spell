import { useEffect, useMemo, useState } from 'react';
import { AppHeader } from '../components/Chrome';
import { useSpell } from '../context/SpellContext';
import { DESSERT_ICONS } from '../data/desserts';
import { newId, wordsForStatus } from '../data/repository';
import { SCHEDULE_START, addDays, formatHKDate, hkDateTimeLabel, isIsoDate, wordForDate } from '../data/schedule';
import { STARTER_CATEGORIES } from '../data/words';
import { ILLUSTRATION_KEYS } from '../components/Illustrations';
import { CHILDREN, type ChildId, type Dessert, type PhonicsChunk, type Word } from '../types';

type AdminTab = 'coins' | 'words' | 'desserts' | 'racers';

export function AdminPage() {
  const [tab, setTab] = useState<AdminTab>('coins');
  return (
    <>
      <AppHeader who="admin" />
      <main className="page admin-page">
        <section className="hero slim">
          <div>
            <p className="kicker">家長維修站</p>
            <h1>賽道設定</h1>
            <p className="lede">
              這裡可以改金幣、單字和甜品，也可以看 Darren 和 Jasper 的成績。小朋友的畫面沒有密碼。
            </p>
            <AnchorLine />
          </div>
        </section>
        <nav className="section-nav" aria-label="維修站選單">
          {(
            [
              ['coins', '金幣設定'],
              ['words', '單字庫'],
              ['desserts', '甜品'],
              ['racers', '車手成績'],
            ] as const
          ).map(([id, label]) => (
            <button key={id} type="button" className={tab === id ? 'on' : ''} onClick={() => setTab(id)}>
              {label}
            </button>
          ))}
        </nav>
        {tab === 'coins' && <CoinSettings />}
        {tab === 'words' && <WordBank />}
        {tab === 'desserts' && <DessertShop />}
        {tab === 'racers' && <RacerDesk />}
        <p className="rule">
          家長須知：金幣、單字進度、每日完成和兌換紀錄都保存在這部瀏覽器裡（localStorage）。清除網站資料或換瀏覽器會重來。沒有帳號密碼，也不會上傳。
        </p>
      </main>
    </>
  );
}

function AnchorLine() {
  const { data } = useSpell();
  const anchor = wordForDate(SCHEDULE_START, data.settings.words, data.settings.dateOverrides);
  return (
    <p className="anchor-line" data-testid="anchor-word">
      {SCHEDULE_START} 賽程：{anchor ? `${anchor.display}（${anchor.chinese}）` : '沒有單字'}
      {data.settings.dateOverrides[SCHEDULE_START] ? ' · 已指定' : ''}
    </p>
  );
}

function CoinSettings() {
  const { data, setCoinsPerCorrect } = useSpell();
  const [draft, setDraft] = useState(String(data.settings.coinsPerCorrect));
  const [note, setNote] = useState('');

  useEffect(() => {
    setDraft(String(data.settings.coinsPerCorrect));
  }, [data.settings.coinsPerCorrect]);

  return (
    <section className="panel">
      <h2>每次答對的金幣</h2>
      <p>今日單字第一次不用提示就拼對，會得到這個數目。預設是 3。已經拿到的金幣不會改。</p>
      <label className="field">
        金幣數目（0–99）
        <input
          data-testid="coins-per-correct"
          inputMode="numeric"
          value={draft}
          onChange={(event) => setDraft(event.target.value.replace(/[^\d]/g, '').slice(0, 2))}
        />
      </label>
      <button
        className="btn btn-yellow btn-xl"
        type="button"
        data-testid="save-coins"
        onClick={() => {
          const amount = draft === '' ? 0 : Number(draft);
          setCoinsPerCorrect(amount);
          setNote(`已儲存：每次答對 ${Math.min(99, Math.max(0, Math.round(amount)))} 個金幣。`);
        }}
      >
        儲存金幣設定
      </button>
      <p data-testid="coins-saved">目前每次答對：{data.settings.coinsPerCorrect} 個金幣。</p>
      {note && <p className="feedback feedback-win">{note}</p>}
    </section>
  );
}

function WordBank() {
  const { data, today, saveWord, deleteWord, moveWord, setDateOverride } = useSpell();
  const [query, setQuery] = useState('');
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [error, setError] = useState('');
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);
  const [overrideDate, setOverrideDate] = useState(today);
  const [overrideWord, setOverrideWord] = useState(data.settings.words[0]?.id ?? '');

  const categories = useMemo(() => {
    const map = new Map<string, string>();
    STARTER_CATEGORIES.forEach((item) => map.set(item.zh, item.en));
    data.settings.words.forEach((word) => {
      if (!map.has(word.category)) map.set(word.category, word.categoryEn);
    });
    return [...map.entries()];
  }, [data.settings.words]);

  const visible = data.settings.words.filter((word) => {
    const hay = `${word.display} ${word.english} ${word.chinese} ${word.category}`.toLowerCase();
    return hay.includes(query.trim().toLowerCase());
  });

  const preview = Array.from({ length: 14 }, (_, index) => {
    const date = addDays(today, index);
    return {
      date,
      word: wordForDate(date, data.settings.words, data.settings.dateOverrides),
      overridden: Boolean(data.settings.dateOverrides[date]),
    };
  });

  const saveDraft = (draft: WordDraft) => {
    const english = draft.english.trim().toLowerCase();
    const display = draft.display.trim();
    const chinese = draft.chinese.trim();
    const category = draft.category.trim();
    const phonics = draft.phonics
      .map((chunk) => ({
        grapheme: chunk.grapheme.trim(),
        speak: chunk.speak.trim(),
        silent: chunk.silent,
      }))
      .filter((chunk) => chunk.grapheme);
    if (!/^[a-z]{1,16}$/.test(english)) {
      setError('英文拼字只可以用小寫 a 到 z，1 到 16 個字母。');
      return;
    }
    if (!display || !chinese || !category) {
      setError('顯示、中文和類別都要填。');
      return;
    }
    if (phonics.length === 0) {
      setError('至少要有一段發音。');
      return;
    }
    const isNew = draft.id === null;
    const id = isNew ? uniqueWordId(english, data.settings.words.map((word) => word.id)) : draft.id;
    const word: Word = {
      id: id ?? english,
      english,
      display,
      chinese,
      category,
      categoryEn: draft.categoryEn.trim(),
      phonics,
      illustration: draft.illustration || 'default',
      plural: draft.plural.trim() || undefined,
      tip: draft.tip.trim() || undefined,
    };
    const problem = saveWord(word, isNew);
    if (problem) {
      setError(problem);
      return;
    }
    setError('');
    setEditing(null);
  };

  return (
    <section className="panel">
      <h2>單字庫</h2>
      <p>
        由 {SCHEDULE_START} 起，每天按這個順序出一個字。共 {data.settings.words.length} 個字，跑完會從頭再來。指定某一天可以改掉當天的字。
      </p>
      <ol className="schedule">
        {preview.map((day) => (
          <li key={day.date}>
            <span>{day.date === today ? '今天' : formatHKDate(day.date)}</span>
            <strong>{day.word ? `${day.word.display}（${day.word.chinese}）` : '—'}</strong>
            {day.overridden && <em>已指定</em>}
          </li>
        ))}
      </ol>
      <div className="override-box">
        <h3>指定某一天的單字</h3>
        <div className="inline-fields">
          <label className="field">
            日期
            <input type="date" value={overrideDate} onChange={(event) => setOverrideDate(event.target.value)} />
          </label>
          <label className="field">
            單字
            <select value={overrideWord} onChange={(event) => setOverrideWord(event.target.value)}>
              {data.settings.words.map((word) => (
                <option key={word.id} value={word.id}>
                  {word.display}（{word.chinese}）
                </option>
              ))}
            </select>
          </label>
          <button
            className="btn btn-yellow"
            type="button"
            onClick={() => {
              if (!isIsoDate(overrideDate)) {
                setError('請選一個有效日期。');
                return;
              }
              setDateOverride(overrideDate, overrideWord);
              setError('');
            }}
          >
            設定這一天
          </button>
        </div>
        {Object.keys(data.settings.dateOverrides).length > 0 && (
          <ul className="history">
            {Object.entries(data.settings.dateOverrides).map(([date, wordId]) => {
              const word = data.settings.words.find((item) => item.id === wordId);
              return (
                <li key={date}>
                  <strong>{date}</strong>
                  <span>{word ? word.display : '單字已刪除'}</span>
                  <button className="btn btn-ghost" type="button" onClick={() => setDateOverride(date, null)}>
                    清除
                  </button>
                </li>
              );
            })}
          </ul>
        )}
      </div>
      {error && <p className="feedback feedback-wrong">{error}</p>}
      <div className="inline-fields">
        <label className="field">
          搜尋單字
          <input value={query} onChange={(event) => setQuery(event.target.value)} placeholder="hand、手、顏色" />
        </label>
        <button
          className="btn btn-green"
          type="button"
          onClick={() => {
            setEditing('new');
            setError('');
          }}
        >
          新增單字
        </button>
      </div>
      {editing === 'new' && (
        <WordForm
          categories={categories}
          initial={emptyDraft()}
          onCancel={() => setEditing(null)}
          onSave={saveDraft}
        />
      )}
      <ol className="word-admin-list">
        {visible.map((word) => {
          const index = data.settings.words.findIndex((item) => item.id === word.id);
          return (
            <li key={word.id}>
              <div className="word-admin-row">
                <span className="order">{index + 1}</span>
                <div>
                  <strong>{word.display}</strong>
                  <span>
                    {word.chinese} · {word.category} · 拼 {word.english}
                  </span>
                </div>
                <div className="row-actions">
                  <button className="btn btn-ghost" type="button" disabled={index <= 0} onClick={() => moveWord(word.id, -1)}>
                    上移
                  </button>
                  <button
                    className="btn btn-ghost"
                    type="button"
                    disabled={index === data.settings.words.length - 1}
                    onClick={() => moveWord(word.id, 1)}
                  >
                    下移
                  </button>
                  <button className="btn btn-blue" type="button" onClick={() => setEditing(word.id)}>
                    編輯
                  </button>
                  <button className="btn btn-orange" type="button" onClick={() => setPendingDelete(word.id)}>
                    刪除
                  </button>
                </div>
              </div>
              {pendingDelete === word.id && (
                <div className="confirm-box">
                  <p>確定刪除 {word.display}？</p>
                  <button
                    className="btn btn-red"
                    type="button"
                    onClick={() => {
                      const problem = deleteWord(word.id);
                      setError(problem ?? '');
                      setPendingDelete(null);
                      if (editing === word.id) setEditing(null);
                    }}
                  >
                    確定刪除
                  </button>
                  <button className="btn btn-ghost" type="button" onClick={() => setPendingDelete(null)}>
                    取消
                  </button>
                </div>
              )}
              {editing === word.id && (
                <WordForm
                  categories={categories}
                  initial={draftFromWord(word)}
                  onCancel={() => setEditing(null)}
                  onSave={saveDraft}
                />
              )}
            </li>
          );
        })}
      </ol>
    </section>
  );
}

type WordDraft = {
  id: string | null;
  english: string;
  display: string;
  chinese: string;
  category: string;
  categoryEn: string;
  plural: string;
  tip: string;
  illustration: string;
  phonics: PhonicsChunk[];
};

function emptyDraft(): WordDraft {
  return {
    id: null,
    english: '',
    display: '',
    chinese: '',
    category: '身體部位',
    categoryEn: 'Body Parts',
    plural: '',
    tip: '',
    illustration: 'default',
    phonics: [{ grapheme: '', speak: '', silent: false }],
  };
}

function draftFromWord(word: Word): WordDraft {
  return {
    id: word.id,
    english: word.english,
    display: word.display,
    chinese: word.chinese,
    category: word.category,
    categoryEn: word.categoryEn,
    plural: word.plural ?? '',
    tip: word.tip ?? '',
    illustration: word.illustration,
    phonics: word.phonics.map((chunk) => ({ ...chunk })),
  };
}

function WordForm({
  initial,
  categories,
  onSave,
  onCancel,
}: {
  initial: WordDraft;
  categories: [string, string][];
  onSave: (draft: WordDraft) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  const patch = (partial: Partial<WordDraft>) => setDraft((current) => ({ ...current, ...partial }));

  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault();
        onSave(draft);
      }}
    >
      <div className="inline-fields">
        <label className="field">
          英文拼字
          <input
            value={draft.english}
            onChange={(event) => {
              const english = event.target.value.toLowerCase().replace(/[^a-z]/g, '').slice(0, 16);
              const illustration =
                draft.illustration === 'default' && ILLUSTRATION_KEYS.includes(english) ? english : draft.illustration;
              patch({ english, illustration });
            }}
          />
        </label>
        <label className="field">
          顯示（例如 Hand / Hands）
          <input value={draft.display} onChange={(event) => patch({ display: event.target.value })} />
        </label>
        <label className="field">
          中文
          <input value={draft.chinese} onChange={(event) => patch({ chinese: event.target.value })} />
        </label>
      </div>
      <div className="inline-fields">
        <label className="field">
          類別
          <input
            list="category-list"
            value={draft.category}
            onChange={(event) => {
              const category = event.target.value;
              const known = categories.find(([zh]) => zh === category);
              patch({ category, categoryEn: known?.[1] ?? draft.categoryEn });
            }}
          />
          <datalist id="category-list">
            {categories.map(([zh]) => (
              <option key={zh} value={zh} />
            ))}
          </datalist>
        </label>
        <label className="field">
          英文類別
          <input value={draft.categoryEn} onChange={(event) => patch({ categoryEn: event.target.value })} />
        </label>
        <label className="field">
          複數（可留空）
          <input value={draft.plural} onChange={(event) => patch({ plural: event.target.value })} />
        </label>
      </div>
      <label className="field">
        小提示（可留空）
        <input value={draft.tip} onChange={(event) => patch({ tip: event.target.value })} />
      </label>
      <label className="field">
        圖畫
        <select value={draft.illustration} onChange={(event) => patch({ illustration: event.target.value })}>
          {ILLUSTRATION_KEYS.map((key) => (
            <option key={key} value={key}>
              {key}
            </option>
          ))}
        </select>
      </label>
      <fieldset className="phonics-editor">
        <legend>自然發音（讀音是電腦會說的聲音，例如 huh、and）</legend>
        {draft.phonics.map((chunk, index) => (
          <div className="inline-fields" key={index}>
            <label className="field">
              字母
              <input
                value={chunk.grapheme}
                onChange={(event) => {
                  const phonics = draft.phonics.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, grapheme: event.target.value } : item,
                  );
                  patch({ phonics });
                }}
              />
            </label>
            <label className="field">
              讀音
              <input
                value={chunk.speak}
                disabled={chunk.silent}
                onChange={(event) => {
                  const phonics = draft.phonics.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, speak: event.target.value } : item,
                  );
                  patch({ phonics });
                }}
              />
            </label>
            <label className="check-field">
              <input
                type="checkbox"
                checked={chunk.silent === true}
                onChange={(event) => {
                  const phonics = draft.phonics.map((item, itemIndex) =>
                    itemIndex === index ? { ...item, silent: event.target.checked } : item,
                  );
                  patch({ phonics });
                }}
              />
              不發音
            </label>
            <button
              className="btn btn-ghost"
              type="button"
              onClick={() => patch({ phonics: draft.phonics.filter((_, itemIndex) => itemIndex !== index) })}
            >
              刪除此段
            </button>
          </div>
        ))}
        <button
          className="btn btn-ghost"
          type="button"
          onClick={() => patch({ phonics: [...draft.phonics, { grapheme: '', speak: '', silent: false }] })}
        >
          加一段發音
        </button>
      </fieldset>
      <div className="actions">
        <button className="btn btn-green" type="submit">
          儲存單字
        </button>
        <button className="btn btn-ghost" type="button" onClick={onCancel}>
          取消
        </button>
      </div>
    </form>
  );
}

function DessertShop() {
  const { data, saveDessert, deleteDessert } = useSpell();
  const [editing, setEditing] = useState<string | 'new' | null>(null);
  const [pendingDelete, setPendingDelete] = useState<string | null>(null);

  const save = (dessert: Dessert, isNew: boolean) => {
    saveDessert(dessert, isNew);
    setEditing(null);
  };

  return (
    <section className="panel">
      <h2>甜品店</h2>
      <button className="btn btn-green" type="button" onClick={() => setEditing('new')}>
        新增甜品
      </button>
      {editing === 'new' && (
        <DessertForm
          initial={{ id: '', nameZh: '', nameEn: '', price: 5, icon: 'treat' }}
          isNew
          onCancel={() => setEditing(null)}
          onSave={(dessert) => save(dessert, true)}
        />
      )}
      <ul className="word-admin-list">
        {data.settings.desserts.map((dessert) => (
          <li key={dessert.id}>
            <div className="word-admin-row">
              <div>
                <strong>
                  {dessert.nameZh} {dessert.nameEn}
                </strong>
                <span>{dessert.price} 金幣</span>
              </div>
              <div className="row-actions">
                <button className="btn btn-blue" type="button" onClick={() => setEditing(dessert.id)}>
                  編輯
                </button>
                <button className="btn btn-orange" type="button" onClick={() => setPendingDelete(dessert.id)}>
                  刪除
                </button>
              </div>
            </div>
            {pendingDelete === dessert.id && (
              <div className="confirm-box">
                <p>確定刪除 {dessert.nameZh}？舊的兌換紀錄仍會留下名字。</p>
                <button
                  className="btn btn-red"
                  type="button"
                  onClick={() => {
                    deleteDessert(dessert.id);
                    setPendingDelete(null);
                  }}
                >
                  確定刪除
                </button>
                <button className="btn btn-ghost" type="button" onClick={() => setPendingDelete(null)}>
                  取消
                </button>
              </div>
            )}
            {editing === dessert.id && (
              <DessertForm
                initial={dessert}
                isNew={false}
                onCancel={() => setEditing(null)}
                onSave={(next) => save(next, false)}
              />
            )}
          </li>
        ))}
      </ul>
    </section>
  );
}

function DessertForm({
  initial,
  isNew,
  onSave,
  onCancel,
}: {
  initial: Dessert;
  isNew: boolean;
  onSave: (dessert: Dessert) => void;
  onCancel: () => void;
}) {
  const [draft, setDraft] = useState(initial);
  const [error, setError] = useState('');
  return (
    <form
      className="editor"
      onSubmit={(event) => {
        event.preventDefault();
        if (!draft.nameZh.trim() || !draft.nameEn.trim()) {
          setError('中文名和英文名都要填。');
          return;
        }
        const price = Math.round(Number(draft.price));
        if (!Number.isFinite(price) || price < 1) {
          setError('價錢最少是 1 個金幣。');
          return;
        }
        onSave({
          ...draft,
          id: isNew ? newId('dessert') : draft.id,
          nameZh: draft.nameZh.trim(),
          nameEn: draft.nameEn.trim(),
          price,
        });
      }}
    >
      <div className="inline-fields">
        <label className="field">
          中文名
          <input value={draft.nameZh} onChange={(event) => setDraft({ ...draft, nameZh: event.target.value })} />
        </label>
        <label className="field">
          英文名
          <input value={draft.nameEn} onChange={(event) => setDraft({ ...draft, nameEn: event.target.value })} />
        </label>
        <label className="field">
          價錢
          <input
            inputMode="numeric"
            value={draft.price}
            onChange={(event) => setDraft({ ...draft, price: Number(event.target.value.replace(/[^\d]/g, '')) || 0 })}
          />
        </label>
        <label className="field">
          圖示
          <select value={draft.icon} onChange={(event) => setDraft({ ...draft, icon: event.target.value })}>
            {DESSERT_ICONS.map((icon) => (
              <option key={icon} value={icon}>
                {icon}
              </option>
            ))}
          </select>
        </label>
      </div>
      {error && <p className="feedback feedback-wrong">{error}</p>}
      <div className="actions">
        <button className="btn btn-green" type="submit">
          儲存甜品
        </button>
        <button className="btn btn-ghost" type="button" onClick={onCancel}>
          取消
        </button>
      </div>
    </form>
  );
}

function RacerDesk() {
  const { data, today, adjustCoins, resetChild } = useSpell();
  const [amounts, setAmounts] = useState<Record<ChildId, string>>({ darren: '5', jasper: '5' });
  const [confirming, setConfirming] = useState<ChildId | null>(null);
  const [note, setNote] = useState('');

  return (
    <section className="panel">
      <h2>車手成績</h2>
      <div className="racer-grid">
        {(['darren', 'jasper'] as const).map((id) => {
          const child = data.children[id];
          const profile = CHILDREN[id];
          const remembered = wordsForStatus(data, id, 'remembered');
          const needs = wordsForStatus(data, id, 'needs-practice');
          const todayDone = child.dailyCompletions[today];
          return (
            <article key={id} className="racer-card">
              <h3 style={{ color: profile.color }}>{profile.name}</h3>
              <p className="coin-hero-value">{child.coins}</p>
              <p>金幣</p>
              <ul className="stat-list">
                <li>已記住 {remembered.length}</li>
                <li>需加強 {needs.length}</li>
                <li>兌換 {child.redemptions.length} 次</li>
                <li>
                  今天：
                  {todayDone?.rewarded ? `已完成，+${todayDone.coinsAwarded} 金幣` : '未完成'}
                </li>
              </ul>
              <p>
                <strong>已記住：</strong>
                {remembered.length ? remembered.map((word) => word.display).join('、') : '沒有'}
              </p>
              <p>
                <strong>未記住：</strong>
                {needs.length ? needs.map((word) => word.display).join('、') : '沒有'}
              </p>
              <div className="inline-fields">
                <label className="field">
                  加減金幣
                  <input
                    inputMode="numeric"
                    value={amounts[id]}
                    onChange={(event) =>
                      setAmounts((current) => ({
                        ...current,
                        [id]: event.target.value.replace(/[^\d]/g, '').slice(0, 4),
                      }))
                    }
                  />
                </label>
                <button
                  className="btn btn-green"
                  type="button"
                  onClick={() => {
                    const delta = Number(amounts[id] || '0');
                    const total = adjustCoins(id, delta);
                    setNote(`${profile.name} 現在有 ${total} 個金幣。`);
                  }}
                >
                  加金幣
                </button>
                <button
                  className="btn btn-orange"
                  type="button"
                  onClick={() => {
                    const delta = Number(amounts[id] || '0');
                    const total = adjustCoins(id, -delta);
                    setNote(`${profile.name} 現在有 ${total} 個金幣。`);
                  }}
                >
                  減金幣
                </button>
              </div>
              {confirming === id ? (
                <div className="confirm-box">
                  <p>確定重置 {profile.name} 的金幣、單字進度和兌換紀錄？</p>
                  <button
                    className="btn btn-red"
                    type="button"
                    onClick={() => {
                      resetChild(id);
                      setConfirming(null);
                      setNote(`已重置 ${profile.name}。`);
                    }}
                  >
                    確定重置
                  </button>
                  <button className="btn btn-ghost" type="button" onClick={() => setConfirming(null)}>
                    取消
                  </button>
                </div>
              ) : (
                <button className="btn btn-ghost" type="button" onClick={() => setConfirming(id)}>
                  重置進度
                </button>
              )}
              <h4>兌換紀錄</h4>
              {child.redemptions.length === 0 ? (
                <p className="empty">沒有紀錄。</p>
              ) : (
                <ul className="history">
                  {child.redemptions.map((entry) => (
                    <li key={entry.id}>
                      <strong>
                        {entry.nameZh} {entry.nameEn}
                      </strong>
                      <span>{entry.price} 金幣</span>
                      <time dateTime={entry.at}>{hkDateTimeLabel(entry.at)}</time>
                    </li>
                  ))}
                </ul>
              )}
            </article>
          );
        })}
      </div>
      {note && <p className="feedback feedback-win">{note}</p>}
    </section>
  );
}

function uniqueWordId(english: string, ids: string[]): string {
  if (!ids.includes(english)) return english;
  let id = english;
  do {
    id = `${english}-${Math.random().toString(36).slice(2, 6)}`;
  } while (ids.includes(id));
  return id;
}
