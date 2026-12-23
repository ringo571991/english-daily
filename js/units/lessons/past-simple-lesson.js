// Grammar lesson for Movers unit 15: telling what happened (past simple), with the spelling of -ed.
// Same format as be-and-ing-lesson.js.
export const PAST_SIMPLE_LESSON = [
  {
    title: 'Kể chuyện đã qua',
    picture: 'talked',
    say: ['Việc đã xảy ra và **đã xong** rồi thì động từ phải đổi. Phần lớn chỉ cần thêm **ed**.'],
    table: [
      ['Ngày nào cũng vậy', 'talk', 'We **talk** every day.'],
      ['Hôm qua', 'talked', 'We talk**ed** yesterday.'],
    ],
    note: 'Từ báo hiệu: **yesterday** (hôm qua), **last** week (tuần trước), two days **ago** (hai ngày trước).',
    check: { ask: 'We ___ football yesterday.', options: ['played', 'play', 'plays'], answer: 'played' },
  },
  {
    title: 'Ai cũng như nhau!',
    say: ['Tin vui: chuyện đã qua thì **không cần thêm s**. Chủ ngữ nào cũng dùng một từ giống nhau.'],
    table: [
      ['I · You · We · They', 'walked', 'I walk**ed** to school.'],
      ['He · She · It', 'walked', 'She walk**ed** to school.'],
    ],
    note: 'Riêng **was, were** ở bài 12 thì vẫn phải nhìn chủ ngữ: I **was**, you **were**.',
    check: { ask: 'My sister ___ Grandma yesterday.', options: ['helped', 'helps', 'helpeds'], answer: 'helped' },
  },
  {
    title: 'Viết -ed · Cách 1 và cách 2',
    say: ['**Cách 1**: thêm luôn **ed**. **Cách 2**: từ đã có sẵn **e** ở cuối thì chỉ thêm **d**.'],
    spelling: [['talk', 'talk', 'ed'], ['point', 'point', 'ed'], ['dance', 'dance', 'd'], ['like', 'like', 'd']],
    check: { ask: 'close → ___', options: ['closed', 'closeed', 'closd'], answer: 'closed' },
  },
  {
    title: 'Viết -ed · Cách 3: đổi y thành i',
    say: ['Cuối từ là **phụ âm + y**: đổi **y** thành **i**, rồi thêm **ed**.'],
    spelling: [['cry', 'cr', 'i', 'ed'], ['carry', 'carr', 'i', 'ed'], ['study', 'stud', 'i', 'ed'], ['try', 'tr', 'i', 'ed']],
    check: { ask: 'carry → ___', options: ['carried', 'carryed', 'carred'], answer: 'carried' },
  },
  {
    title: 'Viết -ed · Cách 4: nhân đôi',
    say: ['Từ ngắn, cuối từ là **một nguyên âm + một phụ âm**: viết phụ âm cuối **hai lần**, rồi thêm **ed**.'],
    spelling: [['stop', 'stop', 'p', 'ed'], ['drop', 'drop', 'p', 'ed'], ['hop', 'hop', 'p', 'ed'], ['skip', 'skip', 'p', 'ed']],
    check: { ask: 'stop → ___', options: ['stopped', 'stoped', 'stopd'], answer: 'stopped' },
  },
  {
    title: 'Coi chừng! Chỉ thêm ed thôi',
    say: ['Những từ này nhìn giống cách 3 và cách 4, nhưng không phải:'],
    exceptions: [
      ['play', 'play**ed**', 'trước y là **a**, một nguyên âm → giữ nguyên y'],
      ['help', 'help**ed**', 'cuối từ có **hai phụ âm**: l, p → không nhân đôi'],
      ['rain', 'rain**ed**', 'trước chữ n có **hai nguyên âm**: a, i → không nhân đôi'],
      ['fix', 'fix**ed**', 'cuối từ là **w, x, y** → không nhân đôi'],
      ['open', 'open**ed**', 'từ dài hai tiếng, đọc mạnh ở tiếng đầu: **O**-pen'],
    ],
    check: { ask: 'clean → ___', options: ['cleaned', 'cleanned', 'cleanied'], answer: 'cleaned' },
  },
  {
    title: 'Đọc -ed thế nào?',
    picture: 'pointed',
    say: ['Viết giống nhau nhưng có **ba cách đọc**. Bấm 🔊 nghe rồi đọc theo nhé:'],
    table: [
      ['Đọc nhẹ như **t**', '/t/', 'help**ed**, walk**ed**, danc**ed**'],
      ['Đọc như **d**', '/d/', 'play**ed**, clean**ed**, open**ed**'],
      ['Thêm một tiếng **id**', '/ɪd/', 'point**ed**, want**ed**, need**ed**'],
    ],
    note: 'Chỉ từ kết thúc bằng tiếng **t** hoặc **d** (point, need) mới đọc thêm một tiếng **id**.',
    check: { ask: 'Từ nào đọc thêm một tiếng “id”?', options: ['wanted', 'helped', 'played'], answer: 'wanted' },
  },
  {
    title: 'Những từ không thích ed',
    say: ['Có những từ không thêm ed mà **đổi hẳn**. Không có quy tắc, bé học thuộc từng cặp:'],
    exceptions: [
      ['go', '**went**', 'đi'],
      ['come', '**came**', 'đến'],
      ['say', '**said**', 'nói (đọc là “sed”)'],
      ['make', '**made**', 'làm ra'],
      ['have', '**had**', 'có; ăn (bữa sáng)'],
      ['see', '**saw**', 'nhìn thấy'],
    ],
    note: 'Mỗi ngày học hai cặp thôi. Bố mẹ nói **go**, bé đáp **went**!',
    check: { ask: 'Yesterday we ___ to the zoo.', options: ['went', 'goed', 'go'], answer: 'went' },
  },
  {
    title: 'Nói “không” và hỏi: did',
    say: ['Dùng **didn’t** để nói không, **Did** để hỏi. **Did** đã báo chuyện đã qua rồi, nên động từ **trở về như cũ**.'],
    pairs: [
      ['✅', 'I **went** to school.', 'có'],
      ['✅', 'I **didn’t go** to school.', 'không: went trở về **go**'],
      ['✅', '**Did** you **go** to school?', 'hỏi: cũng là **go**'],
      ['❌', 'I didn’t went to school.', 'went phải trở về **go**'],
    ],
    note: 'Riêng **was, were** không cần did: He **wasn’t** sad. **Was** he happy?',
    check: { ask: 'She didn’t ___ to the map.', options: ['point', 'pointed', 'points'], answer: 'point' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Thấy **yesterday, last, ago** là chuyện đã qua:'],
    table: [
      ['Phần lớn', '+ ed', 'talk → talk**ed**'],
      ['Phụ âm + **y**', 'y → i', 'cry → cr**ied**'],
      ['Ngắn, 1 nguyên âm + 1 phụ âm', 'nhân đôi', 'stop → stop**ped**'],
      ['Từ đặc biệt', 'học thuộc', 'go → **went**'],
      ['Có **did**', 'như cũ', 'I **didn’t go**. **Did** you **go**?'],
    ],
  },
];

export const PAST_SIMPLE_GAME = [
  { ask: 'talk → ___', options: ['talked', 'talkked', 'talkd'], answer: 'talked', picture: 'talked' },
  { ask: 'drop → ___', options: ['dropped', 'droped', 'dropied'], answer: 'dropped' },
  { ask: 'cry → ___', options: ['cried', 'cryed', 'cryied'], answer: 'cried' },
  { ask: 'play → ___', options: ['played', 'plaied', 'playyed'], answer: 'played' },
  { ask: 'Our teacher ___ to the map yesterday.', options: ['pointed', 'points', 'pointd'], answer: 'pointed', picture: 'pointed' },
  { ask: 'He ___ to school by bus yesterday.', options: ['went', 'goed', 'goes'], answer: 'went' },
  { ask: 'I ___ my homework last night.', options: ['didn’t do', 'didn’t did', 'don’t did'], answer: 'didn’t do', picture: 'homework' },
  { ask: 'Did you ___ the film?', options: ['see', 'saw', 'sees'], answer: 'see' },
];
