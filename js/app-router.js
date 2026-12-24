// Hash router: #/ · #/topics · #/lesson/1/2 · #/reward/1 · #/stickers · #/parent · #/movers · #/movers/1/2
// #/stories · #/stories/12/25 · #/units · #/units/1/2 · #/words · #/words/animals · #/grammar · #/grammar/have-got
// Hash routes work on GitHub Pages without any server configuration.
import { h } from './dom-helpers.js';
import { startTapSounds } from './sound-effects.js';
import { requestPersistentStorage } from './progress-storage.js';
import { renderHome } from './screens/home-screen.js';
import { renderTopicsHome } from './screens/topics-home-screen.js';
import { renderLesson } from './screens/lesson-screen.js';
import { renderReward } from './screens/reward-screen.js';
import { renderStickerBook } from './screens/sticker-book-screen.js';
import { renderParentCorner } from './screens/parent-corner-screen.js';
import { renderMoversHome } from './screens/movers-home-screen.js';
import { renderMoversWeek } from './screens/movers-week-screen.js';
import { renderStoriesHome } from './screens/stories-home-screen.js';
import { renderStory } from './screens/story-screen.js';
import { renderUnitsHome } from './screens/units-home-screen.js';
import { renderUnit } from './screens/unit-screen.js';
import { renderWordsHome } from './screens/words-home-screen.js';
import { renderWordTopic } from './screens/word-topic-screen.js';
import { renderGrammarHome } from './screens/grammar-home-screen.js';
import { renderGrammarTopic } from './screens/grammar-topic-screen.js';

const ROUTES = [
  [/^#?\/?$/, renderHome],
  [/^#\/topics$/, renderTopicsHome],
  [/^#\/lesson\/(\d+)(?:\/(\d+))?$/, renderLesson],
  [/^#\/reward\/(\d+)$/, renderReward],
  [/^#\/stickers$/, renderStickerBook],
  [/^#\/parent$/, renderParentCorner],
  [/^#\/movers$/, renderMoversHome],
  [/^#\/movers\/(\d+)(?:\/(\d+))?$/, renderMoversWeek],
  [/^#\/stories$/, renderStoriesHome],
  [/^#\/stories\/(\d+)\/(\d+)$/, renderStory],
  [/^#\/units$/, renderUnitsHome],
  [/^#\/units\/(\d+)(?:\/(\d+))?$/, renderUnit],
  [/^#\/words$/, renderWordsHome],
  [/^#\/words\/([a-z]+)$/, renderWordTopic],
  [/^#\/grammar$/, renderGrammarHome],
  [/^#\/grammar\/([a-z-]+)$/, renderGrammarTopic],
];

let cleanupCurrent = null;

function route() {
  if (typeof cleanupCurrent === 'function') cleanupCurrent();
  cleanupCurrent = null;

  const app = document.getElementById('app');
  app.replaceChildren();
  const hash = location.hash || '#/';

  for (const [pattern, render] of ROUTES) {
    const match = hash.match(pattern);
    if (!match) continue;
    try {
      cleanupCurrent = render(app, ...match.slice(1).filter((part) => part !== undefined));
    } catch (err) {
      console.error(err);
      app.replaceChildren(h('div', { class: 'error-view' },
        h('p', {}, 'Có lỗi khi mở trang này.'),
        h('a', { class: 'btn', href: '#/' }, '🏠 Về trang chủ')));
    }
    window.scrollTo(0, 0);
    return;
  }
  location.hash = '#/';
}

window.addEventListener('hashchange', route);
requestPersistentStorage();
startTapSounds();
route();
