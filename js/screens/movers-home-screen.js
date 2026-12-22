// Movers speaking room: asks for the family password once, then lists the weeks.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { openWithSavedKey, openWithPassword, lockAgain } from '../private-lessons.js';

const DEFAULT_PARTS = 3; // for vaults locked before the part count was stored

export function renderMoversHome(app) {
  let disposed = false;
  const body = h('div', { class: 'movers-home' }, h('p', { class: 'movers-note' }, 'Đang mở…'));
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '🎓 Movers Speaking')),
    body);

  async function open() {
    try {
      const result = await openWithSavedKey();
      if (disposed) return;
      if (result.state === 'open') showWeeks(result.index);
      else if (result.state === 'locked') showPasswordForm();
      else body.replaceChildren(h('p', { class: 'movers-note' }, 'Chưa có bài Movers nào trên trang.'));
    } catch (err) {
      console.warn(err);
      if (!disposed) showLoadError();
    }
  }

  function showLoadError() {
    body.replaceChildren(
      h('p', { class: 'movers-note' }, 'Chưa tải được bài. Kiểm tra mạng rồi thử lại nhé.'),
      h('button', { class: 'btn', onclick: open }, '🔁 Thử lại'));
  }

  function showPasswordForm() {
    const input = h('input', {
      type: 'password', autocomplete: 'current-password', autocapitalize: 'off',
      autocorrect: 'off', spellcheck: 'false', 'aria-label': 'Mật khẩu',
    });
    const status = h('p', { class: 'record-status', role: 'status' });
    const submit = h('button', { class: 'btn btn-good', type: 'submit' }, '🔓 Mở');
    const show = h('input', {
      type: 'checkbox', onchange: () => { input.type = show.checked ? 'text' : 'password'; },
    });

    async function unlock(event) {
      event.preventDefault();
      if (!input.value) return;
      submit.disabled = true;
      status.textContent = 'Đang mở khoá…';
      try {
        if (await openWithPassword(input.value)) {
          if (!disposed) open();
          return;
        }
        status.textContent = 'Mật khẩu chưa đúng. Bố mẹ gõ lại nhé.';
      } catch (err) {
        console.warn(err);
        status.textContent = 'Chưa tải được bài. Kiểm tra mạng rồi thử lại nhé.';
      }
      submit.disabled = false;
    }

    body.replaceChildren(h('form', { class: 'parent-card movers-lock', onsubmit: unlock },
      h('h2', {}, '🔒 Nhờ bố mẹ mở khoá'),
      h('label', { class: 'field' }, h('span', {}, 'Mật khẩu gia đình'), input),
      h('label', { class: 'field-check' }, show, ' Hiện mật khẩu'),
      status,
      submit,
      h('p', { class: 'field-note' }, 'Chỉ cần nhập một lần trên iPad này. Nhớ chuyển sang bàn phím tiếng Anh khi gõ.')));
  }

  function showWeeks(index) {
    const done = loadProgress().movers;
    body.replaceChildren(
      h('ol', { class: 'movers-weeks' }, index.map(({ week, title, parts = DEFAULT_PARTS }) => {
        const finished = Array.from({ length: parts }, (_, i) => Boolean(done[`${week}-${i + 1}`]));
        return h('li', {}, h('a', { class: 'movers-week', href: `#/movers/${week}/1` },
          h('strong', {}, `Week ${week}`),
          h('span', {}, title),
          h('span', { class: 'movers-stars', 'aria-label': `Xong ${finished.filter(Boolean).length} phần` },
            finished.map((ok) => (ok ? '⭐' : '☆')).join(' '))));
      })),
      h('button', { class: 'btn btn-soft btn-small', onclick: relock }, '🔒 Khoá lại'));
  }

  async function relock() {
    if (!window.confirm('Khoá lại? Lần sau phải nhập mật khẩu mới mở được.')) return;
    try {
      await lockAgain();
    } catch (err) {
      console.warn(err);
      window.alert('Chưa khoá lại được. Đóng trang, mở lại rồi thử lần nữa nhé.');
    }
    if (!disposed) open();
  }

  open();
  return () => { disposed = true; };
}
