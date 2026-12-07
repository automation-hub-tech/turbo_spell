import type { Dessert } from '../types';

export const SEED_DESSERTS: Dessert[] = [
  { id: 'ice-cream', nameZh: '冰淇淋', nameEn: 'Ice Cream', price: 10, icon: 'ice-cream' },
  { id: 'pudding', nameZh: '布丁', nameEn: 'Pudding', price: 8, icon: 'pudding' },
  { id: 'cookie', nameZh: '曲奇餅', nameEn: 'Cookie', price: 6, icon: 'cookie' },
  { id: 'jelly', nameZh: '水果啫喱', nameEn: 'Fruit Jelly', price: 5, icon: 'jelly' },
];

export const DESSERT_ICONS = ['ice-cream', 'pudding', 'cookie', 'jelly', 'treat'] as const;
