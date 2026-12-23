// Parent Corner: progress per topic, words the child often misses, recordings and settings.
import { h, navigate } from '../dom-helpers.js';
import { availableTopics } from '../topics/topics-content-index.js';
import { loadProgress, currentStreak, updateSettings } from '../progress-storage.js';
import { mountRecordingsSection } from './parent-recordings-section.js';

const TOP_MISSED_WORDS = 3;

export function renderParentCorner(app) {
  const progress = loadProgress();
  const recordings = h('section', { class: 'parent-card parent-recordings' });

  app.append(h('div', { class: 'parent-screen' },
    h('header', { class: 'simple-header' },
      h('button', { class: 'btn btn-soft btn-icon', 'aria-label': 'Về trang chủ', onclick: () => navigate('#/') }, '🏠'),
      h('h1', {}, '👨‍👩‍👧 Góc bố mẹ')),
    h('div', { class: 'parent-grid' }, renderProgressCard(progress), renderSettingsCard(progress)),
    recordings));

  return mountRecordingsSection(recordings);
}

function mostMissedWords(record) {
  return Object.entries(record.missedWords || {})
    .sort((a, b) => b[1] - a[1])
    .slice(0, TOP_MISSED_WORDS)
    .map(([word, count]) => `${word} (${count})`)
    .join(', ');
}

// Only the Movers units the child has started; titles stay in the locked files.
function renderUnitsTable(units) {
  const started = Object.entries(units);
  if (!started.length) return null;
  return [
    h('h2', {}, '🎓 Movers'),
    h('table', { class: 'progress-table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Bài'), h('th', {}, 'Sao cao nhất'), h('th', {}, 'Điểm gần nhất'), h('th', {}, 'Từ hay quên'))),
      h('tbody', {}, started.map(([unit, record]) => h('tr', {},
        h('td', {}, `Unit ${unit}`),
        h('td', {}, record.stars ? '⭐'.repeat(record.stars) : '—'),
        h('td', {}, record.score || '—'),
        h('td', { class: 'missed-words' }, mostMissedWords(record) || '—'))))),
  ];
}

function renderProgressCard(progress) {
  const rows = availableTopics().map((topic) => {
    const record = progress.topics[topic.number] || {};
    const missed = mostMissedWords(record);
    return h('tr', {},
      h('td', {}, `${topic.icon} ${topic.title}`),
      h('td', {}, record.stars ? '⭐'.repeat(record.stars) : '—'),
      h('td', {}, record.completions || 0),
      h('td', { class: 'missed-words' }, missed || '—'));
  });

  return h('section', { class: 'parent-card' },
    h('h2', {}, '📈 Tiến độ'),
    h('p', { class: 'parent-summary' },
      `🔥 ${currentStreak(progress)} ngày liên tiếp · 📅 ${progress.studyDays.length} ngày đã học · 📒 ${progress.stickers.length} hình dán`),
    renderUnitsTable(progress.units),
    h('table', { class: 'progress-table' },
      h('thead', {}, h('tr', {}, h('th', {}, 'Chủ đề'), h('th', {}, 'Sao cao nhất'), h('th', {}, 'Số lần học'), h('th', {}, 'Từ hay quên'))),
      h('tbody', {}, rows)));
}

function renderSettingsCard(progress) {
  const nameInput = h('input', {
    type: 'text',
    maxlength: '30',
    value: progress.settings.childName,
    placeholder: 'Tên bé (hiện ở trang chủ)',
    onchange: () => updateSettings({ childName: nameInput.value.trim() }),
  });
  const ttsSupported = 'speechSynthesis' in window;
  const readToggle = h('input', {
    type: 'checkbox',
    id: 'read-toggle',
    checked: progress.settings.readAloud,
    disabled: !ttsSupported,
    onchange: () => updateSettings({ readAloud: readToggle.checked }),
  });

  const soundToggle = h('input', {
    type: 'checkbox',
    id: 'sound-toggle',
    checked: progress.settings.soundEffects,
    onchange: () => updateSettings({ soundEffects: soundToggle.checked }),
  });

  return h('section', { class: 'parent-card' },
    h('h2', {}, '⚙️ Cài đặt'),
    h('label', { class: 'field' }, h('span', {}, 'Tên bé'), nameInput),
    h('label', { class: 'field-check', for: 'sound-toggle' }, soundToggle,
      ' Hiệu ứng âm thanh khi chạm và khi bé nói đúng'),
    h('label', { class: 'field-check', for: 'read-toggle' }, readToggle,
      ' Tự động đọc từ ở Look & Say, trò Match, trò xếp bước và câu trả lời đúng ở bài Movers (giọng đọc của máy)'),
    h('p', { class: 'field-note' }, ttsSupported
      ? 'Bước Ask & Answer không tự đọc, chỉ đọc khi bấm 🔊 Nghe câu hỏi.'
      : 'Trình duyệt này không có giọng đọc.'),
    h('p', { class: 'field-note' },
      '💾 Nên mở trang từ biểu tượng trên Màn hình chính (Safari → Chia sẻ → Thêm vào MH chính). '
      + 'Mở trong tab Safari thường, nếu lâu không dùng Safari có thể tự xoá tiến độ và bản ghi âm.'));
}
