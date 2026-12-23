// Movers path: the 50 units of the book in order, grouped by topic, behind the family password.
import { h } from '../dom-helpers.js';
import { loadProgress } from '../progress-storage.js';
import { loadUnitIndex } from '../private-lessons.js';
import { mountFamilyLock } from '../components/family-lock.js';
import { UNIT_STEPS } from '../units/unit-steps-config.js';

export function renderUnitsHome(app) {
  const body = h('div', { class: 'movers-home units-home' });
  app.append(
    h('header', { class: 'simple-header' },
      h('a', { class: 'btn btn-soft btn-icon', href: '#/', 'aria-label': 'Về trang chủ' }, '🏠'),
      h('h1', {}, '🎓 Movers: 50 units')),
    body);
  return mountFamilyLock(body, {
    emptyNote: 'Chưa có bài học Movers nào trên trang.',
    showContent: async () => {
      const groups = await loadUnitIndex();
      return groups && unitPath(groups);
    },
  });
}

function unitPath(groups) {
  const records = loadProgress().units;
  const ready = groups.flatMap((group) => group.units).filter((unit) => unit.name);
  const next = ready.find((unit) => !records[unit.unit]?.completions);
  return groups.map((group, i) => h('section', { class: `stage stage-${(i % 3) + 1} unit-group` },
    h('h2', { class: 'stage-title' }, `${group.icon} ${group.title}`),
    h('ol', { class: 'stage-path' }, group.units.map((unit) => h('li', {}, unitNode(unit, records[unit.unit], unit === next))))));
}

function unitNode(unit, record = {}, isNext) {
  const steps = record.steps?.length || 0;
  const status = record.stars ? '⭐'.repeat(record.stars) : steps ? `${steps} / ${UNIT_STEPS.length}` : '';
  const content = [
    h('span', { class: 'unit-number' }, unit.unit),
    h('span', { class: 'node-title' }, unit.title),
    h('span', { class: 'node-stars' }, unit.name ? status : 'Sắp có'),
  ];
  const classes = `topic-node ${unit.name ? 'is-open' : 'is-soon'} ${isNext ? 'is-next' : ''} ${record.stars ? 'is-done' : ''}`;
  return unit.name
    ? h('a', { class: classes, href: `#/units/${unit.unit}` }, content)
    : h('div', { class: classes, 'aria-disabled': 'true' }, content);
}
