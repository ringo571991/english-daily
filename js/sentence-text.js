// Builds sentence text from a topic's sentence pattern (before + middle + after),
// e.g. "I live in" + "Ha Noi" + "." → "I live in Ha Noi."

const STARTS_WITH_PUNCTUATION = /^[.,!?]/;

// The space to put before `after`: none when it starts with punctuation.
export function spaceBeforeAfter(after = '') {
  return after && !STARTS_WITH_PUNCTUATION.test(after) ? ' ' : '';
}

export function fullSentence(sentence, option) {
  const after = sentence.after || '';
  return `${sentence.before} ${option.text}${spaceBeforeAfter(after)}${after}`;
}
