// Progress, stickers, study days and settings, kept in localStorage on this iPad only.
import { todayKey } from './dom-helpers.js';

const STORAGE_KEY = 'efdl-progress-v1';
const STREAK_GOAL_DAYS = 7;
const STREAK_STICKER = '🏆';

function defaults() {
  return {
    settings: { childName: '', readAloud: true, soundEffects: true },
    topics: {},      // { [topicNumber]: { stars, completions, lastDone, missedWords: { word: count } } }
    stickers: [],    // [{ id, emoji, x, y }]  x/y are % on the sticker page, null = not placed yet
    studyDays: [],   // ['2026-12-21', ...]
    movers: {},      // { '<week>-<part>': times finished }
    stories: {},     // { '<month>-<day>': times finished }
    units: {},       // { [unit]: { steps: ['words', ...], stars, score, completions, lastDone, missedWords } }
    words: {},       // word bank: { [word]: true = known, false = missed in the last quiz }
    grammar: {},     // grammar bank: { [topic]: true } once its game was finished
  };
}

export function loadProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return defaults();
    const saved = JSON.parse(raw);
    const base = defaults();
    return { ...base, ...saved, settings: { ...base.settings, ...saved.settings } };
  } catch (err) {
    console.warn('Không đọc được tiến độ, dùng dữ liệu trống.', err);
    return defaults();
  }
}

function saveProgress(progress) {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(progress));
    return true;
  } catch (err) {
    console.warn('Không lưu được tiến độ.', err);
    return false;
  }
}

// Asks Safari not to clear this site's data when it goes unused for a while.
// The Home Screen app is already exempt; this helps when opened in a normal tab.
export function requestPersistentStorage() {
  navigator.storage?.persist?.().catch(() => {});
}

export function updateSettings(patch) {
  const progress = loadProgress();
  progress.settings = { ...progress.settings, ...patch };
  saveProgress(progress);
}

// `room` is 'topics' or 'units'.
export function recordMissedWord(topicNumber, word, room = 'topics') {
  const progress = loadProgress();
  const topic = progress[room][topicNumber] || {};
  const missed = topic.missedWords || {};
  missed[word] = (missed[word] || 0) + 1;
  progress[room][topicNumber] = { ...topic, missedWords: missed };
  saveProgress(progress);
}

// Counts consecutive study days ending today (or yesterday, so the streak survives until bedtime).
export function currentStreak(progress = loadProgress()) {
  const days = new Set(progress.studyDays);
  const cursor = new Date();
  if (!days.has(todayKey(cursor))) cursor.setDate(cursor.getDate() - 1);
  let count = 0;
  while (days.has(todayKey(cursor))) {
    count += 1;
    cursor.setDate(cursor.getDate() - 1);
  }
  return count;
}

// Only the first lesson of a day can extend the streak, so the bonus sticker is never duplicated.
// Returns true when today earns the bonus sticker.
function markStudyDay(progress, today) {
  if (progress.studyDays.includes(today)) return false;
  progress.studyDays.push(today);
  const streak = currentStreak(progress);
  if (streak === 0 || streak % STREAK_GOAL_DAYS !== 0) return false;
  progress.stickers.push({ id: `streak-${today}`, emoji: STREAK_STICKER, x: null, y: null });
  return true;
}

// `room` is 'movers' (id '<week>-<part>') or 'stories' (id '<month>-<day>').
export function completePrivateLesson(room, id) {
  const progress = loadProgress();
  progress[room][id] = (progress[room][id] || 0) + 1;
  const streakSticker = markStudyDay(progress, todayKey());
  saveProgress(progress);
  return { streakSticker };
}

// `asked` and `missed` are the words of one word-bank quiz.
export function recordWordQuiz(asked, missed) {
  const progress = loadProgress();
  for (const word of asked) progress.words[word] = !missed.includes(word);
  markStudyDay(progress, todayKey());
  saveProgress(progress);
}

export function completeGrammar(key) {
  const progress = loadProgress();
  progress.grammar[key] = true;
  markStudyDay(progress, todayKey());
  saveProgress(progress);
}

// Remembers a finished step, so a unit can be spread over several days.
export function markUnitStep(unit, step) {
  const progress = loadProgress();
  const record = progress.units[unit] || {};
  if (record.steps?.includes(step)) return;
  progress.units[unit] = { ...record, steps: [...(record.steps || []), step] };
  saveProgress(progress);
}

// `score` is text such as '10/12', shown in the Parent Corner.
export function completeUnit(unit, stars, score, stickerEmoji) {
  const progress = loadProgress();
  const today = todayKey();
  const record = progress.units[unit] || {};
  progress.units[unit] = {
    ...record,
    stars: Math.max(record.stars || 0, stars),
    score,
    completions: (record.completions || 0) + 1,
    lastDone: today,
  };
  const stickerId = `unit-${unit}`;
  const newSticker = !progress.stickers.some((s) => s.id === stickerId);
  if (newSticker) progress.stickers.push({ id: stickerId, emoji: stickerEmoji, x: null, y: null });
  const streakSticker = markStudyDay(progress, today);
  return { newSticker, streakSticker, saved: saveProgress(progress) };
}

export function completeTopic(topicNumber, stars, stickerEmoji) {
  const progress = loadProgress();
  const today = todayKey();
  const previous = progress.topics[topicNumber] || {};
  progress.topics[topicNumber] = {
    ...previous,
    stars: Math.max(previous.stars || 0, stars),
    completions: (previous.completions || 0) + 1,
    lastDone: today,
  };

  const result = { newTopicSticker: false, streakSticker: false, streak: 0 };
  const topicStickerId = `topic-${topicNumber}`;
  if (!progress.stickers.some((s) => s.id === topicStickerId)) {
    progress.stickers.push({ id: topicStickerId, emoji: stickerEmoji, x: null, y: null });
    result.newTopicSticker = true;
  }

  result.streakSticker = markStudyDay(progress, today);
  result.streak = currentStreak(progress);
  result.saved = saveProgress(progress);
  return result;
}

export function placeSticker(stickerId, x, y) {
  const progress = loadProgress();
  const sticker = progress.stickers.find((s) => s.id === stickerId);
  if (!sticker) return;
  sticker.x = Math.round(x * 10) / 10;
  sticker.y = Math.round(y * 10) / 10;
  saveProgress(progress);
}
