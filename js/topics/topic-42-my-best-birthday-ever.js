// Topic 42 · My Best Birthday Ever (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 42,
  title: 'My Best Birthday Ever',
  icon: '🎉',
  sticker: '🎂',
  words: [
    { emoji: '🎂', text: 'birthday cake' },
    { emoji: '🕯️', text: 'candles' },
    { emoji: '🎈', text: 'balloons' },
    { emoji: '🎁', text: 'presents' },
    { emoji: '💌', text: 'birthday card' },
    { emoji: '🥳', text: 'party hat' },
    { emoji: '🌬️', text: 'blow out the candles' },
    { emoji: '🌠', text: 'make a wish' },
    { emoji: '🎤', text: 'sing "Happy Birthday"' },
    { emoji: '🍰', text: 'cut the cake' },
    { emoji: '🎲', text: 'party games' },
    { emoji: '🍬', text: 'sweets' },
    { emoji: '🍨', text: 'ice cream' },
  ],
  sentences: [
    {
      before: 'On my birthday, I was', after: 'years old.',
      options: [{ emoji: '6️⃣', text: 'six' }, { emoji: '7️⃣', text: 'seven' }, { emoji: '8️⃣', text: 'eight' }],
    },
    {
      before: 'I had a party at', after: '.',
      options: [{ emoji: '🏠', text: 'home' }, { emoji: '🍕', text: 'a pizza restaurant' }, { emoji: '🏫', text: 'school' }, { emoji: '🌳', text: 'the park' }],
    },
    {
      before: 'My birthday cake was', after: '.',
      options: [{ emoji: '🍫', text: 'a chocolate cake' }, { emoji: '🍓', text: 'a strawberry cake' }, { emoji: '🦄', text: 'a unicorn cake' }, { emoji: '🌸', text: 'a cake with pink flowers' }],
    },
    {
      before: 'For my birthday, I got', after: '.',
      options: [{ emoji: '🧸', text: 'a big teddy bear' }, { emoji: '🚲', text: 'a new bike' }, { emoji: '📚', text: 'some storybooks' }, { emoji: '🖍️', text: 'a box of crayons' }, { emoji: '👗', text: 'a pretty dress' }],
    },
    {
      before: 'At the party, we', after: '.',
      options: [{ emoji: '🎤', text: 'sang "Happy Birthday"' }, { emoji: '🎲', text: 'played games' }, { emoji: '💃', text: 'danced to music' }, { emoji: '🍰', text: 'ate cake and ice cream' }, { emoji: '🎈', text: 'played with balloons' }],
    },
    {
      before: 'I said "Thank you" to', after: '.',
      options: [{ emoji: '👨‍👩‍👧', text: 'Mom and Dad' }, { emoji: '👵', text: 'Grandma' }, { emoji: '👫', text: 'my friends' }, { emoji: '👧', text: 'my little sister' }],
    },
  ],
  questions: [
    { ask: 'How old were you on your best birthday?', answer: 'I was … years old.' },
    { ask: 'Where did you have your party?', answer: 'I had a party at …' },
    { ask: 'What kind of cake did you have?', answer: 'I had a … cake.' },
    { ask: 'What presents did you get?', answer: 'I got … and …' },
    { ask: 'What did you do at the party?', answer: 'We … and …' },
    { ask: 'What did you wish for?', answer: 'I wished for … (or: It\'s a secret!)' },
  ],
  orders: [
    {
      title: 'My birthday party',
      steps: [
        { emoji: '🎈', text: 'Blow up the balloons in the morning' },
        { emoji: '👗', text: 'Put on my party dress in the afternoon' },
        { emoji: '🚪', text: 'Open the door and say hello to my friends' },
        { emoji: '🤗', text: 'Say "Thank you" for the presents' },
        { emoji: '🕯️', text: 'Ask Mom to put the candles on the cake and light them' },
        { emoji: '🎤', text: 'Sing "Happy Birthday" with everyone' },
        { emoji: '🌠', text: 'Close my eyes and make a wish' },
        { emoji: '🌬️', text: 'Blow out all the candles' },
        { emoji: '🍰', text: 'Ask Dad to cut the cake and eat it together' },
        { emoji: '🎁', text: 'Open my presents after the party' },
      ],
    },
  ],
  myTurn: [
    'My best birthday was when I was ___.',
    'I had a party at ___.',
    'First, my friends ___.',
    'Then, we ___.',
    'My best present was ___.',
    'Finally, I said "Thank you" to ___.',
  ],
  tips: {
    look: '"blow out the candles" là thổi nến, "make a wish" là ước. Bé làm động tác thổi khi nói, nhớ từ nhanh hơn.',
    sentence: 'Tuổi trong quá khứ dùng "was": "I was seven years old". Nhắc bé không nói "I am seven" khi kể chuyện đã qua.',
    ask: 'Mở ảnh sinh nhật năm trước của bé để hỏi. Câu "What did you wish for?" bé có thể đáp "It\'s a secret!" cho vui.',
    play: 'Hát bài "Happy Birthday" cùng bé, rồi thử đổi tên người trong bài: "Happy birthday, dear Mom".',
    myTurn: 'Sắp đến sinh nhật ai trong nhà, cho bé kể trước "I would like…" rồi sau bữa tiệc kể lại bằng quá khứ.',
  },
};
