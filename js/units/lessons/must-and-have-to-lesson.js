// Grammar bank lesson: must, have to, has to, had to. Same format as be-and-ing-lesson.js.
export const MUST_AND_HAVE_TO_LESSON = [
  {
    title: 'must và have to: phải làm',
    say: ['Cả hai đều nghĩa là **phải** làm. Sau đó là động từ **giữ nguyên**.'],
    table: [
      ['Phải', 'must', 'You **must** wash your hands.'],
      ['Phải', 'have to', 'I **have to** get up early.'],
    ],
    note: '**must** thì không có to. **have to** thì phải có **to**.',
    check: { ask: 'You must ___ quiet in the library.', options: ['be', 'to be', 'are'], answer: 'be' },
  },
  {
    title: 'have to hay has to?',
    say: ['**must** thì ai cũng dùng giống nhau. **have to** thì phải nhìn chủ ngữ:'],
    table: [
      ['I · You · We · They', 'have to', 'We **have to** wear a uniform.'],
      ['He · She · It · **một**', 'has to', 'Dad **has to** work today.'],
    ],
    check: { ask: 'My sister ___ do her homework.', options: ['has to', 'have to', 'must to'], answer: 'has to' },
  },
  {
    title: 'Coi chừng! Hai câu “không”',
    say: ['Hai câu này nhìn giống nhau nhưng nghĩa **khác hẳn**:'],
    table: [
      ['**Cấm**, không được làm', 'mustn’t', 'You **mustn’t** play in the road!'],
      ['**Không cần** làm cũng được', 'don’t have to', 'It’s Sunday. We **don’t have to** go to school.'],
    ],
    note: 'He, she, it thì dùng **doesn’t have to**.',
    check: { ask: 'It’s dangerous! You ___ touch that.', options: ['mustn’t', 'don’t have to', 'must'], answer: 'mustn’t' },
  },
  {
    title: 'Hôm qua: had to',
    say: ['Kể chuyện đã qua thì cả must, have to, has to đều dùng **had to**. Ai cũng giống nhau.'],
    table: [
      ['**Hôm nay**', 'has to', 'Today he **has to** get up at six.'],
      ['**Hôm qua**', 'had to', 'Yesterday he **had to** get up at five.'],
    ],
    check: { ask: 'Yesterday I ___ clean my room.', options: ['had to', 'have to', 'must'], answer: 'had to' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Sau must, have to là động từ **giữ nguyên**.'],
    table: [
      ['Phải', 'must / have to', 'I **must** go. She **has to** go.'],
      ['Cấm', 'mustn’t', 'You **mustn’t** shout here.'],
      ['Không cần', 'don’t have to', 'You **don’t have to** come.'],
      ['Đã qua', 'had to', 'We **had to** wait yesterday.'],
    ],
  },
];

export const MUST_AND_HAVE_TO_GAME = [
  { ask: 'I ___ to go to bed now.', options: ['have', 'must', 'has'], answer: 'have' },
  { ask: 'He ___ to wear a helmet.', options: ['has', 'have', 'must'], answer: 'has' },
  { ask: 'You must ___ your teeth every day.', options: ['clean', 'to clean', 'cleaning'], answer: 'clean' },
  { ask: 'Look at the red light! You ___ cross the road now.', options: ['mustn’t', 'must', 'have to'], answer: 'mustn’t' },
  { ask: 'It’s a holiday. I ___ get up early. I can sleep!', options: ['don’t have to', 'must', 'have to'], answer: 'don’t have to' },
  { ask: 'Last night we ___ wait for the bus.', options: ['had to', 'have to', 'has to'], answer: 'had to' },
];
