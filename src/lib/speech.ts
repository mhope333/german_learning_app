export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

// Chrome loads voices asynchronously and only starts when first asked, so ask at startup
// to have them ready by the first 🔊 tap.
if (canSpeak()) window.speechSynthesis.getVoices();

function findVoice(): SpeechSynthesisVoice | null {
  return window.speechSynthesis.getVoices().find((v) => v.localService && v.lang === 'de-DE') ?? null;
}

/** Requires an on-device German (Germany) voice; no remote or other-locale fallback. */
export function speak(text: string): boolean {
  if (!canSpeak()) return false;
  const voice = findVoice();
  if (!voice) return false;
  const u = new SpeechSynthesisUtterance(text.replace(/\(pl\.\)|…|___/g, ''));
  u.lang = 'de-DE';
  u.rate = 0.9;
  u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
  return true;
}
