// Dates of the daily stories. The books have one story per calendar day (no 29 February).
export const MONTH_NAMES = [
  'January', 'February', 'March', 'April', 'May', 'June',
  'July', 'August', 'September', 'October', 'November', 'December',
];

export function storyDate(month, day) {
  return `${day} ${MONTH_NAMES[month - 1]}`;
}

export function findStory(months, month, day) {
  const entry = months.find((item) => item.month === month);
  return { month: entry, story: entry?.stories.find((item) => item.day === day) };
}

// Today's story, or the last one before it when today has none.
export function storyForToday(months, now = new Date()) {
  const entry = months.find((item) => item.month === now.getMonth() + 1);
  const story = entry?.stories.filter((item) => item.day <= now.getDate()).pop();
  return story ? { month: entry, story } : null;
}

// The story `step` days before or after this one, across month borders and the year end.
export function neighbourStory(months, month, day, step) {
  const all = months.flatMap((entry) => entry.stories.map((story) => ({ month: entry.month, story })));
  const at = all.findIndex((item) => item.month === month && item.story.day === day);
  return all[(at + step + all.length) % all.length];
}
