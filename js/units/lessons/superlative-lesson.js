// Grammar lesson for Movers unit 8: the best of a group (the -est, the most …), after the
// comparative of unit 6. Same format as be-and-ing-lesson.js.
export const SUPERLATIVE_LESSON = [
  {
    title: 'Hơn hay nhất?',
    picture: 'animals',
    say: ['Ở bài 6, bé so sánh **hai** bên: cao **hơn**. Bây giờ có **cả nhóm**, từ ba trở lên, bé tìm bạn cao **nhất**.'],
    table: [
      ['Hai bên: **hơn**', '-er than', 'A giraffe is tall**er than** an elephant.'],
      ['Cả nhóm: **nhất**', 'the -est', 'The giraffe is **the** tall**est** animal here.'],
    ],
    note: 'Nói **nhất** thì nhớ đặt **the** ở trước: **the** tallest.',
    check: { ask: 'There are ten boys. Tom is the ___ boy.', options: ['tallest', 'taller', 'tall'], answer: 'tallest' },
  },
  {
    title: 'Cách 1: thêm -est',
    say: ['Phần lớn từ ngắn, đọc một tiếng: thêm **est** vào cuối. Nhớ có **the** ở trước.'],
    spelling: [['tall', 'tall', 'est'], ['cold', 'cold', 'est'], ['long', 'long', 'est'], ['strong', 'strong', 'est']],
    note: 'Từ đã có sẵn chữ **e** ở cuối thì chỉ thêm **st**: nice → the nice**st**, large → the large**st**.',
    check: { ask: 'old → the ___', options: ['oldest', 'olddest', 'most old'], answer: 'oldest' },
  },
  {
    title: 'Cách 2: nhân đôi chữ cuối',
    picture: 'hot',
    say: ['Giống bài 6: từ ngắn, cuối từ là **một nguyên âm + một phụ âm** thì viết phụ âm cuối **hai lần**, rồi thêm **est**.'],
    spelling: [['hot', 'hot', 't', 'est'], ['big', 'big', 'g', 'est'], ['fat', 'fat', 't', 'est'], ['thin', 'thin', 'n', 'est']],
    check: { ask: 'big → the ___', options: ['biggest', 'bigest', 'most big'], answer: 'biggest' },
  },
  {
    title: 'Coi chừng! Không nhân đôi',
    say: ['Những từ này cũng ngắn, nhưng chỉ thêm **est** thôi:'],
    exceptions: [
      ['cold', 'the cold**est**', 'cuối từ có **hai phụ âm**: l, d'],
      ['clean', 'the clean**est**', 'trước chữ n có **hai nguyên âm**: e, a'],
      ['slow', 'the slow**est**', 'cuối từ là **w** thì không nhân đôi'],
    ],
    check: { ask: 'weak → the ___', options: ['weakest', 'weakkest', 'weakiest'], answer: 'weakest' },
  },
  {
    title: 'Cách 3: đổi y thành i',
    picture: 'windy',
    say: ['Từ kết thúc bằng **phụ âm + y**: đổi **y** thành **i**, rồi thêm **est**.'],
    spelling: [['windy', 'wind', 'i', 'est'], ['happy', 'happ', 'i', 'est'], ['funny', 'funn', 'i', 'est'], ['busy', 'bus', 'i', 'est']],
    check: { ask: 'easy → the ___', options: ['easiest', 'easyest', 'most easiest'], answer: 'easiest' },
  },
  {
    title: 'Cách 4: từ dài dùng the most',
    picture: 'rabbit',
    say: ['Từ dài thì không thêm est. Đặt **the most** ở phía trước.'],
    table: [
      ['beau-ti-ful', 'the most', 'Rabbits are **the most beautiful** animals.'],
      ['dan-ger-ous', 'the most', 'It’s **the most dangerous** snake in the world.'],
    ],
    note: 'Hai bên thì dùng **more**, cả nhóm thì dùng **the most**.',
    check: { ask: 'It’s the ___ film of the year.', options: ['most exciting', 'more exciting', 'excitingest'], answer: 'most exciting' },
  },
  {
    title: 'Ba từ đặc biệt',
    say: ['Học thuộc cả bộ ba: bình thường, **hơn**, **nhất**.'],
    exceptions: [
      ['good, better', 'the **best**', 'tốt, tốt hơn, **tốt nhất**'],
      ['bad, worse', 'the **worst**', 'tệ, tệ hơn, **tệ nhất**'],
      ['many, more', 'the **most**', 'nhiều, nhiều hơn, **nhiều nhất**'],
    ],
    check: { ask: 'This is the ___ cake in the world. Yum!', options: ['best', 'goodest', 'better'], answer: 'best' },
  },
  {
    title: 'Coi chừng! Lỗi hay gặp',
    say: ['Mỗi câu ❌ sai ở đâu?'],
    pairs: [
      ['❌', 'He is tallest boy.', 'thiếu **the**'],
      ['❌', 'He is the most tallest boy.', 'đã có **est** thì bỏ **most**'],
      ['❌', 'He is the taller boy in the class.', 'cả lớp thì dùng **est**'],
      ['✅', 'He is **the** tall**est** boy in the class.', 'đúng rồi!'],
    ],
    note: 'Có **my, your, his, her** ở trước thì không cần **the** nữa: She’s **my best** friend.',
    check: { ask: 'Câu nào đúng?', options: ['It is the coldest place.', 'It is coldest place.', 'It is the most coldest place.'], answer: 'It is the coldest place.' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Đếm trước: **hai** bên hay **cả nhóm**?'],
    table: [
      ['Từ ngắn', '-er / -est', 'taller than → **the** tall**est**'],
      ['Từ dài', 'more / most', 'more beautiful than → **the most** beautiful'],
      ['Đặc biệt', 'học thuộc', 'better than → **the best**'],
    ],
  },
];

export const SUPERLATIVE_GAME = [
  { ask: 'cold → the ___', options: ['coldest', 'colddest', 'most cold'], answer: 'coldest', picture: 'cold' },
  { ask: 'hot → the ___', options: ['hottest', 'hotest', 'most hot'], answer: 'hottest' },
  { ask: 'funny → the ___', options: ['funniest', 'funnyest', 'most funniest'], answer: 'funniest' },
  { ask: 'bad → the ___', options: ['worst', 'baddest', 'worse'], answer: 'worst' },
  { ask: 'The giraffe is ___ animal here.', options: ['the tallest', 'taller', 'tallest'], answer: 'the tallest', picture: 'giraffe' },
  { ask: 'An elephant is ___ a rabbit.', options: ['bigger than', 'the biggest', 'big than'], answer: 'bigger than', picture: 'elephant' },
  { ask: 'It’s the ___ beautiful bird in the zoo.', options: ['most', 'more', 'best'], answer: 'most' },
  { ask: 'You are my ___ friend!', options: ['best', 'better', 'goodest'], answer: 'best' },
];
