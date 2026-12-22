// Family-password gate shared by the Movers and Stories rooms: opens with the key saved on
// this iPad, asks for the password when there is none, then hands over to showContent.
import { h } from '../dom-helpers.js';
import { openWithSavedKey, openWithPassword, loadErrorText, lockAgain } from '../private-lessons.js';

// showContent(index) returns (or resolves to) the nodes to show. Returns a cleanup function.
export function mountFamilyLock(body, { showContent, emptyNote }) {
  let disposed = false;

  async function open() {
    try {
      const result = await openWithSavedKey();
      if (disposed) return;
      if (result.state === 'locked') { showPasswordForm(); return; }
      const content = result.state === 'open' ? await showContent(result.index) : null;
      if (disposed) return;
      body.replaceChildren(
        ...(content || [h('p', { class: 'movers-note' }, emptyNote)]),
        ...(result.state === 'open' ? [h('button', { class: 'btn btn-soft btn-small', onclick: relock }, '🔒 Khoá lại')] : []));
    } catch (err) {
      console.warn(err);
      if (!disposed) showLoadError(err);
    }
  }

  function showLoadError(err) {
    body.replaceChildren(
      h('p', { class: 'movers-note' }, loadErrorText(err)),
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

  body.replaceChildren(h('p', { class: 'movers-note' }, 'Đang mở…'));
  open();
  return () => { disposed = true; };
}
