// Grammar bank lesson: adverbs of manner (slow → slowly). Same format as be-and-ing-lesson.js.
export const ADVERBS_LESSON = [
  {
    title: 'Thế nào? Làm như thế nào?',
    say: ['Một từ tả **người hay vật**, một từ tả **cách làm việc**. Tiếng Anh thêm **ly** để đổi từ thứ nhất thành từ thứ hai.'],
    table: [
      ['Con rùa thế nào?', 'slow', 'The tortoise is **slow**.'],
      ['Nó đi như thế nào?', 'slowly', 'It walks **slowly**.'],
    ],
    note: 'Từ tả cách làm thường đứng **sau** việc làm: walks slowly, sings loudly.',
    check: { ask: 'She is singing ___.', options: ['loudly', 'loud song', 'is loud'], answer: 'loudly' },
  },
  {
    title: 'Thêm -ly thế nào?',
    say: ['Phần lớn chỉ thêm **ly**. Từ kết thúc bằng **phụ âm + y** thì đổi **y** thành **i**.'],
    spelling: [['quick', 'quick', 'ly'], ['bad', 'bad', 'ly'], ['careful', 'careful', 'ly'], ['happy', 'happ', 'i', 'ly']],
    note: 'careful đã có một chữ **l**, thêm **ly** nữa nên thành hai chữ l: careful**ly**.',
    check: { ask: 'quiet → ___', options: ['quietly', 'quietily', 'quitely'], answer: 'quietly' },
  },
  {
    title: 'Coi chừng! Từ đặc biệt',
    say: ['Hai từ này **không** thêm ly:'],
    exceptions: [
      ['good', '**well**', 'She sings **well**. Không nói She sings good hay goodly.'],
      ['fast', '**fast**', 'He runs **fast**. Giữ nguyên, không có fastly.'],
    ],
    check: { ask: 'My brother is good at swimming. He swims ___.', options: ['well', 'goodly', 'good'], answer: 'well' },
  },
  {
    title: 'Chọn từ nào?',
    say: ['Sau **am, is, are** thì tả người, vật: **không** có ly. Sau việc làm thì tả cách làm: **có** ly.'],
    pairs: [
      ['✅', 'The driver **is careful**.', 'tả bác tài'],
      ['✅', 'He **drives carefully**.', 'tả cách lái'],
      ['❌', 'He drives careful.', 'sau **drives** phải có ly'],
      ['❌', 'He is carefully.', 'sau **is** thì bỏ ly'],
    ],
    note: 'Sau **feel, look, smell** cũng là tả người, vật nên không có ly: I feel **happy**. You look **sad**.',
    check: { ask: 'The girl is ___. She talks quietly.', options: ['quiet', 'quietly'], answer: 'quiet' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Tả người, vật hay tả cách làm?'],
    table: [
      ['Người, vật (sau am, is, are, feel, look)', 'slow', 'The car is **slow**.'],
      ['Cách làm (sau việc làm)', 'slow + ly', 'He drives **slowly**.'],
      ['Đặc biệt', 'học thuộc', 'good → **well**, fast → **fast**'],
    ],
  },
];

export const ADVERBS_GAME = [
  { ask: 'loud → ___', options: ['loudly', 'loudily', 'loudy'], answer: 'loudly' },
  { ask: 'happy → ___', options: ['happily', 'happyly', 'happly'], answer: 'happily' },
  { ask: 'He is a bad singer. He sings ___.', options: ['badly', 'bad', 'well'], answer: 'badly' },
  { ask: 'The baby is asleep. Please talk ___.', options: ['quietly', 'quiet', 'loudly'], answer: 'quietly' },
  { ask: 'My mum is a good cook. She cooks ___.', options: ['well', 'good', 'goodly'], answer: 'well' },
  { ask: 'This bus is very ___.', options: ['slow', 'slowly'], answer: 'slow' },
];
