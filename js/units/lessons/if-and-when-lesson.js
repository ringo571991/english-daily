// Grammar bank lesson for the Hippo contest: if (present, and with will), if or when. Same format as be-and-ing-lesson.js.
export const IF_LESSON = [
  {
    title: 'if: nếu',
    say: ['**if** nghĩa là **nếu**. Nếu chuyện này xảy ra **thì** có chuyện kia.'],
    formula: ['If', 'it rains,', 'we play inside'],
    formulaLabels: ['nếu', 'chuyện này', 'thì chuyện kia'],
    check: { ask: '___ you are hungry, have a banana.', options: ['If', 'But', 'Or'], answer: 'If' },
  },
  {
    title: 'if đứng ở đâu?',
    say: ['**if** đứng đầu câu hay giữa câu đều được. Đứng đầu câu thì có **dấu phẩy** ở giữa.'],
    pairs: [
      ['✅', '**If** I’m tired, I go to bed.', 'có dấu phẩy'],
      ['✅', 'I go to bed **if** I’m tired.', 'không cần dấu phẩy'],
      ['❌', 'If I’m tired, so I go to bed.', 'thừa **so**'],
    ],
    note: 'Tiếng Việt nói “**nếu** … **thì** …”. Tiếng Anh chỉ cần **if**, không thêm so.',
    check: { ask: 'Put on your coat ___ you are cold.', options: ['if', 'but', 'so'], answer: 'if' },
  },
  {
    title: 'Nếu … thì hãy …',
    say: ['Sau phần **if** có thể là lời **dặn dò** hoặc câu có **can, must, should**.'],
    table: [
      ['Dặn làm gì', 'if', '**If** you see a red light, **stop**!'],
      ['Được làm gì', 'if … can', '**If** you finish your homework, you **can** play.'],
      ['Phải làm gì', 'if … must', '**If** you ride a bike, you **must** wear a helmet.'],
    ],
    check: { ask: 'If you are thirsty, ___ some water.', options: ['drink', 'drinks', 'drinking'], answer: 'drink' },
  },
  {
    title: 'if và ngày mai',
    say: ['Nói chuyện **sắp tới**: phần có **if** dùng **hiện tại**, phần còn lại dùng **will**.'],
    pairs: [
      ['✅', 'If it **rains** tomorrow, we **will** stay at home.', 'đúng rồi!'],
      ['❌', 'If it will rain tomorrow, we will stay at home.', 'ngay sau if không dùng **will**'],
    ],
    check: { ask: 'If it ___ sunny tomorrow, we will go to the beach.', options: ['is', 'will be', 'being'], answer: 'is' },
  },
  {
    title: 'if hay when?',
    say: ['**when** (khi): chuyện **chắc chắn** có. **if** (nếu): **có thể có, có thể không**.'],
    table: [
      ['Ngày nào cũng thức dậy', 'when', '**When** I get up, I wash my face.'],
      ['Có thể mưa, có thể không', 'if', '**If** it rains, I take an umbrella.'],
    ],
    check: { ask: '___ I grow up, I want to be a doctor.', options: ['When', 'But', 'Because'], answer: 'When' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['**if** là nếu, **when** là khi.'],
    table: [
      ['Nếu … thì …', 'if', '**If** I’m cold, I put on a sweater.'],
      ['Nếu ngày mai …', 'if … will', '**If** it’s windy, we **will** fly our kites.'],
      ['Khi …', 'when', '**When** I’m at the beach, I eat ice cream.'],
    ],
  },
];

export const IF_GAME = [
  { ask: '___ you don’t know a word, ask your teacher.', options: ['If', 'But', 'So'], answer: 'If' },
  { ask: 'If you are cold, ___ the window.', options: ['close', 'closes', 'closing'], answer: 'close' },
  { ask: 'If it ___ tomorrow, we will watch a film at home.', options: ['rains', 'will rain', 'raining'], answer: 'rains' },
  { ask: 'If we go to the zoo, we ___ see the penguins.', options: ['will', 'are', 'did'], answer: 'will' },
  { ask: '___ I was two, I couldn’t read.', options: ['When', 'But', 'So'], answer: 'When' },
  { ask: 'You can have some cake ___ you eat your vegetables.', options: ['if', 'or', 'but'], answer: 'if' },
];
