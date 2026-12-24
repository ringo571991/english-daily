// Grammar bank lesson: suggesting, offering and asking politely. Same format as be-and-ing-lesson.js.
export const SUGGESTIONS_LESSON = [
  {
    title: 'Rủ bạn cùng làm',
    say: ['Có ba cách rủ bạn. Để ý từ đứng **ngay sau**:'],
    table: [
      ['Mình cùng … đi!', 'Let’s', '**Let’s play** a game!'],
      ['Mình … nhé?', 'Shall we', '**Shall we play** a game?'],
      ['Hay là …?', 'How about', '**How about** play**ing** a game?'],
    ],
    note: 'Sau Let’s, Shall we là động từ **giữ nguyên**. Sau How about, việc làm phải thêm **ing**. (How about you? nghĩa là “Còn bạn thì sao?”)',
    check: { ask: 'Let’s ___ to the park!', options: ['go', 'going', 'to go'], answer: 'go' },
  },
  {
    title: 'Trả lời khi được rủ',
    say: ['Đồng ý hay không, bé cũng nói lịch sự:'],
    table: [
      ['😊 Đồng ý', '👍', 'Good idea!'],
      ['😊 Đồng ý', '👍', 'OK! Come on!'],
      ['🙅 Không', '👎', 'Sorry, I can’t. I’m busy.'],
      ['🙅 Không', '👎', 'No, thanks.'],
    ],
    check: { ask: 'Shall we have a picnic? – ___', options: ['Good idea!', 'It’s a picnic.', 'At six o’clock.'], answer: 'Good idea!' },
  },
  {
    title: 'Mời và đề nghị giúp',
    say: ['**Would you like** để mời. **Shall I** để đề nghị giúp người khác.'],
    table: [
      ['Mời ăn, uống', 'Would you like', '**Would you like** some cake? Yes, please.'],
      ['Để tớ giúp nhé?', 'Shall I', '**Shall I** carry your bag? Thank you!'],
    ],
    check: { ask: 'It’s hot in here. ___ I open the window?', options: ['Shall', 'Would', 'Am'], answer: 'Shall' },
  },
  {
    title: 'Nhờ một cách lịch sự',
    say: ['**Could you** lịch sự hơn **Can you**. Nhớ thêm **please**.'],
    table: [
      ['Nhờ giúp', 'Could you', '**Could you** help me, please?'],
      ['Chưa nghe rõ', 'Can you', '**Can you** say that again, please?'],
      ['Hỏi cách viết', 'How do you', '**How do you** spell “helicopter”?'],
    ],
    check: { ask: 'Could you ___ the door, please?', options: ['open', 'opens', 'opening'], answer: 'open' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Rủ, mời hay nhờ?'],
    table: [
      ['Rủ', 'Let’s / Shall we', '**Let’s** go! **Shall we** go?'],
      ['Rủ', 'How about', '**How about** go**ing** out?'],
      ['Mời', 'Would you like', '**Would you like** some tea?'],
      ['Nhờ', 'Could you', '**Could you** help me, please?'],
    ],
  },
];

export const SUGGESTIONS_GAME = [
  { ask: 'Shall we ___ a film?', options: ['watch', 'watching', 'watches'], answer: 'watch' },
  { ask: 'How about ___ a cake?', options: ['making', 'make', 'to make'], answer: 'making' },
  { ask: '___ you like a drink? – Yes, please.', options: ['Would', 'Shall', 'Let’s'], answer: 'Would' },
  { ask: 'I can’t reach it. ___ you help me, please?', options: ['Could', 'Shall', 'Are'], answer: 'Could' },
  { ask: '___ play hide and seek!', options: ['Let’s', 'Would you', 'How about'], answer: 'Let’s' },
];
