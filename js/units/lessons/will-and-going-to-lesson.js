// Grammar bank lesson for the Hippo contest: will / won't, be going to. Same format as be-and-ing-lesson.js.
export const WILL_LESSON = [
  {
    title: 'will: sẽ',
    say: ['Chuyện **chưa xảy ra** mà mình **đoán**, **hy vọng** hay **hứa** thì dùng **will**. Muốn nói **sẽ không** thì dùng **won’t**.'],
    table: [
      ['🌤️ Đoán', 'will', 'I think it **will** be hot tomorrow.'],
      ['🤝 Hứa', 'will', 'I **will** help you, Mum.'],
      ['🙅 Sẽ không', 'won’t', 'I **won’t** be late.'],
    ],
    check: { ask: 'I hope it ___ be windy tomorrow. I have a new kite!', options: ['will', 'is', 'did'], answer: 'will' },
  },
  {
    title: 'Sau will giữ nguyên',
    say: ['**will** giống **can**: ai cũng dùng như nhau, và động từ đi sau luôn **giữ nguyên**.'],
    pairs: [
      ['✅', 'She **will come**.', 'đúng rồi!'],
      ['❌', 'She wills come.', 'will không bao giờ thêm **s**'],
      ['❌', 'She will comes.', 'động từ sau will không thêm **s**'],
      ['❌', 'She will to come.', 'sau will không có **to**'],
    ],
    note: 'Sau will, **am, is, are** đều đổi thành **be**: It will **be** sunny. Khi nói nhanh, I will thành **I’ll**.',
    check: { ask: 'The film will ___ good.', options: ['be', 'is', 'being'], answer: 'be' },
  },
  {
    title: 'be going to: định làm',
    say: ['Việc mình **đã định làm** từ trước thì dùng **am / is / are + going to**.'],
    formula: ['I am', 'going to', 'visit my grandma'],
    formulaLabels: ['ai + am, is, are', 'định', 'động từ giữ nguyên'],
    check: { ask: 'We ___ going to make a cake. We have the eggs and the sugar.', options: ['are', 'is', 'am'], answer: 'are' },
  },
  {
    title: 'Đừng quên am, is, are',
    say: ['Chọn **am, is, are** theo người, giống như câu đang làm (-ing).'],
    pairs: [
      ['✅', 'He **is going to play** tennis.', 'đủ cả ba phần'],
      ['❌', 'He going to play tennis.', 'thiếu **is**'],
      ['❌', 'He is going play tennis.', 'thiếu **to**'],
      ['❌', 'He is going to plays tennis.', 'động từ sau to không thêm **s**'],
    ],
    check: { ask: 'My dad ___ paint the door.', options: ['is going to', 'going to', 'is going'], answer: 'is going to' },
  },
  {
    title: 'going to có hai nghĩa',
    say: ['Nhìn từ đứng **sau to**: là **nơi chốn** hay là **động từ**?'],
    table: [
      ['📍 Đang đi **đến đâu**', 'to + nơi', 'I’m going to **the zoo**.'],
      ['🗓️ Định **làm gì**', 'to + động từ', 'I’m going to **see** the lions.'],
    ],
    check: { ask: 'After lunch, I’m going to ___ a picture.', options: ['draw', 'draws', 'drawing'], answer: 'draw' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Cả hai cách, động từ đi sau đều **giữ nguyên**.'],
    table: [
      ['Đoán, hy vọng, hứa', 'will / won’t', 'It **will be** sunny. I **won’t be** late.'],
      ['Đã định làm', 'be going to', 'She **is going to buy** a hat.'],
      ['Hỏi', 'Will…? Are you…?', '**Will** it rain? **Are you going to** swim?'],
    ],
    note: 'Nhiều câu dùng cách nào cũng được, nên bé cứ xem kỹ **dạng của từ** trước khi chọn.',
  },
];

export const WILL_GAME = [
  { ask: 'I hope our team will ___ the game.', options: ['win', 'wins', 'to win'], answer: 'win' },
  { ask: 'They ___ going to watch a film.', options: ['are', 'is', 'will'], answer: 'are' },
  { ask: 'Don’t worry. I ___ forget your birthday.', options: ['won’t', 'am not', 'isn’t'], answer: 'won’t' },
  { ask: 'Lucy is going to ___ her uncle.', options: ['visit', 'visits', 'visiting'], answer: 'visit' },
  { ask: 'I think tomorrow will ___ cloudy.', options: ['be', 'is', 'are'], answer: 'be' },
  { ask: 'I’m going ___ a sandcastle.', options: ['to build', 'build', 'to builds'], answer: 'to build' },
];
