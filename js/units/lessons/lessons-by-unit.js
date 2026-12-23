// Which Movers units open their Grammar step with a Vietnamese lesson, by unit number.
import { BE_AND_ING_LESSON, BE_AND_ING_GAME } from './be-and-ing-lesson.js';
import { HAVE_GOT_LESSON, HAVE_GOT_GAME } from './have-got-lesson.js';
import { COMPARATIVE_LESSON, COMPARATIVE_GAME } from './comparative-lesson.js';
import { SUPERLATIVE_LESSON, SUPERLATIVE_GAME } from './superlative-lesson.js';
import { PRESENT_SIMPLE_LESSON, PRESENT_SIMPLE_GAME } from './present-simple-lesson.js';
import { WAS_AND_WERE_LESSON, WAS_AND_WERE_GAME } from './was-and-were-lesson.js';
import { EVERY_DAY_OR_NOW_LESSON, EVERY_DAY_OR_NOW_GAME } from './every-day-or-now-lesson.js';
import { PAST_SIMPLE_LESSON, PAST_SIMPLE_GAME } from './past-simple-lesson.js';
import { HOW_OFTEN_LESSON, HOW_OFTEN_GAME } from './how-often-lesson.js';

export const LESSONS = {
  1: { slides: BE_AND_ING_LESSON, game: BE_AND_ING_GAME },
  4: { slides: HAVE_GOT_LESSON, game: HAVE_GOT_GAME },
  6: { slides: COMPARATIVE_LESSON, game: COMPARATIVE_GAME },
  8: { slides: SUPERLATIVE_LESSON, game: SUPERLATIVE_GAME },
  11: { slides: PRESENT_SIMPLE_LESSON, game: PRESENT_SIMPLE_GAME },
  12: { slides: WAS_AND_WERE_LESSON, game: WAS_AND_WERE_GAME },
  13: { slides: EVERY_DAY_OR_NOW_LESSON, game: EVERY_DAY_OR_NOW_GAME },
  15: { slides: PAST_SIMPLE_LESSON, game: PAST_SIMPLE_GAME },
  28: { slides: HOW_OFTEN_LESSON, game: HOW_OFTEN_GAME },
};
