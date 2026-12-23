// Short sounds made by the browser itself (no audio files, no voices): a soft pop on every
// tap, a rising chime when the child gets it right, a little fanfare at the end of a round.
import { loadProgress } from './progress-storage.js';

// Each note: [frequency in Hz, start in seconds, length in seconds, volume 0–1]
const SOUNDS = {
  tap: [[620, 0, 0.07, 0.12]],
  correct: [[659, 0, 0.16, 0.22], [880, 0.1, 0.3, 0.22]],
  tryAgain: [[330, 0, 0.14, 0.14], [277, 0.12, 0.2, 0.14]],
  cheer: [[523, 0, 0.18, 0.2], [659, 0.12, 0.18, 0.2], [784, 0.24, 0.18, 0.2], [1047, 0.36, 0.55, 0.24]],
};

const LONGEST_WAIT_MS = 6000;

let context = null;

function play(name) {
  if (!loadProgress().settings.soundEffects) return;
  try {
    context = context || new (window.AudioContext || window.webkitAudioContext)();
    // Safari pauses the context at first, and again after a call or a recording.
    if (context.state !== 'running') context.resume().catch(() => {});
    for (const note of SOUNDS[name]) playNote(...note);
  } catch (err) {
    console.warn('Không phát được hiệu ứng âm thanh.', err);
  }
}

function playNote(frequency, delay, length, volume) {
  const start = context.currentTime + delay;
  const tone = context.createOscillator();
  const loudness = context.createGain();
  tone.type = 'triangle';
  tone.frequency.value = frequency;
  loudness.gain.setValueAtTime(0.0001, start);
  loudness.gain.exponentialRampToValueAtTime(volume, start + 0.01);
  loudness.gain.exponentialRampToValueAtTime(0.0001, start + length);
  tone.connect(loudness).connect(context.destination);
  tone.start(start);
  tone.stop(start + length + 0.02);
}

export const playCorrect = () => play('correct');
export const playTryAgain = () => play('tryAgain');

// The fanfare waits for the word being read aloud, so the child hears both clearly.
export function playCheer(waited = 0) {
  const voice = window.speechSynthesis;
  if ((voice?.speaking || voice?.pending) && waited < LONGEST_WAIT_MS) {
    setTimeout(() => playCheer(waited + 150), 150);
  } else {
    play('cheer');
  }
}

// pointerup, not pointerdown: scrolling stays silent and Safari allows sound at this moment.
export function startTapSounds() {
  document.addEventListener('pointerup', () => play('tap'), { capture: true, passive: true });
}
