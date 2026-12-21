// Topic 22 · Playing Games at School (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 22,
  title: 'Playing Games at School',
  icon: '🎲',
  sticker: '🏅',
  words: [
    { emoji: '🔔', text: 'break time' },
    { emoji: '🏃', text: 'tag' },
    { emoji: '🪢', text: 'skipping rope' },
    { emoji: '🔢', text: 'hopscotch' },
    { emoji: '🙈', text: "blind man's buff" },
    { emoji: '💪', text: 'tug of war' },
    { emoji: '✊', text: 'rock, paper, scissors' },
    { emoji: '🔮', text: 'marbles' },
    { emoji: '🖍️', text: 'chalk' },
    { emoji: '🦶', text: 'hop on one foot' },
    { emoji: '👫', text: 'team' },
    { emoji: '🏆', text: 'win' },
  ],
  sentences: [
    {
      before: 'At break time, we play', after: '.',
      options: [{ emoji: '🏃', text: 'tag' }, { emoji: '🔢', text: 'hopscotch' }, { emoji: '🙈', text: "blind man's buff" }, { emoji: '💪', text: 'tug of war' }, { emoji: '🔮', text: 'marbles' }],
    },
    {
      before: 'I can', after: '.',
      options: [{ emoji: '🪢', text: 'skip very fast' }, { emoji: '🏃', text: 'run fast' }, { emoji: '🦶', text: 'hop on one foot' }, { emoji: '⚾', text: 'catch a ball' }],
    },
    {
      before: "I'm good at", after: '.',
      options: [{ emoji: '🪢', text: 'skipping' }, { emoji: '🔢', text: 'hopscotch' }, { emoji: '🏃', text: 'running' }, { emoji: '🔮', text: 'marbles' }],
    },
    {
      before: 'Now my friend is', after: '.',
      options: [{ emoji: '🦶', text: 'hopping on one foot' }, { emoji: '🔟', text: 'counting to ten' }, { emoji: '💪', text: 'pulling the rope' }, { emoji: '🙈', text: 'wearing a scarf over her eyes' }],
    },
    {
      before: "Let's", after: '!',
      options: [{ emoji: '🏃', text: 'play tag' }, { emoji: '🪢', text: 'skip together' }, { emoji: '🔢', text: 'play hopscotch' }, { emoji: '✊', text: 'play rock, paper, scissors' }],
    },
    {
      before: 'When our team wins, we', after: '.',
      options: [{ emoji: '📣', text: 'cheer' }, { emoji: '🙌', text: 'jump up and down' }, { emoji: '✋', text: 'high-five' }, { emoji: '😄', text: 'smile and laugh' }],
    },
  ],
  questions: [
    { ask: 'What do you play at break time?', answer: 'At break time, we play …' },
    { ask: 'Who do you play with?', answer: 'I play with …' },
    { ask: 'What are you good at?', answer: "I'm good at …" },
    { ask: 'Can you hop on one foot?', answer: "Yes, I can. / No, I can't." },
    { ask: 'Who goes first?', answer: 'We play rock, paper, scissors. … goes first.' },
    { ask: 'What do you do when your team wins?', answer: 'We …' },
  ],
  orders: [
    {
      title: 'Playing hopscotch',
      steps: [
        { emoji: '🖍️', text: 'Draw the squares on the ground with chalk' },
        { emoji: '🔢', text: 'Write the numbers 1 to 8 in the squares' },
        { emoji: '✊', text: 'Then play rock, paper, scissors to see who goes first' },
        { emoji: '🪨', text: 'Throw a stone into square 1' },
        { emoji: '🦶', text: "Hop on one foot to the end, but don't step on the stone square" },
        { emoji: '🔄', text: 'Turn around' },
        { emoji: '🤏', text: 'Pick up the stone on the way back' },
        { emoji: '🏁', text: 'Hop out of the squares' },
        { emoji: '👭', text: "Now it is my friend's turn" },
      ],
    },
    {
      title: "Playing blind man's buff",
      steps: [
        { emoji: '👫', text: 'Stand in a big circle with my friends' },
        { emoji: '✊', text: 'Then play rock, paper, scissors to choose who is "it"' },
        { emoji: '🧣', text: 'Tie a scarf over my friend\'s eyes' },
        { emoji: '🔄', text: 'Turn my friend around three times' },
        { emoji: '👏', text: 'Clap and call "Over here!"' },
        { emoji: '🏃', text: 'Run away quietly when she comes near' },
        { emoji: '🙌', text: 'My friend catches me' },
        { emoji: '🙈', text: 'Now I wear the scarf and I am "it"' },
      ],
    },
  ],
  myTurn: [
    'At break time, I play ___ with ___.',
    'First, we ___.',
    'Then, ___.',
    'After that, ___.',
    "I'm good at ___.",
    'Finally, the bell rings and we ___.',
  ],
  tips: {
    look: '"Bịt mắt bắt dê" tiếng Anh là "blind man\'s buff", "nhảy lò cò" là "hopscotch", "nhảy dây" là "skipping", "kéo co" là "tug of war", "đuổi bắt" là "tag".',
    sentence: '"I\'m good at" + danh từ hoặc động từ thêm -ing: "I\'m good at skipping". Không nói "I\'m good at skip".',
    ask: 'Chiều đón bé về, hỏi "What did you play at break time?". Bé trả lời "We played…" là đã làm quen quá khứ đơn.',
    play: 'Kẻ ô lò cò bằng phấn ở sân nhà, chơi thật theo từng bước. Người bị bịt mắt trong tiếng Anh gọi là "it".',
    myTurn: 'Khuyến khích bé kể chi tiết: ai bị bịt mắt, ai thắng, bé chạy thế nào. Càng nhiều chi tiết nhỏ càng tốt.',
  },
};
