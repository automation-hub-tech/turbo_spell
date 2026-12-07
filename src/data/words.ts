import type { PhonicsChunk, Word } from '../types';

export const STARTER_CATEGORIES: { zh: string; en: string }[] = [
  { zh: '身體部位', en: 'Body Parts' },
  { zh: '顏色', en: 'Colors' },
  { zh: '動物', en: 'Animals' },
  { zh: '家人', en: 'Family' },
  { zh: '課室', en: 'Classroom' },
];

export const CATEGORY_COLORS: Record<string, string> = {
  身體部位: '#ff8fab',
  顏色: '#ffd43b',
  動物: '#8ce99a',
  家人: '#ffc078',
  課室: '#a5d8ff',
};

type ChunkInput = [string, string] | [string, string, 'silent'];

function chunks(parts: ChunkInput[]): PhonicsChunk[] {
  return parts.map(([grapheme, speak, silent]) => ({
    grapheme,
    speak,
    silent: silent === 'silent',
  }));
}

function word(input: {
  id: string;
  display: string;
  chinese: string;
  category: string;
  categoryEn: string;
  phonics: ChunkInput[];
  plural?: string;
  tip?: string;
}): Word {
  return {
    id: input.id,
    english: input.id,
    display: input.display,
    chinese: input.chinese,
    category: input.category,
    categoryEn: input.categoryEn,
    phonics: chunks(input.phonics),
    illustration: input.id,
    plural: input.plural,
    tip: input.tip,
  };
}

const body = { category: '身體部位', categoryEn: 'Body Parts' };
const colors = { category: '顏色', categoryEn: 'Colors' };
const animals = { category: '動物', categoryEn: 'Animals' };
const family = { category: '家人', categoryEn: 'Family' };
const classroom = { category: '課室', categoryEn: 'Classroom' };

/**
 * Ordered Primary 1 bank. 2026-12-07 is index 0: Hand / Hands.
 * Later days follow this order unless Admin sets a date override.
 */
export const SEED_WORDS: Word[] = [
  word({
    id: 'hand',
    display: 'Hand / Hands',
    chinese: '手',
    ...body,
    plural: 'hands',
    phonics: [
      ['h', 'huh'],
      ['and', 'and'],
    ],
  }),
  word({
    id: 'head',
    display: 'Head',
    chinese: '頭',
    ...body,
    phonics: [
      ['h', 'huh'],
      ['ea', 'ee'],
      ['d', 'duh'],
    ],
  }),
  word({
    id: 'eye',
    display: 'Eye',
    chinese: '眼睛',
    ...body,
    tip: 'eye 是常見字，整顆字一起讀。',
    phonics: [['eye', 'eye']],
  }),
  word({
    id: 'ear',
    display: 'Ear',
    chinese: '耳朵',
    ...body,
    phonics: [['ear', 'ear']],
  }),
  word({
    id: 'nose',
    display: 'Nose',
    chinese: '鼻子',
    ...body,
    phonics: [
      ['n', 'nnn'],
      ['ose', 'ose'],
    ],
  }),
  word({
    id: 'mouth',
    display: 'Mouth',
    chinese: '嘴巴',
    ...body,
    phonics: [
      ['m', 'mmm'],
      ['ou', 'ow'],
      ['th', 'thuh'],
    ],
  }),
  word({
    id: 'arm',
    display: 'Arm',
    chinese: '手臂',
    ...body,
    phonics: [
      ['ar', 'ar'],
      ['m', 'mmm'],
    ],
  }),
  word({
    id: 'leg',
    display: 'Leg',
    chinese: '腿',
    ...body,
    phonics: [
      ['l', 'lll'],
      ['e', 'eh'],
      ['g', 'guh'],
    ],
  }),
  word({
    id: 'foot',
    display: 'Foot / Feet',
    chinese: '腳',
    ...body,
    plural: 'feet',
    phonics: [
      ['f', 'fff'],
      ['oo', 'oo'],
      ['t', 'tuh'],
    ],
  }),
  word({
    id: 'finger',
    display: 'Finger',
    chinese: '手指',
    ...body,
    phonics: [
      ['f', 'fff'],
      ['ing', 'ing'],
      ['er', 'er'],
    ],
  }),
  word({
    id: 'toe',
    display: 'Toe',
    chinese: '腳趾',
    ...body,
    phonics: [
      ['t', 'tuh'],
      ['oe', 'oh'],
    ],
  }),
  word({
    id: 'knee',
    display: 'Knee',
    chinese: '膝蓋',
    ...body,
    tip: '開頭的 k 不發音。',
    phonics: [
      ['k', '', 'silent'],
      ['n', 'nnn'],
      ['ee', 'ee'],
    ],
  }),
  word({
    id: 'shoulder',
    display: 'Shoulder',
    chinese: '肩膀',
    ...body,
    phonics: [
      ['sh', 'shh'],
      ['oul', 'ole'],
      ['der', 'der'],
    ],
  }),
  word({
    id: 'hair',
    display: 'Hair',
    chinese: '頭髮',
    ...body,
    phonics: [
      ['h', 'huh'],
      ['air', 'air'],
    ],
  }),
  word({
    id: 'red',
    display: 'Red',
    chinese: '紅色',
    ...colors,
    phonics: [
      ['r', 'rrr'],
      ['e', 'eh'],
      ['d', 'duh'],
    ],
  }),
  word({
    id: 'blue',
    display: 'Blue',
    chinese: '藍色',
    ...colors,
    phonics: [
      ['bl', 'bluh'],
      ['ue', 'oo'],
    ],
  }),
  word({
    id: 'yellow',
    display: 'Yellow',
    chinese: '黃色',
    ...colors,
    phonics: [
      ['y', 'yuh'],
      ['e', 'eh'],
      ['ll', 'lll'],
      ['ow', 'oh'],
    ],
  }),
  word({
    id: 'green',
    display: 'Green',
    chinese: '綠色',
    ...colors,
    phonics: [
      ['gr', 'grr'],
      ['ee', 'ee'],
      ['n', 'nnn'],
    ],
  }),
  word({
    id: 'orange',
    display: 'Orange',
    chinese: '橙色',
    ...colors,
    phonics: [
      ['or', 'or'],
      ['ange', 'anj'],
    ],
  }),
  word({
    id: 'purple',
    display: 'Purple',
    chinese: '紫色',
    ...colors,
    phonics: [
      ['p', 'puh'],
      ['ur', 'er'],
      ['ple', 'pul'],
    ],
  }),
  word({
    id: 'pink',
    display: 'Pink',
    chinese: '粉紅色',
    ...colors,
    phonics: [
      ['p', 'puh'],
      ['ink', 'ink'],
    ],
  }),
  word({
    id: 'black',
    display: 'Black',
    chinese: '黑色',
    ...colors,
    phonics: [
      ['bl', 'bluh'],
      ['a', 'a'],
      ['ck', 'kuh'],
    ],
  }),
  word({
    id: 'white',
    display: 'White',
    chinese: '白色',
    ...colors,
    phonics: [
      ['wh', 'wuh'],
      ['ite', 'ite'],
    ],
  }),
  word({
    id: 'brown',
    display: 'Brown',
    chinese: '啡色',
    ...colors,
    phonics: [
      ['br', 'bruh'],
      ['ow', 'ow'],
      ['n', 'nnn'],
    ],
  }),
  word({
    id: 'cat',
    display: 'Cat',
    chinese: '貓',
    ...animals,
    phonics: [
      ['c', 'kuh'],
      ['a', 'a'],
      ['t', 'tuh'],
    ],
  }),
  word({
    id: 'dog',
    display: 'Dog',
    chinese: '狗',
    ...animals,
    phonics: [
      ['d', 'duh'],
      ['o', 'o'],
      ['g', 'guh'],
    ],
  }),
  word({
    id: 'bird',
    display: 'Bird',
    chinese: '鳥',
    ...animals,
    phonics: [
      ['b', 'buh'],
      ['ir', 'er'],
      ['d', 'duh'],
    ],
  }),
  word({
    id: 'fish',
    display: 'Fish',
    chinese: '魚',
    ...animals,
    phonics: [
      ['f', 'fff'],
      ['i', 'ih'],
      ['sh', 'shh'],
    ],
  }),
  word({
    id: 'rabbit',
    display: 'Rabbit',
    chinese: '兔子',
    ...animals,
    phonics: [
      ['r', 'rrr'],
      ['a', 'a'],
      ['bbit', 'bit'],
    ],
  }),
  word({
    id: 'duck',
    display: 'Duck',
    chinese: '鴨',
    ...animals,
    phonics: [
      ['d', 'duh'],
      ['u', 'uh'],
      ['ck', 'kuh'],
    ],
  }),
  word({
    id: 'pig',
    display: 'Pig',
    chinese: '豬',
    ...animals,
    phonics: [
      ['p', 'puh'],
      ['i', 'ih'],
      ['g', 'guh'],
    ],
  }),
  word({
    id: 'cow',
    display: 'Cow',
    chinese: '牛',
    ...animals,
    phonics: [
      ['c', 'kuh'],
      ['ow', 'ow'],
    ],
  }),
  word({
    id: 'horse',
    display: 'Horse',
    chinese: '馬',
    ...animals,
    phonics: [
      ['h', 'huh'],
      ['or', 'or'],
      ['se', 'ss'],
    ],
  }),
  word({
    id: 'lion',
    display: 'Lion',
    chinese: '獅子',
    ...animals,
    phonics: [
      ['li', 'lie'],
      ['on', 'un'],
    ],
  }),
  word({
    id: 'mum',
    display: 'Mum',
    chinese: '媽媽',
    ...family,
    phonics: [
      ['m', 'mmm'],
      ['u', 'uh'],
      ['m', 'mmm'],
    ],
  }),
  word({
    id: 'dad',
    display: 'Dad',
    chinese: '爸爸',
    ...family,
    phonics: [
      ['d', 'duh'],
      ['a', 'a'],
      ['d', 'duh'],
    ],
  }),
  word({
    id: 'brother',
    display: 'Brother',
    chinese: '哥哥',
    ...family,
    phonics: [
      ['br', 'bruh'],
      ['o', 'uh'],
      ['ther', 'ther'],
    ],
  }),
  word({
    id: 'sister',
    display: 'Sister',
    chinese: '姐姐',
    ...family,
    phonics: [
      ['s', 'sss'],
      ['is', 'iss'],
      ['ter', 'ter'],
    ],
  }),
  word({
    id: 'baby',
    display: 'Baby',
    chinese: '嬰兒',
    ...family,
    phonics: [
      ['b', 'buh'],
      ['a', 'ay'],
      ['by', 'bee'],
    ],
  }),
  word({
    id: 'grandma',
    display: 'Grandma',
    chinese: '婆婆',
    ...family,
    phonics: [
      ['grand', 'grand'],
      ['ma', 'mah'],
    ],
  }),
  word({
    id: 'grandpa',
    display: 'Grandpa',
    chinese: '爺爺',
    ...family,
    phonics: [
      ['grand', 'grand'],
      ['pa', 'pah'],
    ],
  }),
  word({
    id: 'book',
    display: 'Book',
    chinese: '書',
    ...classroom,
    phonics: [
      ['b', 'buh'],
      ['oo', 'oo'],
      ['k', 'kuh'],
    ],
  }),
  word({
    id: 'pen',
    display: 'Pen',
    chinese: '筆',
    ...classroom,
    phonics: [
      ['p', 'puh'],
      ['e', 'eh'],
      ['n', 'nnn'],
    ],
  }),
  word({
    id: 'pencil',
    display: 'Pencil',
    chinese: '鉛筆',
    ...classroom,
    phonics: [
      ['pen', 'pen'],
      ['cil', 'sil'],
    ],
  }),
  word({
    id: 'desk',
    display: 'Desk',
    chinese: '書枱',
    ...classroom,
    phonics: [
      ['d', 'duh'],
      ['esk', 'esk'],
    ],
  }),
  word({
    id: 'chair',
    display: 'Chair',
    chinese: '椅子',
    ...classroom,
    phonics: [
      ['ch', 'ch'],
      ['air', 'air'],
    ],
  }),
  word({
    id: 'bag',
    display: 'Bag',
    chinese: '書包',
    ...classroom,
    phonics: [
      ['b', 'buh'],
      ['a', 'a'],
      ['g', 'guh'],
    ],
  }),
  word({
    id: 'ruler',
    display: 'Ruler',
    chinese: '間尺',
    ...classroom,
    phonics: [
      ['ru', 'roo'],
      ['ler', 'ler'],
    ],
  }),
  word({
    id: 'eraser',
    display: 'Eraser',
    chinese: '膠擦',
    ...classroom,
    phonics: [
      ['e', 'ih'],
      ['ra', 'ray'],
      ['ser', 'ser'],
    ],
  }),
];
