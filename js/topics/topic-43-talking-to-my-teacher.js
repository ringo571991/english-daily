// Topic 43 · Talking to My Teacher (Stage 2). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 43,
  title: 'Talking to My Teacher',
  icon: '👩‍🏫',
  sticker: '🍎',
  words: [
    { emoji: '🌞', text: 'Good morning, teacher' },
    { emoji: '🙋', text: 'put up my hand' },
    { emoji: '🚪', text: 'come in' },
    { emoji: '🚽', text: 'go to the toilet' },
    { emoji: '💧', text: 'get a drink of water' },
    { emoji: '✏️', text: 'borrow a pencil' },
    { emoji: '🤔', text: "I don't understand" },
    { emoji: '🔁', text: 'say it again' },
    { emoji: '🤒', text: 'feel sick' },
    { emoji: '🏥', text: 'the school nurse' },
    { emoji: '📝', text: 'my homework' },
    { emoji: '🙏', text: 'thank you' },
  ],
  sentences: [
    {
      before: 'May I', after: ', please?',
      options: [{ emoji: '🚽', text: 'go to the toilet' }, { emoji: '💧', text: 'get a drink of water' }, { emoji: '🚪', text: 'come in' }, { emoji: '✏️', text: 'borrow a pencil' }],
    },
    {
      before: 'Can you', after: ', please?',
      options: [{ emoji: '🤝', text: 'help me' }, { emoji: '🔁', text: 'say it again' }, { emoji: '🐢', text: 'speak slowly' }, { emoji: '👉', text: 'show me' }],
    },
    {
      before: 'Excuse me, I', after: '.',
      options: [{ emoji: '🤒', text: 'feel sick' }, { emoji: '🤔', text: "don't understand" }, { emoji: '🔍', text: "can't find my pencil" }, { emoji: '🤕', text: 'have a headache' }],
    },
    {
      before: 'I need', after: '.',
      options: [{ emoji: '✏️', text: 'a pencil' }, { emoji: '📏', text: 'a ruler' }, { emoji: '📄', text: 'some paper' }, { emoji: '🧻', text: 'a tissue' }],
    },
    {
      before: 'Thank you for', after: '.',
      options: [{ emoji: '🤝', text: 'helping me' }, { emoji: '📖', text: 'the lesson' }, { emoji: '⭐', text: 'the sticker' }],
    },
    {
      before: 'Teacher, my friend is', after: '.',
      options: [{ emoji: '🤒', text: 'sick' }, { emoji: '😢', text: 'crying' }, { emoji: '🤕', text: 'hurt' }],
    },
  ],
  questions: [
    { ask: 'You need the toilet. What do you say?', answer: 'May I go to the toilet, please?' },
    { ask: "You don't understand. What do you say?", answer: "Excuse me, I don't understand. Can you say it again, please?" },
    { ask: 'You feel sick. What do you say?', answer: 'Excuse me, I feel …' },
    { ask: "You haven't got a pencil. What do you say?", answer: 'May I borrow …, please?' },
    { ask: 'Your teacher helps you. What do you say?', answer: 'Thank you for …' },
    { ask: 'You are late for class. What do you say?', answer: "Sorry I'm late. May I …, please?" },
  ],
  orders: [
    {
      title: 'Asking for help in class',
      steps: [
        { emoji: '📖', text: 'Look at the exercise in my book' },
        { emoji: '🤔', text: 'Think: "I don\'t understand"' },
        { emoji: '🙋', text: 'Put up my hand' },
        { emoji: '⏳', text: 'Wait for my teacher to see me' },
        { emoji: '🗣️', text: 'Say "Excuse me, teacher"' },
        { emoji: '❓', text: 'Ask "Can you help me, please?"' },
        { emoji: '👂', text: 'Listen to my teacher' },
        { emoji: '🙏', text: 'Say "Thank you!" and do the exercise' },
        { emoji: '✅', text: 'Show my teacher at the end' },
      ],
    },
    {
      title: 'Going to the toilet in class',
      steps: [
        { emoji: '🙋', text: 'Put up my hand' },
        { emoji: '🗣️', text: 'Ask "May I go to the toilet, please?"' },
        { emoji: '👍', text: 'Wait for my teacher to say "Yes, you can"' },
        { emoji: '🚶', text: 'Walk quietly out of the classroom' },
        { emoji: '🚽', text: 'Use the toilet' },
        { emoji: '💦', text: 'Flush the toilet' },
        { emoji: '🧼', text: 'Wash my hands with soap' },
        { emoji: '🏫', text: 'Walk back to the classroom' },
        { emoji: '🪑', text: 'Sit down quietly' },
      ],
    },
  ],
  myTurn: [
    'May I ___, please?',
    'Can you ___, please?',
    'Excuse me, I ___.',
    'I need ___.',
    'Thank you for ___.',
  ],
  tips: {
    look: 'Đây là các câu bé dùng thật ở lớp. Nhắc bé luôn có "please" ở cuối câu xin phép.',
    sentence: '"May I…?" lịch sự hơn "Can I…?", rất hợp khi nói với cô giáo. "Excuse me" dùng để gọi cô trước khi nói.',
    ask: 'Mẹ đóng vai cô giáo, đọc tình huống, bé trả lời. Đổi vai: bé làm cô giáo, mẹ làm học sinh nói sai để bé sửa.',
    play: 'Sau khi xếp xong, diễn lại thật: bé giơ tay, mẹ (cô giáo) gật đầu, bé nói đúng câu.',
    myTurn: 'Hỏi bé hôm nay ở lớp đã nói câu nào với cô. Bé dùng được một câu thật ở trường là thành công lớn.',
  },
};
