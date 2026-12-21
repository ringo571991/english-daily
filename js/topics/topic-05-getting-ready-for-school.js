// Topic 5 · Getting Ready for School (Stage 1). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 5,
  title: 'Getting Ready for School',
  icon: '🎒',
  sticker: '✏️',
  words: [
    { emoji: '🎒', text: 'school bag' },
    { emoji: '🗓️', text: 'timetable' },
    { emoji: '📚', text: 'books' },
    { emoji: '📓', text: 'notebook' },
    { emoji: '👝', text: 'pencil case' },
    { emoji: '✏️', text: 'pencil' },
    { emoji: '📏', text: 'ruler' },
    { emoji: '🖍️', text: 'crayons' },
    { emoji: '💧', text: 'water bottle' },
    { emoji: '👔', text: 'school uniform' },
  ],
  sentences: [
    {
      before: 'I put my', after: 'in my school bag.',
      options: [{ emoji: '📚', text: 'books' }, { emoji: '📓', text: 'notebooks' }, { emoji: '👝', text: 'pencil case' }, { emoji: '💧', text: 'water bottle' }],
    },
    {
      before: 'In my pencil case, I have', after: '.',
      options: [{ emoji: '✏️', text: 'two pencils' }, { emoji: '🖊️', text: 'a pen' }, { emoji: '📏', text: 'a ruler' }, { emoji: '🖍️', text: 'some crayons' }],
    },
    {
      before: 'Today I have', after: 'at school.',
      options: [{ emoji: '🔢', text: 'Maths' }, { emoji: '🔤', text: 'English' }, { emoji: '🎨', text: 'Art' }, { emoji: '🎵', text: 'Music' }],
    },
    {
      before: 'I leave home at', after: '.',
      options: [{ emoji: '🕖', hint: '7:00', text: "seven o'clock" }, { emoji: '🕢', hint: '7:30', text: 'half past seven' }],
    },
    {
      before: 'I say goodbye to', after: '.',
      options: [{ emoji: '👩', text: 'my mom' }, { emoji: '👨', text: 'my dad' }, { emoji: '👧', text: 'my little sister' }, { emoji: '👵', text: 'my grandma' }],
    },
  ],
  questions: [
    { ask: 'What do you have in your school bag?', answer: 'I have … and … in my school bag.' },
    { ask: 'What do you have in your pencil case?', answer: 'In my pencil case, I have …' },
    { ask: 'What subjects do you have today?', answer: 'Today I have … and …' },
    { ask: 'Who packs your school bag?', answer: 'I pack my school bag.' },
    { ask: 'When do you pack your bag?', answer: 'I pack my bag in the evening / in the morning.' },
    { ask: 'Who takes you to school?', answer: 'My … takes me to school.' },
  ],
  orders: [
    {
      title: 'How I pack my school bag',
      steps: [
        { emoji: '🗓️', text: 'Look at my timetable' },
        { emoji: '📚', text: 'Find my books and notebooks for tomorrow' },
        { emoji: '🎒', text: 'Put my books and notebooks in my bag' },
        { emoji: '✏️', text: 'Sharpen my pencils' },
        { emoji: '👝', text: 'Put my pencils in my pencil case' },
        { emoji: '🎒', text: 'Put my pencil case in my bag' },
        { emoji: '💧', text: 'Fill my water bottle' },
        { emoji: '🧃', text: 'Put my water bottle in the side pocket' },
        { emoji: '🤐', text: 'Zip up my school bag' },
        { emoji: '🚪', text: 'Put my bag next to the door' },
      ],
    },
    {
      title: 'Leaving home for school',
      steps: [
        { emoji: '👔', text: 'Put on my school uniform' },
        { emoji: '💇', text: 'Comb my hair' },
        { emoji: '👟', text: 'Put on my shoes' },
        { emoji: '🎒', text: 'Put on my school bag' },
        { emoji: '👋', text: 'Say goodbye to my family' },
        { emoji: '🪖', text: 'Put on my helmet' },
        { emoji: '🛵', text: 'Get on the motorbike' },
        { emoji: '🏫', text: 'Arrive at school' },
      ],
    },
  ],
  myTurn: [
    'I pack my school bag in the ___.',
    'First, I look at my timetable. Today I have ___ and ___.',
    'Then, I put my ___ and my ___ in my bag.',
    'In my pencil case, I have ___.',
    'Next, I fill my water bottle and zip up my bag.',
    'Finally, I say goodbye to ___. I am ready for school!',
  ],
  tips: {
    look: 'Cho bé lấy cặp sách thật ra, lấy từng món và nói tên.',
    sentence: 'Đếm số lượng cho chi tiết: "two pencils", "three notebooks".',
    ask: 'Hỏi theo đúng thời khoá biểu thật của bé ngày mai.',
    play: 'Có 2 quy trình: soạn cặp và ra khỏi nhà. Tối nay khi soạn cặp thật, cho bé vừa làm vừa nói.',
    myTurn: 'Nếu nhà đi ô tô hoặc đi bộ, đổi bước "Put on my helmet / Get on the motorbike" cho đúng với bé.',
  },
};
