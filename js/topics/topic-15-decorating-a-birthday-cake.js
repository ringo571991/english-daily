// Topic 15 · Decorating a Birthday Cake (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 15,
  title: 'Decorating a Birthday Cake',
  icon: '🎂',
  sticker: '🥳',
  words: [
    { emoji: '🎂', text: 'birthday cake' },
    { emoji: '🕯️', text: 'candles' },
    { emoji: '🍦', text: 'cream' },
    { emoji: '🍓', text: 'strawberries' },
    { emoji: '🍒', text: 'cherries' },
    { emoji: '🍫', text: 'chocolate' },
    { emoji: '🌈', text: 'sprinkles' },
    { emoji: '🎈', text: 'balloons' },
    { emoji: '🎁', text: 'present' },
    { emoji: '🎶', text: 'sing Happy Birthday' },
    { emoji: '🌬️', text: 'blow out the candles' },
    { emoji: '🔪', text: 'cut the cake' },
  ],
  sentences: [
    {
      before: "I'm putting", after: 'on the cake.',
      options: [{ emoji: '🍓', text: 'strawberries' }, { emoji: '🍒', text: 'cherries' }, { emoji: '🌈', text: 'sprinkles' }, { emoji: '🍫', text: 'chocolate' }, { emoji: '🕯️', text: 'candles' }],
    },
    {
      before: 'The cake is for', after: '.',
      options: [{ emoji: '👧', text: 'my little sister' }, { emoji: '👵', text: 'Grandma' }, { emoji: '👨', text: 'Dad' }, { emoji: '👩', text: 'Mom' }],
    },
    {
      before: 'There are', after: 'candles on the cake.',
      options: [{ emoji: '5️⃣', text: 'five' }, { emoji: '6️⃣', text: 'six' }, { emoji: '7️⃣', text: 'seven' }, { emoji: '8️⃣', text: 'eight' }],
    },
    {
      before: 'I can', after: '.',
      options: [{ emoji: '🍦', text: 'spread the cream' }, { emoji: '🍓', text: 'put the strawberries on top' }, { emoji: '🌈', text: 'add the sprinkles' }, { emoji: '🕯️', text: 'count the candles' }],
    },
    {
      before: "Let's", after: '.',
      options: [{ emoji: '🎈', text: 'blow up the balloons' }, { emoji: '🎁', text: 'wrap the present' }, { emoji: '🎶', text: 'sing Happy Birthday' }, { emoji: '😋', text: 'eat the cake' }],
    },
    {
      before: 'We are', after: 'at the party.',
      options: [{ emoji: '🎶', text: 'singing' }, { emoji: '💃', text: 'dancing' }, { emoji: '🎈', text: 'playing with balloons' }, { emoji: '📸', text: 'taking photos' }],
    },
  ],
  questions: [
    { ask: 'Whose birthday is it?', answer: "It's my …'s birthday." },
    { ask: 'How many candles are there?', answer: 'There are … candles.' },
    { ask: 'What are you putting on the cake?', answer: "I'm putting … on the cake." },
    { ask: 'What color is the cream?', answer: "It's …" },
    { ask: 'Who lights the candles?', answer: 'Mom lights the candles.' },
    { ask: 'What do you do at the party?', answer: 'We sing, … and eat …' },
  ],
  orders: [
    {
      title: 'Decorating the birthday cake',
      steps: [
        { emoji: '🙌', text: 'Wash my hands first' },
        { emoji: '🍦', text: 'Spread white cream all over the cake' },
        { emoji: '🍓', text: 'Put strawberries and sprinkles on the cream' },
        { emoji: '🕯️', text: 'Last, put the candles in the cake' },
        { emoji: '🔥', text: 'Ask Mom to light the candles' },
        { emoji: '🎶', text: 'Sing "Happy Birthday"' },
        { emoji: '🌬️', text: 'Make a wish and blow out the candles' },
        { emoji: '🔪', text: 'Ask Dad to cut the cake' },
        { emoji: '🍰', text: 'Share the cake with everyone' },
      ],
    },
  ],
  myTurn: [
    "Today is ___'s birthday.",
    'First, I spread ___ on the cake.',
    'Then, I put ___ on top.',
    'Next, Mom lights ___ candles.',
    'We sing ___.',
    'Finally, we eat the cake and ___.',
  ],
  tips: {
    look: '"candle" là nến, "sprinkles" là cốm màu rắc bánh. Nhắc bé số nhiều: one candle, two candles.',
    sentence: '"I\'m putting… on the cake" là hiện tại tiếp diễn. Khi trang trí thật, bố mẹ hỏi "What are you doing?" để bé trả lời đúng câu này.',
    ask: 'Đến sinh nhật ai trong nhà, dùng luôn câu hỏi "Whose birthday is it?" và "How old is…?".',
    play: 'Sinh nhật tới, mua bánh trơn và hoa quả để bé tự trang trí. Người lớn thắp nến và cắt bánh.',
  },
};
