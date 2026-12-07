export type SpeechPart = {
  text: string;
  lang: string;
  rate?: number;
  onStart?: () => void;
};

let generation = 0;

function pickVoice(lang: string): SpeechSynthesisVoice | null {
  const voices = window.speechSynthesis.getVoices();
  if (voices.length === 0) return null;
  const want = lang.toLowerCase();
  const exact = voices.find((voice) => voice.lang.toLowerCase() === want);
  if (exact) return exact;
  if (want.startsWith('zh')) {
    return (
      voices.find((voice) => /zh[-_]hk/i.test(voice.lang)) ??
      voices.find((voice) => /zh[-_]tw/i.test(voice.lang)) ??
      voices.find((voice) => voice.lang.toLowerCase().startsWith('zh')) ??
      null
    );
  }
  const prefix = want.split('-')[0] ?? want;
  return voices.find((voice) => voice.lang.toLowerCase().startsWith(prefix)) ?? null;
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
    spoken.forEach((part, index) => {
      const utterance = new SpeechSynthesisUtterance(part.text);
      utterance.lang = part.lang;
      const chinese = part.lang.toLowerCase().startsWith('zh');
      utterance.rate = part.rate ?? (chinese ? 0.92 : 0.8);
      utterance.pitch = chinese ? 1.02 : 1.06;
      utterance.volume = 1;
      const voice = pickVoice(part.lang);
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
