// Grammar lesson for Movers unit 28: always, usually, often, sometimes, never.
// Same format as be-and-ing-lesson.js. `scale`: [word, days with a sun out of 7, meaning].
export const HOW_OFTEN_LESSON = [
  {
    title: 'Có hay làm không?',
    picture: 'fishing',
    say: ['Năm từ này cho biết một việc có **hay làm** hay không. Mỗi ô tô màu là một ngày trong tuần:'],
    scale: [
      ['always', 7, 'luôn luôn'],
      ['usually', 6, 'hầu như lúc nào cũng'],
      ['often', 4, 'thường, hay'],
      ['sometimes', 2, 'thỉnh thoảng'],
      ['never', 0, 'không bao giờ'],
    ],
    note: 'Số ô chỉ để bé dễ hình dung, không cần đếm đúng từng ngày. Chỉ cần nhớ thứ tự từ nhiều đến ít.',
    check: { ask: 'I clean my teeth every day. I ___ clean my teeth.', options: ['always', 'sometimes', 'never'], answer: 'always' },
  },
  {
    title: 'Đứng ở đâu trong câu?',
    say: ['Đứng ngay **trước** từ chỉ việc làm (động từ):'],
    formula: ['We', 'often', 'go sailing'],
    formulaLabels: ['Ai?', 'bao lâu một lần', 'việc làm'],
    pairs: [
      ['❌', 'We go often sailing.', 'often phải đứng **trước** go'],
      ['✅', 'We **often** go sailing.', 'đúng rồi!'],
    ],
    note: 'Riêng **sometimes** còn đứng được ở đầu câu: **Sometimes** we go sailing.',
    check: { ask: 'Câu nào đúng?', options: ['I sometimes swim.', 'I am sometimes swim.', 'Sometimes swim I.'], answer: 'I sometimes swim.' },
  },
  {
    title: 'Coi chừng! Có am, is, are',
    say: ['Gặp **am, is, are** thì ngược lại: đứng **sau** to be.'],
    table: [
      ['Việc làm: **trước** động từ', '⬅️', 'She **always** plays with me.'],
      ['Có to be: **sau** to be', '➡️', 'She is **always** happy.'],
    ],
    note: 'So sánh: He **never eats** fish. He **is never** late.',
    check: { ask: 'Câu nào đúng?', options: ['Dad is never angry.', 'Dad never is angry.', 'Never Dad is angry.'], answer: 'Dad is never angry.' },
  },
  {
    title: 'Đừng quên chữ s',
    picture: 'climb',
    say: ['Đây vẫn là **hiện tại đơn**. Chủ ngữ là he, she, it hay **một** người thì động từ vẫn thêm **s**, dù có từ đứng chen ở giữa.'],
    table: [
      ['I · You · We · They', 'không s', 'We often **climb** mountains.'],
      ['He · She · It', 'thêm s', 'Alex often climb**s** mountains.'],
    ],
    check: { ask: 'My mum always ___ me.', options: ['helps', 'help', 'helping'], answer: 'helps' },
  },
  {
    title: 'never đã là “không” rồi',
    say: ['**never** nghĩa là **không** bao giờ, nên không dùng thêm **don’t** hay **doesn’t** nữa.'],
    pairs: [
      ['❌', 'We don’t never catch big fish.', 'hai lần “không”'],
      ['✅', 'We **never** catch big fish.', 'đúng rồi!'],
      ['❌', 'He never eat fish.', 'he thì vẫn cần **s**'],
      ['✅', 'He **never** eat**s** fish.', 'đúng rồi!'],
    ],
    check: { ask: 'I don’t like coffee. I ___ drink it.', options: ['never', 'don’t never', 'always'], answer: 'never' },
  },
  {
    title: 'Hỏi: How often…?',
    picture: 'swimming',
    say: ['**How often** nghĩa là “bao lâu một lần”. Sau đó là **do** hoặc **does**.'],
    table: [
      ['Hỏi về **bạn**', 'do', '**How often do** you go swimming?'],
      ['Hỏi về **cô ấy**', 'does', '**How often does** she go swimming?'],
      ['Trả lời', '💬', 'I **sometimes** go swimming.'],
      ['Trả lời', '💬', 'I go swimming **every Friday**.'],
    ],
    note: '**every** day, **every** Friday thường đứng ở **cuối câu**, không chen vào giữa như always, often.',
    check: { ask: '___ do you go to the beach? – Every summer.', options: ['How often', 'How many', 'Who'], answer: 'How often' },
  },
  {
    title: 'Nhớ nhé!',
    say: ['Từ nhiều đến ít: **always, usually, often, sometimes, never**.'],
    table: [
      ['Có động từ', 'đứng trước', 'I **usually** walk to school.'],
      ['Có am, is, are', 'đứng sau', 'I am **usually** happy.'],
      ['He, she, it', 'vẫn thêm s', 'She **never** cri**es**.'],
    ],
  },
];

export const HOW_OFTEN_GAME = [
  { ask: 'We go to the beach every Sunday. We ___ go there on Sundays!', options: ['always', 'sometimes', 'never'], answer: 'always', picture: 'beach' },
  { ask: 'I don’t like fishing. I ___ go fishing.', options: ['never', 'always', 'often'], answer: 'never', picture: 'fishing' },
  { ask: 'Câu nào đúng?', options: ['They often go sailing.', 'They go often sailing.', 'Often go they sailing.'], answer: 'They often go sailing.', picture: 'sailing' },
  { ask: 'Câu nào đúng?', options: ['I am always hungry.', 'I always am hungry.', 'Always I hungry.'], answer: 'I am always hungry.' },
  { ask: 'Alex often ___ mountains.', options: ['climbs', 'climb', 'climbing'], answer: 'climbs', picture: 'climb' },
  { ask: 'How often ___ she play basketball?', options: ['does', 'do', 'is'], answer: 'does', picture: 'basketball' },
  { ask: 'Từ nào nhiều hơn “sometimes”?', options: ['usually', 'never'], answer: 'usually' },
  { ask: 'My baby sister ___ drives a car!', options: ['never', 'usually', 'often'], answer: 'never' },
];
