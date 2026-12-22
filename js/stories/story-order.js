// Reading order of the stories: book 1 story 1, 2, 3 … up to the last story of book 12.
// The locked files call a book `month` and a story `day`, as printed in the source books.

export function storyLabel(month, day) {
  return `Book ${month} · Story ${day}`;
}

export function findStory(months, month, day) {
  const entry = months.find((item) => item.month === month);
  return { month: entry, story: entry?.stories.find((item) => item.day === day) };
}

function inOrder(months) {
  return months.flatMap((month) => month.stories.map((story) => ({ month, story })));
}

// The first story the child has not retold yet, or null when all are done.
export function nextStory(months, done) {
  return inOrder(months).find(({ month, story }) => !done[`${month.month}-${story.day}`]) || null;
}

// The story `step` places before or after this one, or undefined past either end.
export function neighbourStory(months, month, day, step) {
  const all = inOrder(months);
  return all[all.findIndex((item) => item.month.month === month && item.story.day === day) + step];
}
