// Grammar bank lesson: and, but, or, because, so, to (purpose), before, after.
// Same format as be-and-ing-lesson.js.
export const BECAUSE_BUT_LESSON = [
  {
    title: 'and, but, or',
    say: ['Ba từ nhỏ để nối hai ý lại với nhau:'],
    table: [
      ['**Và**: thêm ý nữa', 'and', 'I like cats **and** dogs.'],
      ['**Nhưng**: hai ý trái nhau', 'but', 'I like cats, **but** I don’t like bats.'],
      ['**Hay, hoặc**: chọn một', 'or', 'Do you want tea **or** milk?'],
    ],
    check: { ask: 'It’s sunny, ___ it’s very cold.', options: ['but', 'or', 'because'], answer: 'but' },
  },
  {
    title: 'because: bởi vì',
    say: ['Trả lời câu hỏi **Why?** (tại sao) thì dùng **because** (bởi vì).'],
    formula: ['She’s crying', 'because', 'her bear is dirty'],
    formulaLabels: ['chuyện gì', 'bởi vì', 'lý do'],
    check: { ask: 'I’m tired ___ I got up at five.', options: ['because', 'but', 'or'], answer: 'because' },
  },
  {
    title: 'so: vì vậy, nên',
    say: ['**so** đi ngược với because: **lý do** đứng trước, **chuyện xảy ra** đứng sau.'],
    table: [
      ['Chuyện ← lý do', 'because', 'I put on my coat **because** it was cold.'],
      ['Lý do → chuyện', 'so', 'It was cold, **so** I put on my coat.'],
    ],
    note: 'Tiếng Việt nói “**vì** … **nên** …” cả hai từ. Tiếng Anh chỉ dùng **một**: because hoặc so.',
    check: { ask: 'It was raining, ___ we stayed at home.', options: ['so', 'because', 'or'], answer: 'so' },
  },
  {
    title: 'to: để làm gì',
    say: ['**to** + động từ giữ nguyên cho biết mình làm việc đó **để làm gì**.'],
    table: [
      ['Đến sở thú để…', 'to', 'We went to the zoo **to see** the lions.'],
      ['Ra chợ để…', 'to', 'Mum goes to the market **to buy** fruit.'],
    ],
    check: { ask: 'I went to the library ___ a book.', options: ['to get', 'get', 'because'], answer: 'to get' },
  },
  {
    title: 'before và after',
    say: ['Việc nào trước, việc nào sau?'],
    table: [
      ['**Trước khi**', 'before', 'Wash your hands **before** dinner.'],
      ['**Sau khi**', 'after', 'I clean my teeth **after** breakfast.'],
    ],
    check: { ask: 'Take off your shoes ___ you go to bed.', options: ['before', 'after'], answer: 'before' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Hai ý liên quan với nhau thế nào?'],
    table: [
      ['Thêm · trái nhau · chọn', 'and · but · or', 'big **but** quiet, tea **or** milk'],
      ['Lý do', 'because', 'I’m happy **because** it’s Sunday.'],
      ['Vì vậy', 'so', 'It’s Sunday, **so** I’m happy.'],
      ['Để làm gì', 'to', 'I’m going out **to play**.'],
    ],
  },
];

export const BECAUSE_BUT_GAME = [
  { ask: 'I can swim, ___ I can’t dive.', options: ['but', 'because', 'or'], answer: 'but' },
  { ask: 'She’s happy ___ it’s her birthday.', options: ['because', 'but', 'or'], answer: 'because' },
  { ask: 'I was hungry, ___ I made a sandwich.', options: ['so', 'because', 'or'], answer: 'so' },
  { ask: 'Is it a kitten ___ a puppy?', options: ['or', 'but', 'so'], answer: 'or' },
  { ask: 'He went to the shop ___ some milk.', options: ['to buy', 'buy', 'buys'], answer: 'to buy' },
  { ask: 'We go to school ___ breakfast. First we eat, then we go.', options: ['after', 'before'], answer: 'after' },
];
