export type SpeechPart = {
  text: string;
  lang: string;
  rate?: number;
  pitch?: number;
  onStart?: () => void;
};

/**
 * Alphabet names for one letter, a to z. A lone "H" must not come out as "capital H".
 * A is the name ay. The short sound ah belongs to phonics, not to these names.
 */
const LETTER_NAMES: Record<string, string> = {
  a: 'ay',
  b: 'bee',
  c: 'see',
  d: 'dee',
  e: 'ee',
  f: 'eff',
  g: 'jee',
  h: 'aitch',
  i: 'eye',
  j: 'jay',
  k: 'kay',
  l: 'ell',
  m: 'em',
  n: 'en',
  o: 'oh',
  p: 'pee',
  q: 'cue',
  r: 'ar',
  s: 'ess',
  t: 'tee',
  u: 'you',
  v: 'vee',
  w: 'double you',
  x: 'ex',
  y: 'why',
  z: 'zee',
};

export function letterName(letter: string): string {
  return LETTER_NAMES[letter.toLowerCase()] ?? letter.toLowerCase();
}

/**
 * Short a is the default. Long a ("ay") is kept only when this chunk was
 * stored that way because the word itself uses it, as in baby.
 */
export const SHORT_A_SOUND = 'ah';
export const LONG_A_SOUND = 'ay';

export function phonicsVoice(grapheme: string, speak: string): string {
  if (grapheme.trim().toLowerCase() !== 'a') return speak;
  return speak.trim().toLowerCase() === LONG_A_SOUND ? LONG_A_SOUND : SHORT_A_SOUND;
}

/** The word as the child sees it, without a plural note such as "Foot / Feet". */
export function spokenWord(display: string, english: string): string {
  const shown = display.split('/')[0]?.trim();
  return shown || english;
}

/** One cheerful Hong Kong voice speaks the Cantonese and the English. */
export const CANTONESE_LANG = 'zh-HK';
export const CANTONESE_RATE = 1.02;
export const CANTONESE_PITCH = 1.16;

export function cantonese(text: string, onStart?: () => void): SpeechPart {
  return {
    text,
    lang: CANTONESE_LANG,
    rate: CANTONESE_RATE,
    pitch: CANTONESE_PITCH,
    onStart,
  };
}

/** One short phrase per utterance, so a long line does not come out stiff. */
export function cantoneseBits(text: string): SpeechPart[] {
  const bits = text
    .split(/[，。！？、]+/)
    .map((part) => part.trim())
    .filter((part) => part.length > 0);
  const phrases = bits.length > 0 ? bits : [text.trim()].filter((part) => part.length > 0);
  return phrases.map((bit) => cantonese(bit));
}

/** Split a line into Cantonese phrases and English words. One voice says both. */
export function mixedSpeech(text: string): SpeechPart[] {
  const parts: SpeechPart[] = [];
  const pattern = /[A-Za-z]+/g;
  let last = 0;
  for (let match = pattern.exec(text); match; match = pattern.exec(text)) {
    const before = text.slice(last, match.index);
    if (before.trim()) parts.push(...cantoneseBits(before));
    parts.push({ text: match[0], lang: 'en-US', rate: 0.82 });
    last = match.index + match[0].length;
  }
  const after = text.slice(last);
  if (after.trim()) parts.push(...cantoneseBits(after));
  if (parts.length === 0 && text.trim()) parts.push(...cantoneseBits(text));
  return parts;
}

let generation = 0;

function voiceLang(voice: SpeechSynthesisVoice): string {
  return voice.lang.toLowerCase().replaceAll('_', '-');
}

function isMandarinVoice(voice: SpeechSynthesisVoice): boolean {
  const lang = voiceLang(voice);
  const name = voice.name.toLowerCase();
  return (
    lang.startsWith('zh-cn') ||
    lang.startsWith('zh-tw') ||
    lang.includes('cmn') ||
    /mandarin|putonghua|ting-ting|tingting|meijia|國語|普通话|普通話/.test(name)
  );
}

function isCantoneseVoice(voice: SpeechSynthesisVoice): boolean {
  if (isMandarinVoice(voice)) return false;
  const lang = voiceLang(voice);
  const name = voice.name.toLowerCase();
  return (
    lang === 'zh-hk' ||
    lang.startsWith('zh-hk-') ||
    lang.includes('yue') ||
    /cantonese|hong kong|guangdong|廣東話|廣東|粵語|粵/.test(name)
  );
}

/** Cheerful Hong Kong first: Sinji, then Tracy, then any other zh-HK voice. */
function cantoneseScore(voice: SpeechSynthesisVoice): number {
  const name = voice.name.toLowerCase();
  const lang = voiceLang(voice);
  let score = 0;
  if (/sinji|sin-ji|sin ji/.test(name)) score += 80;
  if (/tracy/.test(name)) score += 60;
  if (/google/.test(name) && (lang.startsWith('zh-hk') || /粵|粤|cantonese|hong kong|yue/.test(name))) {
    score += 40;
  }
  if (/child|kid|girl|female|女/.test(name)) score += 25;
  if (/danny|male|男/.test(name)) score -= 20;
  if (voice.localService) score += 3;
  return score;
}

function bestVoice(voices: SpeechSynthesisVoice[]): SpeechSynthesisVoice | null {
  return voices.slice().sort((a, b) => cantoneseScore(b) - cantoneseScore(a))[0] ?? null;
}

/**
 * One voice for the whole sentence. A zh-HK voice can say the Chinese and
 * the English words, so the app does not switch to a different English voice.
 */
function pickSharedVoice(): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  const cantonese = voices.filter(isCantoneseVoice);
  if (cantonese.length > 0) return bestVoice(cantonese);
  const other = voices.filter((voice) => !isMandarinVoice(voice));
  return bestVoice(other.length > 0 ? other : voices);
}

export function prepareVoices(): void {
  if (typeof window === 'undefined' || !window.speechSynthesis) return;
  window.speechSynthesis.getVoices();
  window.speechSynthesis.addEventListener('voiceschanged', () => {
    window.speechSynthesis.getVoices();
  });
}

export function stopSpeech(): void {
  generation += 1;
  try {
    window.speechSynthesis?.cancel();
  } catch {
    /* Some engines throw if nothing is queued. */
  }
}

function playTimed(parts: SpeechPart[], onDone?: () => void): void {
  let delay = 0;
  parts.forEach((part) => {
    window.setTimeout(() => part.onStart?.(), delay);
    delay += Math.max(560, part.text.length * 140);
  });
  window.setTimeout(() => onDone?.(), delay + 180);
}

/**
 * Must be called from a click or tap. The utterances are queued
 * synchronously so iPad keeps the user-gesture unlock. Chunk highlights
 * follow utterance start events, with a timed fallback if the engine
 * never starts (common in headless browsers).
 */
export function speakSequence(parts: SpeechPart[], onDone?: () => void): void {
  const spoken = parts.filter((part) => part.text.trim().length > 0);
  if (spoken.length === 0) {
    onDone?.();
    return;
  }
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) {
    playTimed(spoken, onDone);
    return;
  }

  const token = ++generation;
  const synth = window.speechSynthesis;
  try {
    synth.cancel();
  } catch {
    /* ignore */
  }

  let finished = false;
  let heardStart = false;
  const finish = () => {
    if (finished || token !== generation) return;
    finished = true;
    onDone?.();
  };

  try {
    const voice = pickSharedVoice();
    spoken.forEach((part, index) => {
      const utterance = new SpeechSynthesisUtterance(part.text);
      utterance.lang = voice?.lang || CANTONESE_LANG;
      utterance.rate = part.rate ?? CANTONESE_RATE;
      utterance.pitch = part.pitch ?? CANTONESE_PITCH;
      utterance.volume = 1;
      if (voice) utterance.voice = voice;
      utterance.onstart = () => {
        if (token !== generation) return;
        heardStart = true;
        part.onStart?.();
      };
      if (index === spoken.length - 1) {
        utterance.onend = () => finish();
        utterance.onerror = () => finish();
      }
      synth.speak(utterance);
    });
    if (synth.paused) synth.resume();
  } catch {
    playTimed(spoken, onDone);
    return;
  }

  window.setTimeout(() => {
    if (token !== generation || heardStart) return;
    let delay = 0;
    spoken.forEach((part) => {
      const at = delay;
      window.setTimeout(() => {
        if (token !== generation || heardStart) return;
        part.onStart?.();
      }, at);
      delay += Math.max(560, part.text.length * 130);
    });
    window.setTimeout(() => {
      if (token !== generation || heardStart) return;
      finish();
    }, delay + 160);
  }, 700);

  const safety = spoken.reduce((sum, part) => sum + Math.max(900, part.text.length * 240), 3500);
  window.setTimeout(() => finish(), safety);
}
