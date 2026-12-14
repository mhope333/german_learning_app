import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import { speak } from './speech';

function voice(lang: string, localService: boolean): SpeechSynthesisVoice {
  return { lang, localService, default: false, name: lang, voiceURI: lang };
}

const getVoices = vi.fn<() => SpeechSynthesisVoice[]>();
const cancel = vi.fn();
const speakUtterance = vi.fn<(utterance: SpeechSynthesisUtterance) => void>();

beforeEach(() => {
  vi.clearAllMocks();
  getVoices.mockReturnValue([]);
  vi.stubGlobal('window', { speechSynthesis: { getVoices, cancel, speak: speakUtterance } });
  vi.stubGlobal('SpeechSynthesisUtterance', class {
    text: string;
    constructor(text: string) {
      this.text = text;
    }
  });
});

afterEach(() => vi.unstubAllGlobals());

describe('speak', () => {
  it('prefers local de-DE over remote voices and other local German variants', () => {
    const local = voice('de-DE', true);
    getVoices.mockReturnValue([voice('de-DE', false), voice('de-AT', true), local]);

    expect(speak('Guten Tag')).toBe(true);
    expect(speakUtterance).toHaveBeenCalledOnce();
    expect(speakUtterance.mock.calls[0][0]).toMatchObject({ text: 'Guten Tag', voice: local });
  });

  it.each(['de-AT', 'de-CH', 'de', 'gsw-CH'])('does not substitute %s for a local de-DE voice', (lang) => {
    getVoices.mockReturnValue([voice('de-DE', false), voice(lang, true)]);

    expect(speak('Guten Tag')).toBe(false);
    expect(speakUtterance).not.toHaveBeenCalled();
    expect(cancel).not.toHaveBeenCalled();
  });

  it('does not fall back to remote German or local non-German voices', () => {
    getVoices.mockReturnValue([voice('de-DE', false), voice('en-GB', true)]);

    expect(speak('Guten Tag')).toBe(false);
    expect(speakUtterance).not.toHaveBeenCalled();
    expect(cancel).not.toHaveBeenCalled();
  });

  it('rechecks voices after they load or become unavailable', () => {
    expect(speak('Guten Tag')).toBe(false);
    getVoices.mockReturnValue([voice('de-DE', true)]);
    expect(speak('Guten Tag')).toBe(true);
    getVoices.mockReturnValue([]);
    expect(speak('Guten Tag')).toBe(false);
    expect(speakUtterance).toHaveBeenCalledOnce();
  });
});
