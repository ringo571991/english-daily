// Registry of topics that have full lesson content. To add a topic: create its file
// (copy an existing one) and add it to the list below, in the same order as the road map.
import introducingMyself from './topic-45-introducing-myself.js';
import howDoIFeelToday from './topic-41-how-do-i-feel-today.js';
import pleaseThankYouSorry from './topic-44-please-thank-you-sorry.js';
import morningRoutine from './topic-01-my-morning-routine.js';
import personalHygiene from './topic-03-my-personal-hygiene.js';
import choosingMyClothes from './topic-04-choosing-my-clothes.js';
import gettingReadyForSchool from './topic-05-getting-ready-for-school.js';
import gettingReadyForBed from './topic-02-getting-ready-for-bed.js';
import favoriteSubject from './topic-23-my-favorite-subject.js';
import schoolLunch from './topic-24-my-school-lunch.js';
import weatherToday from './topic-37-what-is-the-weather-like-today.js';
import favoriteSeason from './topic-36-my-favorite-season.js';
import playingWithToys from './topic-28-playing-with-toys.js';
import drawingAndColoring from './topic-27-drawing-and-coloring.js';
import favoriteSport from './topic-30-my-favorite-sport.js';

const TOPICS = new Map([
  introducingMyself,
  howDoIFeelToday,
  pleaseThankYouSorry,
  morningRoutine,
  personalHygiene,
  choosingMyClothes,
  gettingReadyForSchool,
  gettingReadyForBed,
  favoriteSubject,
  schoolLunch,
  weatherToday,
  favoriteSeason,
  playingWithToys,
  drawingAndColoring,
  favoriteSport,
].map((topic) => [topic.number, topic]));

export const getTopic = (number) => TOPICS.get(number) || null;
export const hasTopic = (number) => TOPICS.has(number);
export const availableTopics = () => [...TOPICS.values()];
