// Grammar lesson for Movers unit 1: the verb "be", then adding -ing.
// Explanations are Vietnamese (a child of grade 2 has to understand the rule), examples English.
// **stars** = coloured part. `picture` is a picture of the unit. Every slide ends with a quick `check`.
export const BE_AND_ING_LESSON = [
  {
    title: 'am · is · are',
    say: ['**am**, **is**, **are** là ba anh em trong một nhà, nhà đó tên là **to be**. Mỗi bạn chỉ chơi với một anh em thôi!'],
    table: [
      ['I', 'am', 'I **am** Tom.'],
      ['He · She · It', 'is', 'She **is** my sister.'],
      ['You · We · They', 'are', 'They **are** my friends.'],
    ],
    note: 'Một người, một con vật, một đồ vật → **is**. Từ hai trở lên → **are**. Riêng **you** luôn đi với **are**.',
    check: { ask: 'My cat ___ black.', options: ['am', 'is', 'are'], answer: 'is' },
  },
  {
    title: 'Dùng to be khi nào?',
    say: ['Dùng **am / is / are** để nói ba điều này:'],
    table: [
      ['Là ai, là gì?', '🧒', 'I **am** a girl.'],
      ['Thế nào?', '😊', 'He **is** happy.'],
      ['Ở đâu?', '🌳', 'We **are** in the park.'],
    ],
    note: 'Tiếng Việt nói “Bạn ấy vui”. Tiếng Anh phải có thêm **is**: He **is** happy.',
    check: { ask: 'They ___ in the garden.', options: ['am', 'is', 'are'], answer: 'are' },
  },
  {
    title: 'Nói “không” và hỏi',
    say: ['Muốn nói **không**: thêm **not** ngay sau to be.', 'Muốn **hỏi**: đưa to be lên đứng đầu câu.'],
    table: [
      ['😊 Có', 'is', 'She **is** happy.'],
      ['🙅 Không', 'isn\'t', 'She **isn\'t** happy.'],
      ['❓ Hỏi', 'Is…?', '**Is** she happy?'],
    ],
    note: 'Viết gọn: I am = **I\'m**, he is = **he\'s**, they are = **they\'re**, is not = **isn\'t**, are not = **aren\'t**.',
    check: { ask: '___ they happy? – Yes, they are.', options: ['Am', 'Is', 'Are'], answer: 'Are' },
  },
  {
    title: 'Đang làm gì?',
    picture: 'hop',
    say: ['Kể việc **đang làm ngay bây giờ**: sau tên người phải có đủ hai mảnh ghép, **to be** và **từ thêm ing**.'],
    formula: ['She', 'is', 'hopping'],
    formulaLabels: ['Ai?', 'am / is / are', 'việc làm + ing'],
    pairs: [
      ['❌', 'She hopping.', 'thiếu **is**'],
      ['❌', 'She is hop.', 'thiếu **ing**'],
      ['✅', 'She **is** hopp**ing**.', 'đủ hai mảnh!'],
    ],
    check: { ask: 'Look! Tom ___.', options: ['is running', 'running', 'is run'], answer: 'is running' },
  },
  {
    title: 'Thêm -ing · Cách 1: thêm luôn',
    say: ['Phần lớn các từ chỉ cần viết thêm **ing** vào cuối. Dễ nhất!'],
    spelling: [['walk', 'walk', 'ing'], ['jump', 'jump', 'ing'], ['climb', 'climb', 'ing'], ['play', 'play', 'ing']],
    check: { ask: 'read → ___', options: ['reading', 'readding', 'readeing'], answer: 'reading' },
  },
  {
    title: 'Thêm -ing · Cách 2: bỏ e',
    say: ['Từ kết thúc bằng chữ **e** câm (có viết mà không đọc): cho **e** đi ngủ 😴, rồi thêm **ing**.'],
    spelling: [['dance', 'danc', 'ing'], ['skate', 'skat', 'ing'], ['ride', 'rid', 'ing'], ['make', 'mak', 'ing']],
    check: { ask: 'write → ___', options: ['writing', 'writeing', 'writting'], answer: 'writing' },
  },
  {
    title: 'Coi chừng! Có e mà không bỏ e',
    say: ['Những từ này cũng có **e** ở cuối, nhưng không làm theo cách 2:'],
    exceptions: [
      ['see', 'see**ing**', '**ee** đọc thành tiếng “i” dài, không câm → giữ nguyên'],
      ['be', 'be**ing**', '**e** đọc thành tiếng → giữ nguyên'],
      ['lie', 'l**ying**', 'đặc biệt: cuối từ là **ie** → đổi **ie** thành **y**'],
    ],
    note: 'Mẹo: đọc to từ đó lên. Không nghe thấy tiếng của **e** ở cuối (dance, ride) thì mới bỏ **e**. Riêng từ có đuôi **ie** là trường hợp đặc biệt, bé nhớ đổi thành **y**.',
    check: { ask: 'see → ___', options: ['seeing', 'seing', 'sying'], answer: 'seeing' },
  },
  {
    title: 'Thêm -ing · Cách 3: nhân đôi',
    say: ['Từ ngắn, đọc một tiếng, cuối từ là **một nguyên âm** (a, e, i, o, u) rồi **một phụ âm**: viết phụ âm cuối **hai lần**, rồi thêm **ing**.'],
    spelling: [['hop', 'hop', 'p', 'ing'], ['run', 'run', 'n', 'ing'], ['skip', 'skip', 'p', 'ing'], ['swim', 'swim', 'm', 'ing']],
    check: { ask: 'sit → ___', options: ['sitting', 'siting', 'siteing'], answer: 'sitting' },
  },
  {
    title: 'Coi chừng! Không nhân đôi',
    say: ['Những từ này nhìn hơi giống **hop**, **run**, nhưng chỉ thêm **ing** thôi:'],
    exceptions: [
      ['jump', 'jump**ing**', 'cuối từ có **hai phụ âm**: m, p'],
      ['sleep', 'sleep**ing**', 'trước chữ p có **hai nguyên âm**: e, e'],
      ['play', 'play**ing**', 'cuối từ là **w, x, y** thì không nhân đôi'],
      ['open', 'open**ing**', 'từ dài hai tiếng, đọc mạnh ở tiếng đầu: **O**-pen'],
    ],
    note: 'So sánh: **hop** có một nguyên âm (o) + một phụ âm (p) → ho**pp**ing. **sleep** có hai nguyên âm → slee**p**ing.',
    check: { ask: 'eat → ___', options: ['eating', 'eatting', 'eateing'], answer: 'eating' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Câu đang làm = **am / is / are** + **việc làm + ing**. Trước khi viết ing, nhìn cuối từ:'],
    table: [
      ['Có **e** câm', 'bỏ e', 'dance → danc**ing**'],
      ['Ngắn, 1 nguyên âm + 1 phụ âm', 'nhân đôi', 'run → run**ning**'],
      ['Còn lại', 'thêm luôn', 'walk → walk**ing**'],
    ],
  },
];

// Played after the last slide.
export const BE_AND_ING_GAME = [
  { ask: 'swim → ___', options: ['swimming', 'swiming', 'swimeing'], answer: 'swimming' },
  { ask: 'ride → ___', options: ['riding', 'rideing', 'ridding'], answer: 'riding' },
  { ask: 'jump → ___', options: ['jumping', 'jumpping', 'jumpeing'], answer: 'jumping' },
  { ask: 'sleep → ___', options: ['sleeping', 'sleepping', 'sleepeing'], answer: 'sleeping' },
  { ask: 'I ___ walking to school.', options: ['am', 'is', 'are'], answer: 'am' },
  { ask: 'He is ___.', options: ['running', 'runing', 'run'], answer: 'running', picture: 'run' },
  { ask: 'They ___.', options: ['are walking', 'walking', 'is walking'], answer: 'are walking', picture: 'walk' },
  { ask: 'He ___.', options: ['is dancing', 'is danceing', 'dancing'], answer: 'is dancing', picture: 'dance' },
  { ask: '___ she skating? – Yes, she is.', options: ['Is', 'Are', 'Am'], answer: 'Is', picture: 'skate' },
];
