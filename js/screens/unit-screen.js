// One Movers unit: six steps, each with its own address (#/units/1/3), so Back works.
import { h, navigate } from '../dom-helpers.js';
import { loadProgress, markUnitStep } from '../progress-storage.js';
import { openWithSavedKey, loadPrivateLesson, loadUnitIndex, loadErrorText } from '../private-lessons.js';
import { UNIT_STEPS } from '../units/unit-steps-config.js';

let parentStripOpen = false; // remembered while the app stays open
let current = null; // the unit being studied, so moving between steps does not load it again

async function loadUnit(number) {
  const vault = await openWithSavedKey();
  if (vault.state !== 'open') return null;
  if (current?.unit === number) return current;
  const groups = await loadUnitIndex();
  const entry = groups?.flatMap((group) => group.units).find((unit) => unit.unit === number && unit.name);
  if (!entry) return null;
  current = await loadPrivateLesson(entry.name);
  return current;
}

export function renderUnit(app, unitText, stepText = '1') {
  const number = Number(unitText);
  const stepIndex = Math.min(Math.max((Number(stepText) || 1) - 1, 0), UNIT_STEPS.length - 1);
  const step = UNIT_STEPS[stepIndex];
  const stepHref = (index) => `#/units/${number}/${index + 1}`;
  let disposed = false;
  let cleanupStep = null;
  const page = h('div', { class: 'lesson' }, h('p', { class: 'movers-note' }, 'Đang mở…'));
  app.append(page);

  async function load() {
    try {
      const unit = await loadUnit(number);
      if (disposed) return;
      if (unit) draw(unit);
      else window.location.replace('#/units'); // no history entry, so Back does not return here
    } catch (err) {
      console.warn(err);
      if (disposed) return;
      page.replaceChildren(h('div', { class: 'error-view' },
        h('p', {}, loadErrorText(err)),
        h('button', { class: 'btn', onclick: load }, '🔁 Thử lại'),
        h('a', { class: 'btn btn-soft', href: '#/units' }, '← Các bài')));
    }
  }

  function stepTabs() {
    const finished = loadProgress().units[number]?.steps || [];
    return UNIT_STEPS.map((item, i) => h('a', {
      class: `step-tab ${i === stepIndex ? 'is-active' : ''}`, href: stepHref(i), 'aria-label': item.name,
    },
    h('span', { class: 'tab-icon' }, finished.includes(item.key) ? '✅' : item.icon),
    h('span', { class: 'tab-name' }, item.name)));
  }

  function draw(unit) {
    const stage = h('div', { class: `lesson-main unit-main unit-${step.key}` });
    const tabs = h('nav', { class: 'step-tabs', 'aria-label': 'Các bước' }, stepTabs());
    const strip = h('details', {
      class: 'parent-strip', open: parentStripOpen, ontoggle: () => { parentStripOpen = strip.open; },
    },
    h('summary', {}, '👨‍👩‍👧 Gợi ý cho bố mẹ'),
    h('p', {}, step.key === 'listen' && !unit.listen.audio ? step.readAloudTip : step.tip),
    unit.tips[step.key] ? h('p', { class: 'topic-tip' }, `📌 ${unit.tips[step.key]}`) : null);

    page.replaceChildren(
      h('header', { class: 'lesson-header' },
        h('a', { class: 'btn btn-soft btn-icon', href: '#/units', 'aria-label': 'Về danh sách bài' }, '←'),
        h('h1', { class: 'lesson-title' }, `${unit.unit}. ${unit.title}`),
        h('span', { class: 'lesson-step-name' }, `${step.icon} ${step.name}`)),
      stage,
      strip,
      h('footer', { class: 'lesson-footer unit-footer' }, tabs));

    cleanupStep = step.render(stage, unit, {
      done: () => {
        markUnitStep(number, step.key);
        tabs.replaceChildren(...stepTabs());
      },
      next: () => navigate(stepHref(stepIndex + 1)),
    });
  }

  load();
  return () => {
    disposed = true;
    cleanupStep?.();
  };
}
