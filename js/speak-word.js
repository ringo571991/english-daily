// Optional pronunciation lookup with the iPad's built-in voice.
// Off by default; a parent turns it on in the Parent Corner. Used only on Look & Say.
import { h } from './dom-helpers.js';
import { loadProgress } from './progress-storage.js';

function canSpeak() {
  return 'speechSynthesis' in window && loadProgress().settings.ttsEnabled;
}

function speak(text) {
  window.speechSynthesis.cancel();
  const utterance = new SpeechSynthesisUtterance(text);
  const voices = window.speechSynthesis.getVoices();
  const voice = voices.find((v) => v.lang === 'en-GB') || voices.find((v) => v.lang.startsWith('en'));
  if (voice) utterance.voice = voice;
  utterance.lang = voice?.lang || 'en-GB';
  utterance.rate = 0.8;
  window.speechSynthesis.speak(utterance);
}

// Returns a small 🔊 button, or null when the parent has not enabled it.
export function speakButton(text) {
  if (!canSpeak()) return null;
  return h('button', {
    class: 'speak-button',
    'aria-label': `Nghe cách đọc: ${text}`,
    onclick: (event) => { event.stopPropagation(); speak(text); },
  }, '🔊');
}
