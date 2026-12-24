// Grammar bank lesson: can / can't, could / couldn't. Same format as be-and-ing-lesson.js.
export const CAN_AND_COULD_LESSON = [
  {
    title: 'can: biết làm, làm được',
    say: ['**can** nghĩa là biết làm hoặc làm được. **can’t** là không biết làm, không làm được.'],
    table: [
      ['😊 Làm được', 'can', 'A parrot **can** fly.'],
      ['🙅 Không làm được', 'can’t', 'A dog **can’t** fly.'],
    ],
    check: { ask: 'Fish ___ swim.', options: ['can', 'can’t'], answer: 'can' },
  },
  {
    title: 'Ai cũng dùng can',
    say: ['Tin vui: chủ ngữ nào cũng là **can**, và động từ đi sau luôn **giữ nguyên**.'],
    pairs: [
      ['✅', 'She **can swim**.', 'đúng rồi!'],
      ['❌', 'She cans swim.', 'can không bao giờ thêm **s**'],
      ['❌', 'She can swims.', 'động từ sau can không thêm **s**'],
      ['❌', 'She can to swim.', 'sau can không có **to**'],
    ],
    check: { ask: 'My brother can ___ a bike.', options: ['ride', 'rides', 'riding'], answer: 'ride' },
  },
  {
    title: 'Hỏi và nhờ',
    say: ['Đưa **Can** lên đầu câu để hỏi. **Can** còn dùng để **xin phép** hoặc **nhờ** người khác.'],
    table: [
      ['Hỏi biết làm không', 'Can you', '**Can you** swim? Yes, I **can**.'],
      ['Xin phép', 'Can I', '**Can I** have an apple, please?'],
      ['Nhờ giúp', 'Can you', '**Can you** help me, please?'],
    ],
    check: { ask: 'Can he dance? – No, he ___.', options: ['can’t', 'isn’t', 'doesn’t'], answer: 'can’t' },
  },
  {
    title: 'Ngày trước: could',
    say: ['Kể chuyện **ngày trước** biết làm hay không thì **can** đổi thành **could**, **can’t** đổi thành **couldn’t**.'],
    table: [
      ['**Bây giờ**', 'can', 'Now I **can** draw a map.'],
      ['**Lúc 3 tuổi**', 'couldn’t', 'When I was three, I **couldn’t** draw a map.'],
    ],
    note: 'Động từ sau **could** cũng giữ nguyên: could **swim**, không nói could swam. Bé cũng sẽ gặp **Could you…?** để nhờ lịch sự, lúc đó không phải chuyện ngày trước.',
    check: { ask: 'When I was a baby, I ___ walk. Now I can!', options: ['couldn’t', 'can’t', 'can'], answer: 'couldn’t' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Sau can, could là động từ **giữ nguyên**, ai cũng dùng giống nhau.'],
    table: [
      ['Bây giờ', 'can / can’t', 'He **can** swim. He **can’t** fly.'],
      ['Ngày trước', 'could / couldn’t', 'He **couldn’t** swim when he was two.'],
      ['Hỏi', 'Can…?', '**Can** he swim? Yes, he **can**.'],
    ],
  },
];

export const CAN_AND_COULD_GAME = [
  { ask: 'Elephants ___ fly.', options: ['can’t', 'can'], answer: 'can’t' },
  { ask: 'My sister can ___ the piano.', options: ['play', 'plays', 'to play'], answer: 'play' },
  { ask: '___ I have some water, please?', options: ['Can', 'Am', 'Does'], answer: 'Can' },
  { ask: 'Now I can read. When I was two, I ___ read.', options: ['couldn’t', 'can’t', 'could'], answer: 'couldn’t' },
  { ask: 'Can they swim? – Yes, they ___.', options: ['can', 'are', 'do'], answer: 'can' },
  { ask: 'When he was five, he could ___.', options: ['swim', 'swam', 'swims'], answer: 'swim' },
];
