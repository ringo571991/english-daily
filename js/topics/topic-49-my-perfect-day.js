// Topic 49 · My Perfect Day (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 49,
  title: 'My Perfect Day',
  icon: '🌈',
  sticker: '☀️',
  words: [
    { emoji: '😴', text: 'sleep late' },
    { emoji: '🥞', text: 'pancakes' },
    { emoji: '🏖️', text: 'go to the beach' },
    { emoji: '🏰', text: 'build a sandcastle' },
    { emoji: '🚲', text: 'ride my bike' },
    { emoji: '🏊', text: 'go swimming' },
    { emoji: '🧺', text: 'have a picnic' },
    { emoji: '🪁', text: 'fly a kite' },
    { emoji: '🍕', text: 'pizza' },
    { emoji: '🍦', text: 'ice cream' },
    { emoji: '🎬', text: 'watch a film' },
    { emoji: '📖', text: 'read a storybook' },
    { emoji: '⭐', text: 'look at the stars' },
  ],
  sentences: [
    {
      before: 'On my perfect day, I would wake up at', after: '.',
      options: [
        { emoji: '🕗', hint: '8:00', text: "eight o'clock" },
        { emoji: '🕘', hint: '9:00', text: "nine o'clock" },
        { emoji: '🕙', hint: '10:00', text: "ten o'clock" },
      ],
    },
    {
      before: 'For breakfast, I would have', after: '.',
      options: [{ emoji: '🥞', text: 'pancakes' }, { emoji: '🍜', text: 'noodle soup' }, { emoji: '🍇', text: 'a big fruit salad' }, { emoji: '🍙', text: 'sticky rice' }],
    },
    {
      before: 'In the morning, I would', after: '.',
      options: [{ emoji: '🏖️', text: 'go to the beach' }, { emoji: '🚲', text: 'ride my bike in the park' }, { emoji: '🦁', text: 'visit the zoo' }, { emoji: '🏊', text: 'go swimming' }],
    },
    {
      before: 'For lunch, I would eat', after: '.',
      options: [{ emoji: '🍕', text: 'pizza' }, { emoji: '🍔', text: 'a burger and chips' }, { emoji: '🍗', text: 'fried chicken' }, { emoji: '🍣', text: 'sushi' }],
    },
    {
      before: 'In the afternoon, I would', after: 'with my little sister.',
      options: [{ emoji: '🧺', text: 'have a picnic' }, { emoji: '🎮', text: 'play games' }, { emoji: '🎨', text: 'paint pictures' }, { emoji: '🍦', text: 'eat ice cream' }, { emoji: '🪁', text: 'fly a kite' }],
    },
    {
      before: 'At night, I would', after: '.',
      options: [{ emoji: '🎬', text: 'watch a film with my family' }, { emoji: '⭐', text: 'look at the stars' }, { emoji: '📖', text: 'read a storybook in bed' }],
    },
  ],
  questions: [
    { ask: 'On your perfect day, what time would you wake up?', answer: 'I would wake up at …' },
    { ask: 'What would you have for breakfast?', answer: 'I would have …' },
    { ask: 'Where would you go?', answer: 'I would go to …' },
    { ask: 'Who would you be with?', answer: 'I would be with …' },
    { ask: 'What would you eat for dinner?', answer: 'I would eat …' },
    { ask: 'What would you do before bed?', answer: 'Before bed, I would …' },
  ],
  orders: [
    {
      title: 'My perfect day, from morning to night',
      steps: [
        { emoji: '😴', text: "Sleep late and wake up at nine o'clock" },
        { emoji: '🥞', text: 'Eat pancakes for breakfast' },
        { emoji: '🏖️', text: 'Go to the beach and build a sandcastle in the morning' },
        { emoji: '🍕', text: 'Have pizza for lunch' },
        { emoji: '🪁', text: 'Fly a kite in the park after lunch' },
        { emoji: '🍦', text: "Have an ice cream at four o'clock" },
        { emoji: '🍲', text: 'Have hot pot for dinner with my family' },
        { emoji: '🎬', text: 'Watch a film after dinner' },
        { emoji: '🛌', text: 'Go to bed and have happy dreams' },
      ],
    },
  ],
  myTurn: [
    'On my perfect day, I would wake up at ___.',
    'First, I would ___.',
    'Then, I would ___.',
    'After that, I would ___.',
    'For dinner, I would eat ___.',
    'Finally, I would ___.',
  ],
  tips: {
    look: 'Mỗi từ là một việc vui. Hỏi bé "Do you like flying a kite?" để bé chọn việc bé thích nhất.',
    sentence: 'Cả bài dùng "I would + động từ": I would go, I would eat. Bé hay nói "I would going", nhắc nhẹ bỏ "-ing".',
    ask: 'Các mốc giờ giúp bé kể theo thứ tự: In the morning → For lunch → In the afternoon → At night.',
    play: 'Sau khi xếp xong, cho bé đổi một việc theo ý mình và kể lại cả ngày.',
    myTurn: 'Cuối tuần có thể làm thật một việc trong "ngày hoàn hảo" của bé, rồi tối hỏi lại bằng quá khứ "What did you do today?".',
  },
};
