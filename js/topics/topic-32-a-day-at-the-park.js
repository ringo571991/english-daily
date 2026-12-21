// Topic 32 · A Day at the Park (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 32,
  title: 'A Day at the Park',
  icon: '🌳',
  sticker: '🦆',
  words: [
    { emoji: '🪁', text: 'fly a kite' },
    { emoji: '⚽', text: 'play football' },
    { emoji: '🏸', text: 'play badminton' },
    { emoji: '🚲', text: 'ride my bike' },
    { emoji: '🛴', text: 'ride my scooter' },
    { emoji: '🦆', text: 'feed the ducks' },
    { emoji: '🐕', text: 'walk the dog' },
    { emoji: '🏞️', text: 'lake' },
    { emoji: '🌸', text: 'flowers' },
    { emoji: '🐦', text: 'birds' },
    { emoji: '🪑', text: 'bench' },
    { emoji: '🍦', text: 'ice cream' },
    { emoji: '🎈', text: 'balloon' },
  ],
  sentences: [
    {
      before: 'Yesterday, I went to the park with', after: '.',
      options: [{ emoji: '👩', text: 'Mom' }, { emoji: '👨', text: 'Dad' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👴', text: 'my grandpa' }],
    },
    {
      before: 'At the park, I', after: '.',
      options: [{ emoji: '🪁', text: 'flew a kite' }, { emoji: '🚲', text: 'rode my bike' }, { emoji: '🦆', text: 'fed the ducks' }, { emoji: '🏸', text: 'played badminton' }, { emoji: '⚽', text: 'played football' }],
    },
    {
      before: 'I saw', after: 'in the park.',
      options: [{ emoji: '🦆', text: 'some ducks' }, { emoji: '🐦', text: 'lots of birds' }, { emoji: '🌸', text: 'beautiful flowers' }, { emoji: '🐕', text: 'a big dog' }],
    },
    {
      before: 'I ate', after: '.',
      options: [{ emoji: '🍦', text: 'an ice cream' }, { emoji: '🥪', text: 'a sandwich' }, { emoji: '🍌', text: 'a banana' }, { emoji: '🍿', text: 'some popcorn' }],
    },
    {
      before: 'My bike is', after: "than my little sister's bike.",
      options: [{ emoji: '🐘', text: 'bigger' }, { emoji: '🚀', text: 'faster' }, { emoji: '🌈', text: 'more colorful' }],
    },
    {
      before: 'The weather was', after: '.',
      options: [{ emoji: '☀️', text: 'sunny' }, { emoji: '⛅', text: 'cloudy' }, { emoji: '🌬️', text: 'windy' }, { emoji: '🥵', text: 'hot' }],
    },
  ],
  questions: [
    { ask: 'When did you go to the park?', answer: 'I went to the park …' },
    { ask: 'Who did you go with?', answer: 'I went with …' },
    { ask: 'What did you do there?', answer: 'I … and …' },
    { ask: 'What did you see?', answer: 'I saw …' },
    { ask: 'What was the weather like?', answer: 'It was …' },
    { ask: 'What was the best thing at the park?', answer: 'The best thing was …' },
  ],
  orders: [
    {
      title: 'Flying a kite at the park',
      steps: [
        { emoji: '🌳', text: 'Find a big open place with no trees' },
        { emoji: '🎒', text: 'Then take my kite out of the bag' },
        { emoji: '🧵', text: 'Hold the string tightly and ask Dad to hold the kite up high' },
        { emoji: '🏃', text: 'Run into the wind' },
        { emoji: '🌬️', text: 'Let the wind lift the kite up' },
        { emoji: '⬆️', text: 'Let out more string slowly' },
        { emoji: '👀', text: 'Watch my kite fly high in the sky' },
        { emoji: '⬇️', text: 'Pull the string in slowly' },
        { emoji: '🪁', text: 'Put the kite back in the bag' },
      ],
    },
  ],
  myTurn: [
    'Yesterday, I went to the park with ___.',
    'The weather was ___.',
    'First, I ___.',
    'Then, I saw ___.',
    'After that, we ate ___.',
    'Finally, we went home by ___.',
  ],
  tips: {
    look: 'Từ ở đây là hiện tại ("fly a kite"), câu kể lại là quá khứ ("flew a kite"). Nhắc bé đổi: fly → flew, ride → rode, feed → fed, see → saw, eat → ate.',
    sentence: 'Quá khứ đơn có từ đổi hẳn (went, saw, ate) và từ chỉ thêm -ed (played). Mỗi lần bé nói sai, mẹ nhắc lại câu đúng, không cần giải thích ngữ pháp.',
    ask: 'Hỏi ngay sau khi đi công viên thật về, lúc bé còn nhớ rõ. Hỏi thêm "And then?" để bé kể tiếp.',
    play: 'Thả diều thật thì nói từng bước bằng tiếng Anh. Về nhà xếp lại và kể bằng quá khứ: "I held the string. I ran into the wind…".',
    myTurn: 'So sánh với em gái: "My bike is bigger than my little sister\'s bike." Bé rất thích câu so sánh với em.',
  },
};
