// Small DOM helpers shared by every screen. Building nodes with h() (never innerHTML)
// keeps user-typed text such as the child's name from being parsed as HTML.

import { playCheer, playTryAgain } from './sound-effects.js';

export function h(tag, props = {}, ...children) {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(props || {})) {
    if (value == null || value === false) continue;
    if (key.startsWith('on') && typeof value === 'function') {
      el.addEventListener(key.slice(2).toLowerCase(), value);
    } else if (key === 'class') {
      el.className = value;
    } else if (key === 'style' && typeof value === 'object') {
      Object.assign(el.style, value);
    } else {
      el.setAttribute(key, value === true ? '' : value);
    }
  }
  for (const child of children.flat(Infinity)) {
    if (child == null || child === false) continue;
    el.append(child instanceof Node ? child : document.createTextNode(String(child)));
  }
  return el;
}

export function shuffle(items) {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

// Local calendar day as YYYY-MM-DD (not UTC, so a late-evening lesson counts for today).
export function todayKey(date = new Date()) {
  const pad = (n) => String(n).padStart(2, '0');
  return `${date.getFullYear()}-${pad(date.getMonth() + 1)}-${pad(date.getDate())}`;
}

export function navigate(hash) {
  location.hash = hash;
}

export function doneBanner(message, onAgain, againLabel = '🔁 Làm lại') {
  playCheer();
  return h('div', { class: 'done-banner' },
    h('div', { class: 'done-emoji' }, '🎉'),
    h('p', { class: 'done-text' }, message),
    onAgain ? h('button', { class: 'btn btn-soft', onclick: onAgain }, againLabel) : null);
}

export function shakeElement(el) {
  playTryAgain();
  el.classList.remove('shake');
  void el.offsetWidth; // restart the CSS animation
  el.classList.add('shake');
}

// Turns "I am ___ years old." into text with an underlined blank for the child to fill.
export function frameWithBlanks(line) {
  const parts = line.split('___');
  return parts.flatMap((part, i) => (i < parts.length - 1 ? [part, h('span', { class: 'blank' })] : [part]));
}
