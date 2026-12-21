// Topic 44 · Please, Thank You and Sorry (Stage 1). See topic-01-my-morning-routine.js for the field guide.
// Ask & Answer here uses situation cards: the parent says the line, the child replies.
export default {
  number: 44,
  title: 'Please, Thank You and Sorry',
  icon: '🙏',
  sticker: '💝',
  words: [
    { emoji: '🙏', text: 'please' },
    { emoji: '💐', text: 'thank you' },
    { emoji: '🙂', text: "you're welcome" },
    { emoji: '😔', text: 'sorry' },
    { emoji: '👌', text: "that's OK" },
    { emoji: '✋', text: 'excuse me' },
    { emoji: '🤲', text: 'help' },
    { emoji: '🍰', text: 'share' },
  ],
  sentences: [
    {
      before: 'Can I have', after: ', please?',
      options: [{ emoji: '🥛', text: 'some milk' }, { emoji: '🍪', text: 'a cookie' }, { emoji: '🍎', text: 'an apple' }, { emoji: '💧', text: 'some water' }],
    },
    {
      before: 'Can I use your', after: ', please?',
      options: [{ emoji: '✏️', text: 'pencil' }, { emoji: '🖍️', text: 'crayons' }, { emoji: '📏', text: 'ruler' }, { emoji: '✂️', text: 'scissors' }],
    },
    {
      before: 'Thank you for', after: '.',
      options: [{ emoji: '🎁', text: 'the present' }, { emoji: '🍰', text: 'the cake' }, { emoji: '🤲', text: 'your help' }, { emoji: '📖', text: 'the book' }],
    },
    {
      before: 'Excuse me, where is', after: '?',
      options: [{ emoji: '🚻', text: 'the toilet' }, { emoji: '📚', text: 'the library' }, { emoji: '👩‍🏫', text: 'my teacher' }, { emoji: '🍽️', text: 'the canteen' }],
    },
  ],
  questions: [
    { ask: 'Here is an apple for you.', answer: 'Thank you, Mom!' },
    { ask: 'Thank you for your help!', answer: "You're welcome." },
    { ask: 'Ouch! You stepped on my foot!', answer: "I'm sorry!" },
    { ask: "I'm sorry, I broke your crayon.", answer: "That's OK." },
    { ask: 'What do you say when you want some water?', answer: 'Can I have some water, please?' },
    { ask: 'Can you help me, please?', answer: 'Yes, of course!' },
  ],
  order: null,
  actPrompt: 'What do you say?',
  actions: [
    { emoji: '🎁', act: 'Đưa cho bé một món quà', answer: 'Thank you!' },
    { emoji: '🦶', act: 'Giả vờ bị bé giẫm vào chân, kêu "Ouch!"', answer: "I'm sorry!" },
    { emoji: '🍪', act: 'Cầm bánh quy, nhìn bé, chờ bé xin', answer: 'Can I have a cookie, please?' },
    { emoji: '🚪', act: 'Đứng chắn lối đi của bé', answer: 'Excuse me!' },
    { emoji: '📦', act: 'Bê một thùng thật nặng, tỏ ra vất vả', answer: 'Can I help you?' },
    { emoji: '💐', act: 'Nói "Thank you!" với bé', answer: "You're welcome!" },
  ],
  myTurn: [
    'When I want something, I say: "___, please."',
    'When someone gives me a present, I say: "___."',
    'When I make a mistake, I say: "___."',
    'When someone says "Thank you", I say: "___."',
  ],
  tips: {
    look: 'Bài này dùng được ngay ngoài đời: cả ngày hôm nay, bé xin gì thì nhắc bé nói "please".',
    sentence: '"please" đứng cuối câu, trước nó có dấu phẩy.',
    ask: 'Đây là thẻ tình huống: bố mẹ nói câu trên thẻ như đang diễn, bé đáp lại.',
    play: 'Act It Out: bố mẹ diễn tình huống, bé nói câu phù hợp.',
  },
};
