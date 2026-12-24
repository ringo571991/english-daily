// Grammar bank lesson: some, any, a lot of, how many, how much. Same format as be-and-ing-lesson.js.
export const SOME_ANY_LESSON = [
  {
    title: 'some và any',
    say: ['Khi không nói rõ có mấy cái, bé dùng **some** hoặc **any**:'],
    table: [
      ['😊 Có', 'some', 'There are **some** apples.'],
      ['🙅 Không có', 'any', 'There aren’t **any** kiwis.'],
      ['❓ Hỏi', 'any', 'Are there **any** eggs?'],
    ],
    note: 'Sau some, any, thứ đếm được phải ở dạng **nhiều**: some apple**s**, some **children**. Thứ không đếm được thì giữ nguyên: some water.',
    check: { ask: 'There isn’t ___ milk in the cup.', options: ['any', 'some'], answer: 'any' },
  },
  {
    title: 'Coi chừng! Mời và xin vẫn dùng some',
    say: ['Câu **mời** và câu **xin** có dấu hỏi, nhưng dùng **some**:'],
    exceptions: [
      ['Mời', 'Would you like **some** cake?', 'mời ăn bánh'],
      ['Xin', 'Can I have **some** water, please?', 'xin nước uống'],
    ],
    check: { ask: 'Thirsty? Would you like ___ lemonade?', options: ['some', 'many', 'an'], answer: 'some' },
  },
  {
    title: 'Có rất nhiều: a lot of',
    say: ['**a lot of** hay **lots of** nghĩa là **rất nhiều**. Đếm được hay không đều dùng được.'],
    table: [
      ['Đếm được', 'a lot of', 'There **are a lot of** oranges.'],
      ['Không đếm được', 'a lot of', 'There **is a lot of** rice.'],
    ],
    check: { ask: 'There are a lot ___ trees in the forest.', options: ['of', 'to', 'some'], answer: 'of' },
  },
  {
    title: 'Hỏi: bao nhiêu?',
    say: ['**Bao nhiêu** có hai cách hỏi. Bé xem thứ đó có **đếm được** không.'],
    table: [
      ['Đếm được: một, hai, ba…', 'How many', '**How many** eggs are there? Six.'],
      ['Không đếm được', 'How much', '**How much** milk is there? Two bottles.'],
      ['Hỏi giá tiền', 'How much', '**How much** is this kite? It’s five pounds.'],
    ],
    note: 'Sau **How many** luôn là từ chỉ nhiều: How many egg**s**, How many **children**.',
    check: { ask: 'How ___ sisters have you got?', options: ['many', 'much'], answer: 'many' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Có, không có hay hỏi? Đếm được hay không?'],
    table: [
      ['Có · mời · xin', 'some', 'I’ve got **some** sweets.'],
      ['Không có · hỏi', 'any', 'I haven’t got **any** sweets.'],
      ['Đếm được', 'How many', '**How many** books?'],
      ['Không đếm được', 'How much', '**How much** water?'],
    ],
  },
];

export const SOME_ANY_GAME = [
  { ask: 'There are ___ carrots in the box. Look!', options: ['some', 'any', 'much'], answer: 'some' },
  { ask: 'We haven’t got ___ bread.', options: ['any', 'some', 'many'], answer: 'any' },
  { ask: 'How ___ water do you drink every day?', options: ['much', 'many'], answer: 'much' },
  { ask: 'How ___ children are in your class?', options: ['many', 'much'], answer: 'many' },
  { ask: 'Can I have ___ grapes, please?', options: ['some', 'a', 'much'], answer: 'some' },
  { ask: 'There ___ a lot of people at the funfair.', options: ['are', 'is'], answer: 'are' },
];
