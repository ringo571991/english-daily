// Grammar bank lesson for the Hippo contest: should / shouldn't, need, need to. Same format as be-and-ing-lesson.js.
export const SHOULD_LESSON = [
  {
    title: 'should: nên',
    say: ['Khuyên ai đó **nên** làm gì thì dùng **should**. **Không nên** thì dùng **shouldn’t**.'],
    table: [
      ['👍 Nên', 'should', 'You **should** drink water every day.'],
      ['👎 Không nên', 'shouldn’t', 'You **shouldn’t** eat a lot of sweets.'],
    ],
    check: { ask: 'You look very tired. You ___ go to bed now.', options: ['should', 'shouldn’t'], answer: 'should' },
  },
  {
    title: 'Sau should giữ nguyên',
    say: ['**should** giống **can** và **must**: động từ đi sau luôn **giữ nguyên**.'],
    pairs: [
      ['✅', 'He **should sleep**.', 'đúng rồi!'],
      ['❌', 'He shoulds sleep.', 'should không bao giờ thêm **s**'],
      ['❌', 'He should sleeps.', 'động từ sau should không thêm **s**'],
      ['❌', 'He should to sleep.', 'sau should không có **to**'],
    ],
    check: { ask: 'My brother should ___ his room.', options: ['clean', 'cleans', 'to clean'], answer: 'clean' },
  },
  {
    title: 'need: cần một thứ',
    say: ['**need** + đồ vật là **cần thứ đó**. He, she, it thì nhớ thêm **s**: **needs**.'],
    table: [
      ['I, you, we, they', 'need', 'I **need** a pencil.'],
      ['he, she, it', 'needs', 'The dog **needs** some water.'],
    ],
    check: { ask: 'Anna ___ a new bag.', options: ['needs', 'need', 'needing'], answer: 'needs' },
  },
  {
    title: 'need to: cần làm một việc',
    say: ['Cần **làm gì đó** thì thêm **to** vào giữa **need** và động từ.'],
    formula: ['She needs', 'to', 'wear a helmet'],
    formulaLabels: ['ai + need(s)', 'nhớ có to', 'động từ giữ nguyên'],
    note: 'need to có **to**, còn should và must thì **không** có to.',
    check: { ask: 'It’s cold. You need ___ a coat.', options: ['to wear', 'wear', 'wears'], answer: 'to wear' },
  },
  {
    title: 'don’t need to: không cần',
    say: ['**Không cần làm** thì dùng **don’t need to**. He, she, it thì dùng **doesn’t need to**.'],
    table: [
      ['Không cần, nhưng làm cũng được', 'don’t need to', 'It’s Sunday. We **don’t need to** get up early.'],
      ['**Không được** làm', 'mustn’t', 'You **mustn’t** run on the road.'],
    ],
    check: { ask: 'It’s sunny. Tom ___ take a raincoat.', options: ['doesn’t need to', 'don’t need to', 'needs'], answer: 'doesn’t need to' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Từ nào có **to**, từ nào không?'],
    table: [
      ['Phải', 'must', 'You **must stop** at the red light.'],
      ['Cần', 'need to', 'You **need to wash** your hands.'],
      ['Nên', 'should', 'You **should eat** more fruit.'],
      ['Không nên', 'shouldn’t', 'You **shouldn’t shout** in the library.'],
    ],
  },
];

export const SHOULD_GAME = [
  { ask: 'You have a toothache. You ___ see a dentist.', options: ['should', 'shouldn’t'], answer: 'should' },
  { ask: 'She should ___ more vegetables.', options: ['eat', 'eats', 'to eat'], answer: 'eat' },
  { ask: 'We need ___ some milk. The bottle is empty.', options: ['to buy', 'buy', 'buys'], answer: 'to buy' },
  { ask: 'It’s late. You ___ play loud music.', options: ['shouldn’t', 'should'], answer: 'shouldn’t' },
  { ask: 'My cat ___ to see a vet.', options: ['needs', 'need', 'should'], answer: 'needs' },
  { ask: 'There’s no school today. I ___ to wear my uniform.', options: ['don’t need', 'doesn’t need', 'mustn’t'], answer: 'don’t need' },
];
