// Parent Corner · list of the child's recordings with playback and delete.
import { h } from '../dom-helpers.js';
import { getTopic } from '../topics/topics-content-index.js';
import { listRecordings, deleteRecording } from '../recording-storage.js';

const CLIPS_SHOWN = 30; // every clip on screen costs an audio player
const TITLE = '🎧 Bản ghi âm của bé';

// Daily lessons are saved under a topic number, Movers parts under 'movers-<week>-<part>',
// daily stories under 'story-<month>-<day>'.
function clipTitle(source) {
  const movers = String(source).match(/^movers-(\d+)-(\d+)$/);
  if (movers) return `🎓 Movers · Tuần ${movers[1]} · Part ${movers[2]}`;
  const story = String(source).match(/^story-(\d+)-(\d+)$/);
  if (story) return `📖 Truyện · Book ${story[1]}, story ${story[2]}`;
  const topic = getTopic(source);
  return topic ? `${topic.icon} ${topic.title}` : `Topic ${source}`;
}

// Fills the section and returns a cleanup that frees the audio object URLs.
export function mountRecordingsSection(section) {
  const objectUrls = [];
  let disposed = false;

  const freeUrls = () => {
    objectUrls.forEach((url) => URL.revokeObjectURL(url));
    objectUrls.length = 0;
  };

  async function load() {
    if (disposed) return;
    section.replaceChildren(h('h2', {}, TITLE), h('p', {}, 'Đang tải…'));
    try {
      const clips = (await listRecordings()).sort((a, b) => b.createdAt - a.createdAt);
      if (disposed) return;
      freeUrls();
      section.replaceChildren(
        h('h2', {}, TITLE),
        clips.length
          ? h('ul', { class: 'clip-list' }, clips.slice(0, CLIPS_SHOWN).map(renderClip))
          : h('p', {}, 'Chưa có bản ghi nào. Bé ghi âm ở bước "My Turn" hoặc trong phòng Movers và phòng Truyện.'),
        clips.length > CLIPS_SHOWN
          ? h('p', { class: 'field-note' }, `Đang hiện ${CLIPS_SHOWN} bản mới nhất trong ${clips.length} bản. Xoá bớt để thấy bản cũ hơn.`)
          : '');
    } catch (err) {
      console.warn(err);
      section.replaceChildren(h('h2', {}, TITLE), h('p', {}, 'Không đọc được bản ghi âm trên thiết bị này.'));
    }
  }

  function renderClip(clip) {
    const url = URL.createObjectURL(clip.blob);
    objectUrls.push(url);
    return h('li', { class: 'clip-row' },
      h('div', { class: 'clip-meta' },
        h('strong', {}, clipTitle(clip.topic)),
        h('span', {}, new Date(clip.createdAt).toLocaleString('vi-VN'))),
      h('audio', { controls: true, preload: 'none', src: url }),
      h('button', { class: 'btn btn-soft btn-small', onclick: () => remove(clip.id) }, '🗑️ Xoá'));
  }

  async function remove(id) {
    if (!window.confirm('Xoá bản ghi này? Xoá rồi không khôi phục được.')) return;
    try {
      await deleteRecording(id);
    } catch (err) {
      console.warn(err);
    }
    load();
  }

  load();
  return () => {
    disposed = true;
    freeUrls();
  };
}
