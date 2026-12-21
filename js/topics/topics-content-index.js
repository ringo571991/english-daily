// Registry of topics that have full lesson content. To add a topic: create its file
// (copy an existing one) and add it to the list below, in the same order as the road map.
import introducingMyself from './topic-45-introducing-myself.js';
import howDoIFeelToday from './topic-41-how-do-i-feel-today.js';
import pleaseThankYouSorry from './topic-44-please-thank-you-sorry.js';
import morningRoutine from './topic-01-my-morning-routine.js';
import personalHygiene from './topic-03-my-personal-hygiene.js';

const TOPICS = new Map([
  introducingMyself,
  howDoIFeelToday,
  pleaseThankYouSorry,
  morningRoutine,
  personalHygiene,
].map((topic) => [topic.number, topic]));

export const getTopic = (number) => TOPICS.get(number) || null;
export const hasTopic = (number) => TOPICS.has(number);
export const availableTopics = () => [...TOPICS.values()];
