// Grammar lesson for Movers unit 6: comparing two people or things (-er than, more … than).
// Same format as be-and-ing-lesson.js.
export const COMPARATIVE_LESSON = [
  {
    title: 'So sánh hai bên',
    picture: 'game',
    say: ['Đặt **hai** người, con vật hay đồ vật cạnh nhau, xem bên nào **hơn**. Tiếng Việt nói “cao **hơn**”, tiếng Anh thêm **er** vào sau từ, rồi đến **than**.'],
    formula: ['Dad is', 'taller than', 'me'],
    formulaLabels: ['bên thứ nhất', 'cao hơn', 'bên thứ hai'],
    note: '**than** đứng ngay trước bên thứ hai. Đừng quên **am / is / are** nhé: Dad **is** taller than me.',
    check: { ask: 'An elephant is bigger ___ a dog.', options: ['than', 'then', 'that'], answer: 'than' },
  },
  {
    title: 'Cách 1: thêm -er',
    say: ['Phần lớn từ ngắn, đọc một tiếng: thêm **er** vào cuối.'],
    spelling: [['tall', 'tall', 'er'], ['short', 'short', 'er'], ['long', 'long', 'er'], ['young', 'young', 'er']],
    note: 'Từ đã có sẵn chữ **e** ở cuối thì chỉ thêm **r**: nice → nice**r**, large → large**r**.',
    check: { ask: 'old → ___', options: ['older', 'oldder', 'more old'], answer: 'older' },
  },
  {
    title: 'Cách 2: nhân đôi chữ cuối',
    picture: 'crocodile',
    say: ['Từ ngắn, cuối từ là **một nguyên âm** (a, e, i, o, u) rồi **một phụ âm**: viết phụ âm cuối **hai lần**, rồi thêm **er**.'],
    spelling: [['big', 'big', 'g', 'er'], ['hot', 'hot', 't', 'er'], ['fat', 'fat', 't', 'er'], ['thin', 'thin', 'n', 'er']],
    check: { ask: 'big → ___', options: ['bigger', 'biger', 'more big'], answer: 'bigger' },
  },
  {
    title: 'Coi chừng! Không nhân đôi',
    say: ['Những từ này cũng ngắn, nhưng chỉ thêm **er** thôi:'],
    exceptions: [
      ['cold', 'cold**er**', 'cuối từ có **hai phụ âm**: l, d'],
      ['clean', 'clean**er**', 'trước chữ n có **hai nguyên âm**: e, a'],
      ['slow', 'slow**er**', 'cuối từ là **w** thì không nhân đôi'],
    ],
    check: { ask: 'weak → ___', options: ['weaker', 'weakker', 'weakier'], answer: 'weaker' },
  },
  {
    title: 'Cách 3: đổi y thành i',
    say: ['Từ kết thúc bằng **phụ âm + y**: đổi **y** thành **i**, rồi thêm **er**.'],
    spelling: [['happy', 'happ', 'i', 'er'], ['funny', 'funn', 'i', 'er'], ['easy', 'eas', 'i', 'er'], ['noisy', 'nois', 'i', 'er']],
    note: 'Trước **y** là nguyên âm thì giữ nguyên **y**: grey → grey**er**.',
    check: { ask: 'windy → ___', options: ['windier', 'windyer', 'more windier'], answer: 'windier' },
  },
  {
    title: 'Cách 4: từ dài dùng more',
    picture: 'lizard',
    say: ['Từ dài, đọc từ **ba tiếng** trở lên: không thêm er. Đặt **more** ở phía trước.'],
    table: [
      ['beau-ti-ful', 'more', 'Lizards are **more beautiful than** crocodiles.'],
      ['dan-ger-ous', 'more', 'A lion is **more dangerous than** a cat.'],
    ],
    note: 'Một số từ hai tiếng cũng dùng **more**: **more** boring, **more** careful.',
    check: { ask: 'This film is ___ than that film.', options: ['more exciting', 'excitinger', 'more excitinger'], answer: 'more exciting' },
  },
  {
    title: 'Ba từ đặc biệt',
    say: ['Ba từ này **không theo cách nào** cả. Bé học thuộc nhé:'],
    exceptions: [
      ['good', '**better**', 'tốt → tốt hơn (không nói gooder)'],
      ['bad', '**worse**', 'tệ → tệ hơn (không nói badder)'],
      ['many', '**more**', 'nhiều → nhiều hơn'],
    ],
    check: { ask: 'My picture is good, but your picture is ___!', options: ['better', 'gooder', 'more good'], answer: 'better' },
  },
  {
    title: 'Coi chừng! Lỗi hay gặp',
    say: ['Mỗi câu ❌ sai ở đâu?'],
    pairs: [
      ['❌', 'I’m more taller than you.', 'đã có **er** thì bỏ **more**'],
      ['❌', 'I’m tall than you.', 'thiếu **er**'],
      ['❌', 'I taller than you.', 'thiếu **am**'],
      ['✅', 'I**’m** tall**er than** you.', 'đủ hết rồi!'],
    ],
    check: { ask: 'Câu nào đúng?', options: ['She is older than me.', 'She is more older than me.', 'She is old than me.'], answer: 'She is older than me.' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Có **hai** bên để so sánh → … **than** …'],
    table: [
      ['Từ ngắn', '-er', 'tall → tall**er than**'],
      ['Ngắn, 1 nguyên âm + 1 phụ âm', 'nhân đôi', 'big → big**ger than**'],
      ['Phụ âm + **y**', 'y → i', 'happy → happ**ier than**'],
      ['Từ dài', 'more', 'beautiful → **more** beautiful **than**'],
      ['Đặc biệt', 'học thuộc', 'good → **better than**'],
    ],
  },
];

export const COMPARATIVE_GAME = [
  { ask: 'long → ___', options: ['longer', 'longger', 'more long'], answer: 'longer' },
  { ask: 'hot → ___', options: ['hotter', 'hoter', 'more hot'], answer: 'hotter' },
  { ask: 'funny → ___', options: ['funnier', 'funnyer', 'funner'], answer: 'funnier' },
  { ask: 'bad → ___', options: ['worse', 'badder', 'more bad'], answer: 'worse' },
  { ask: 'The man is ___ than the girls.', options: ['taller', 'tall', 'more taller'], answer: 'taller', picture: 'man' },
  { ask: 'A crocodile is ___ than a lizard.', options: ['bigger', 'biger', 'big'], answer: 'bigger', picture: 'crocodile' },
  { ask: 'I think lizards are ___ than crocodiles.', options: ['more beautiful', 'beautifuller', 'beautiful'], answer: 'more beautiful', picture: 'lizard' },
  { ask: 'A car is quicker ___ a bike.', options: ['than', 'then', 'from'], answer: 'than' },
];
