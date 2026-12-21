// Topic 4 · Choosing My Clothes (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 4,
  title: 'Choosing My Clothes',
  icon: '👕',
  sticker: '🧢',
  words: [
    { emoji: '👕', text: 'T-shirt' },
    { emoji: '👔', text: 'shirt' },
    { emoji: '👖', text: 'trousers' },
    { emoji: '🩳', text: 'shorts' },
    { emoji: '👗', text: 'dress' },
    { emoji: '🧥', text: 'jacket' },
    { emoji: '🧦', text: 'socks' },
    { emoji: '👟', text: 'shoes' },
    { emoji: '🧢', text: 'cap' },
    { emoji: '🧣', text: 'scarf' },
  ],
  sentences: [
    {
      before: 'Today I want to wear my', after: '.',
      options: [{ emoji: '👕', text: 'blue T-shirt' }, { emoji: '👗', text: 'pink dress' }, { emoji: '🩳', text: 'green shorts' }, { emoji: '🧥', text: 'red jacket' }],
    },
    {
      before: 'It is hot today, so I wear', after: '.',
      options: [{ emoji: '🩳', text: 'shorts' }, { emoji: '👕', text: 'a T-shirt' }, { emoji: '🧢', text: 'a cap' }],
    },
    {
      before: 'It is cold today, so I wear', after: '.',
      options: [{ emoji: '🧥', text: 'a jacket' }, { emoji: '🧣', text: 'a scarf' }, { emoji: '🧦', text: 'warm socks' }],
    },
    {
      before: 'For school, I wear', after: '.',
      options: [{ emoji: '👔', text: 'a white shirt' }, { emoji: '👖', text: 'blue trousers' }, { emoji: '👟', text: 'black shoes' }],
    },
    {
      before: 'Then, I put on my', after: '.',
      options: [{ emoji: '🧦', text: 'socks' }, { emoji: '👟', text: 'shoes' }, { emoji: '🧢', text: 'cap' }, { emoji: '🧥', text: 'jacket' }],
    },
  ],
  questions: [
    { ask: 'What are you wearing today?', answer: "I'm wearing a … and …" },
    { ask: 'What color is your T-shirt?', answer: "It's …" },
    { ask: 'What do you wear when it is cold?', answer: 'When it is cold, I wear …' },
    { ask: 'What do you wear to school?', answer: 'I wear my school uniform: a … and …' },
    { ask: 'What are your favorite clothes?', answer: 'My favorite clothes are my …' },
    { ask: 'Who chooses your clothes?', answer: 'I choose my clothes. / My mom chooses my clothes.' },
  ],
  orders: [
    {
      title: 'How I get dressed',
      steps: [
        { emoji: '🪟', text: 'Look out of the window at the weather' },
        { emoji: '🚪', text: 'Open the wardrobe' },
        { emoji: '👕', text: 'Choose my T-shirt and trousers' },
        { emoji: '🧺', text: 'Take off my pyjamas and fold them' },
        { emoji: '👖', text: 'Put on my T-shirt and trousers' },
        { emoji: '🧦', text: 'Put on my socks' },
        { emoji: '🪞', text: 'Look in the mirror' },
        { emoji: '🙌', text: 'Say "I\'m ready!"' },
      ],
    },
  ],
  myTurn: [
    'Today the weather is ___.',
    'I open the wardrobe and I choose ___.',
    'First, I take off my pyjamas.',
    'Then, I put on my ___ and my ___.',
    'Next, I put on my ___.',
    'Finally, I look in the mirror. I look ___!',
  ],
  tips: {
    look: 'Mang quần áo thật của bé ra, bé cầm từng món và nói tên.',
    sentence: 'Khuyến khích bé thêm màu vào trước tên đồ: "my blue T-shirt", "my red jacket".',
    ask: '"What are you wearing?" là câu hỏi hiện tại tiếp diễn, trả lời "I\'m wearing…". Bé chỉ cần nhắc lại khung câu, chưa cần giải thích ngữ pháp.',
    play: 'Sáng mai lúc thay đồ thật, cho bé vừa làm vừa nói từng bước như trong trò Put in Order.',
    myTurn: 'Dùng đủ First → Then → Next → Finally để bé kể được chi tiết từng bước.',
  },
};
