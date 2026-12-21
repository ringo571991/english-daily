// Topic 25 · Helping My Friends (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 25,
  title: 'Helping My Friends',
  icon: '🤝',
  sticker: '🦸',
  words: [
    { emoji: '✏️', text: 'lend a pencil' },
    { emoji: '📏', text: 'lend a ruler' },
    { emoji: '☂️', text: 'share my umbrella' },
    { emoji: '🍪', text: 'share my snack' },
    { emoji: '🤕', text: 'fall down' },
    { emoji: '🩹', text: 'plaster' },
    { emoji: '👩‍🏫', text: 'tell the teacher' },
    { emoji: '📒', text: 'explain the homework' },
    { emoji: '🎒', text: 'carry a bag' },
    { emoji: '🔎', text: 'look for a lost pencil case' },
    { emoji: '🤗', text: 'give a hug' },
    { emoji: '🧹', text: 'tidy up together' },
  ],
  sentences: [
    {
      before: 'I can lend my friend', after: '.',
      options: [{ emoji: '✏️', text: 'a pencil' }, { emoji: '📏', text: 'a ruler' }, { emoji: '🖍️', text: 'my crayons' }, { emoji: '✂️', text: 'my scissors' }],
    },
    {
      before: 'When my friend falls down, I', after: '.',
      options: [{ emoji: '🤝', text: 'help her get up' }, { emoji: '👩‍🏫', text: 'tell the teacher' }, { emoji: '🩹', text: 'get a plaster' }, { emoji: '🤗', text: 'give her a hug' }],
    },
    {
      before: 'I help my friend', after: '.',
      options: [{ emoji: '📒', text: 'with her homework' }, { emoji: '🎒', text: 'carry her bag' }, { emoji: '🔎', text: 'find her pencil case' }, { emoji: '🧹', text: 'tidy her desk' }],
    },
    {
      before: 'My friend is sad, so I', after: '.',
      options: [{ emoji: '🤗', text: 'give her a hug' }, { emoji: '😂', text: 'tell her a joke' }, { emoji: '🍪', text: 'share my snack' }, { emoji: '🧸', text: 'play with her' }],
    },
    {
      before: 'Do you need', after: '?',
      options: [{ emoji: '✏️', text: 'a pencil' }, { emoji: '🙋', text: 'some help' }, { emoji: '🤧', text: 'a tissue' }, { emoji: '☂️', text: 'an umbrella' }],
    },
    {
      before: 'Thank you for', after: '!',
      options: [{ emoji: '🤝', text: 'helping me' }, { emoji: '✏️', text: 'lending me a pencil' }, { emoji: '🍪', text: 'sharing your snack' }, { emoji: '💖', text: 'being my friend' }],
    },
  ],
  questions: [
    { ask: 'How do you help your friends?', answer: 'I … my friend.' },
    { ask: 'Your friend has no pencil. What do you say?', answer: 'Do you need a pencil? Here you are.' },
    { ask: 'What do you do when your friend falls down?', answer: 'I … and I …' },
    { ask: 'What do you do when your friend is sad?', answer: 'I …' },
    { ask: 'Who helps you at school?', answer: '… helps me.' },
    { ask: 'What does your friend say?', answer: 'She says "Thank you for …!"' },
  ],
  orders: [
    {
      title: 'Helping a friend who fell down',
      steps: [
        { emoji: '🏃', text: 'My friend runs in the schoolyard' },
        { emoji: '🤕', text: 'She falls down and hurts her knee' },
        { emoji: '🗣️', text: 'Run to her and ask "Are you OK?"' },
        { emoji: '🤝', text: 'Help her stand up slowly' },
        { emoji: '🪑', text: 'Help her sit down on a bench' },
        { emoji: '👩‍🏫', text: 'Then run and tell the teacher' },
        { emoji: '🩹', text: 'The teacher puts a plaster on her knee' },
        { emoji: '⏳', text: 'Stay with her until she feels better' },
        { emoji: '😊', text: 'She smiles and says "Thank you!"' },
      ],
    },
    {
      title: 'Explaining the homework to a friend',
      steps: [
        { emoji: '😟', text: "My friend doesn't understand the homework" },
        { emoji: '🪑', text: 'Sit down next to her' },
        { emoji: '📖', text: 'Then open the book at the right page' },
        { emoji: '👀', text: 'Read the question together' },
        { emoji: '✏️', text: 'Show her how to do the first one' },
        { emoji: '🧠', text: 'Let her try the next one' },
        { emoji: '✅', text: 'Check her answer' },
        { emoji: '👍', text: 'Say "Good job!"' },
      ],
    },
  ],
  myTurn: [
    "My friend's name is ___.",
    'One day, my friend ___.',
    'First, I ___.',
    'Then, I ___.',
    'After that, ___.',
    'Finally, she says "Thank you for ___!"',
  ],
  tips: {
    look: '"lend" là cho mượn. "plaster" là miếng băng dán vết thương (người Mỹ gọi là "Band-Aid").',
    sentence: '"Do you need…?" để hỏi bạn có cần gì không. Khi đưa đồ, dạy bé nói thêm "Here you are."',
    ask: 'Hỏi bé hôm nay ở lớp có giúp ai, hay được ai giúp không. Chuyện thật ở lớp giúp bé nói tự nhiên hơn.',
    play: 'Nhắc bé: bạn ngã thì hỏi thăm rồi báo cô giáo ngay, không tự bôi thuốc cho bạn. Xếp xong để bé kể lại theo thứ tự.',
    myTurn: 'Đây là kể chuyện ngắn có "One day…" và "Finally…", làm quen dần với cách kể chuyện ở Movers.',
  },
};
