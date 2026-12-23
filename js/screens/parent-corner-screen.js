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

function renderProgressCard(progress) {
  const rows = availableTopics().map((topic) => {
    const record = progress.topics[topic.number] || {};
    const missed = Object.entries(record.missedWords || {})
      .sort((a, b) => b[1] - a[1])
      .slice(0, TOP_MISSED_WORDS)
      .map(([word, count]) => `${word} (${count})`)
      .join(', ');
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
  const ttsToggle = h('input', {
    type: 'checkbox',
    id: 'tts-toggle',
    checked: progress.settings.ttsEnabled,
    disabled: !ttsSupported,
    onchange: () => updateSettings({ ttsEnabled: ttsToggle.checked }),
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
    h('label', { class: 'field-check', for: 'tts-toggle' }, ttsToggle,
      ' Hiện nút 🔊 đọc từ ở bước Look & Say (giọng đọc của máy)'),
    h('p', { class: 'field-note' }, ttsSupported
      ? 'Mặc định tắt. Riêng bước Ask & Answer luôn có nút 🔊 Nghe câu hỏi, chỉ đọc khi bấm.'
      : 'Trình duyệt này không có giọng đọc.'),
    h('p', { class: 'field-note' },
      '💾 Nên mở trang từ biểu tượng trên Màn hình chính (Safari → Chia sẻ → Thêm vào MH chính). '
      + 'Mở trong tab Safari thường, nếu lâu không dùng Safari có thể tự xoá tiến độ và bản ghi âm.'));
}
