// Reads words, steps and questions aloud with the device's built-in voice: when 🔊 is tapped,
// and on its own in Look & Say and the games unless a parent turns that off.
import { h } from './dom-helpers.js';
import { loadProgress } from './progress-storage.js';

const SPEED = 0.8;
const NATURAL_VOICE = /natural|premium|enhanced|siri|google/i;

const synth = window.speechSynthesis;
synth?.getVoices(); // the list loads in the background; ask early so it is ready for the first tap
let current = null; // keeps the utterance alive, or Chrome may cut it off

// British voices first, and within each accent the most natural sounding one.
function pickVoice() {
  const english = synth.getVoices().filter((voice) => /^en\b/i.test(voice.lang));
  const score = (voice) => (/^en[-_]GB/i.test(voice.lang) ? 2 : 0) + (NATURAL_VOICE.test(voice.name) ? 1 : 0);
  return english.sort((a, b) => score(b) - score(a))[0];
}

function speak(text) {
  stopSpeaking();
  current = new SpeechSynthesisUtterance(text);
  const voice = pickVoice();
  if (voice) current.voice = voice;
  current.lang = voice?.lang || 'en-GB';
  current.rate = SPEED;
  synth.speak(current);
}

// Only cancels when something is playing: on some browsers a needless cancel swallows the next word.
export function stopSpeaking() {
  if (synth?.speaking || synth?.pending) synth.cancel();
}

export const readsAloud = () => Boolean(synth) && loadProgress().settings.readAloud;

// Call it straight from a tap: Safari only lets a page start speaking at that moment.
export function readAloud(text) {
  if (readsAloud()) speak(text);
}

// Returns a 🔊 button, or null when the browser has no voice.
export function speakButton(text, { className = 'speak-button', label = '🔊' } = {}) {
  if (!synth) return null;
  return h('button', {
    class: className,
    'aria-label': `Nghe cách đọc: ${text}`,
    onclick: (event) => { event.stopPropagation(); speak(text); },
  }, label);
}
