// Sticker book: tap a sticker in the tray, then tap the page to stick it there.
// Tapping a placed sticker picks it up again so it can be moved.
import { h, navigate } from '../dom-helpers.js';
import { loadProgress, placeSticker } from '../progress-storage.js';

const clampPercent = (value) => Math.min(Math.max(value, 4), 96);

export function renderStickerBook(app) {
  let selectedId = null;
  const tray = h('div', { class: 'sticker-tray' });
  const page = h('div', { class: 'sticker-page', onclick: placeSelected });

  app.append(h('div', { class: 'sticker-screen' },
    h('header', { class: 'simple-header' },
      h('button', { class: 'btn btn-soft btn-icon', 'aria-label': 'Về trang chủ', onclick: () => navigate('#/') }, '🏠'),
      h('h1', {}, '📒 My Sticker Book')),
    h('p', { class: 'sticker-help' }, 'Chạm vào hình dán, rồi chạm vào trang để dán. Chạm vào hình đã dán để dời chỗ.'),
    tray,
    page));
  draw();

  function draw() {
    const { stickers } = loadProgress();
    const loose = stickers.filter((s) => s.x == null);
    const emptyText = stickers.length ? 'Dán hết rồi! 🎉' : 'Học xong một bài để nhận hình dán đầu tiên!';
    tray.replaceChildren(...(loose.length
      ? loose.map((s) => h('button', {
        class: `tray-sticker ${s.id === selectedId ? 'is-selected' : ''}`,
        onclick: () => select(s.id),
      }, s.emoji))
      : [h('span', { class: 'tray-empty' }, emptyText)]));

    page.replaceChildren(...stickers.filter((s) => s.x != null).map((s) => h('button', {
      class: `placed-sticker ${s.id === selectedId ? 'is-selected' : ''}`,
      style: { left: `${s.x}%`, top: `${s.y}%` },
      onclick: (event) => { event.stopPropagation(); select(s.id); },
    }, s.emoji)));
    page.classList.toggle('is-placing', Boolean(selectedId));
  }

  function select(id) {
    selectedId = selectedId === id ? null : id;
    draw();
  }

  function placeSelected(event) {
    if (!selectedId) return;
    const rect = page.getBoundingClientRect();
    const x = clampPercent(((event.clientX - rect.left) / rect.width) * 100);
    const y = clampPercent(((event.clientY - rect.top) / rect.height) * 100);
    placeSticker(selectedId, x, y);
    selectedId = null;
    draw();
  }
}
