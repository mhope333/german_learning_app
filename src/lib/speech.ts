let germanVoice: SpeechSynthesisVoice | null | undefined;

export const canSpeak = () => typeof window !== 'undefined' && 'speechSynthesis' in window;

function findVoice(): SpeechSynthesisVoice | null {
  if (germanVoice !== undefined && germanVoice !== null) return germanVoice;
  const voices = window.speechSynthesis.getVoices();
  germanVoice = voices.find((v) => v.lang === 'de-DE') ?? voices.find((v) => v.lang.startsWith('de')) ?? null;
  return germanVoice;
}

/** Read German text aloud with the browser's built-in voice (offline, nothing leaves the device). */
export function speak(text: string) {
  if (!canSpeak()) return;
  const u = new SpeechSynthesisUtterance(text.replace(/\(pl\.\)|…|___/g, ''));
  u.lang = 'de-DE';
  u.rate = 0.9;
  const voice = findVoice();
  if (voice) u.voice = voice;
  window.speechSynthesis.cancel();
  window.speechSynthesis.speak(u);
}
