// Topic 46 · When I Grow Up (Stage 3). See topic-01-my-morning-routine.js for the field guide.
export default {
  number: 46,
  title: 'When I Grow Up',
  icon: '👩‍🚀',
  sticker: '🌟',
  words: [
    { emoji: '👩‍⚕️', text: 'doctor' },
    { emoji: '👩‍🏫', text: 'teacher' },
    { emoji: '👩‍🎤', text: 'singer' },
    { emoji: '👮', text: 'police officer' },
    { emoji: '👩‍🚒', text: 'firefighter' },
    { emoji: '👩‍🍳', text: 'cook' },
    { emoji: '👩‍🌾', text: 'farmer' },
    { emoji: '👩‍✈️', text: 'pilot' },
    { emoji: '👩‍🚀', text: 'astronaut' },
    { emoji: '👩‍🎨', text: 'artist' },
    { emoji: '👩‍🔬', text: 'scientist' },
    { emoji: '🐕', text: 'vet' },
    { emoji: '💃', text: 'dancer' },
    { emoji: '🦷', text: 'dentist' },
  ],
  sentences: [
    {
      before: 'When I grow up, I want to be', after: '.',
      options: [{ emoji: '👩‍⚕️', text: 'a doctor' }, { emoji: '👩‍🏫', text: 'a teacher' }, { emoji: '👩‍🚀', text: 'an astronaut' }, { emoji: '👩‍🎤', text: 'a singer' }, { emoji: '🐕', text: 'a vet' }],
    },
    {
      before: 'A', after: 'helps people.',
      options: [{ emoji: '👩‍⚕️', text: 'doctor' }, { emoji: '👩‍🚒', text: 'firefighter' }, { emoji: '👮', text: 'police officer' }, { emoji: '👩‍🏫', text: 'teacher' }, { emoji: '🦷', text: 'dentist' }],
    },
    {
      before: "I'd like to", after: '.',
      options: [{ emoji: '🩹', text: 'help sick people' }, { emoji: '🎨', text: 'paint beautiful pictures' }, { emoji: '🚀', text: 'fly to the moon' }, { emoji: '🐶', text: 'look after animals' }, { emoji: '📚', text: 'teach children to read' }],
    },
    {
      before: 'I want to work in', after: '.',
      options: [{ emoji: '🏥', text: 'a hospital' }, { emoji: '🏫', text: 'a school' }, { emoji: '🍽️', text: 'a restaurant' }, { emoji: '🚀', text: 'space' }, { emoji: '🏢', text: 'an office' }],
    },
    {
      before: 'I want to be a vet because I love', after: '.',
      options: [{ emoji: '🐶', text: 'dogs' }, { emoji: '🐱', text: 'cats' }, { emoji: '🐰', text: 'rabbits' }, { emoji: '🐴', text: 'horses' }],
    },
    {
      before: 'My mom is', after: '.',
      options: [{ emoji: '👩‍🏫', text: 'a teacher' }, { emoji: '👩‍⚕️', text: 'a doctor' }, { emoji: '👩‍💼', text: 'an office worker' }, { emoji: '👩‍🍳', text: 'a cook' }],
    },
  ],
  questions: [
    { ask: 'What do you want to be when you grow up?', answer: 'I want to be …' },
    { ask: 'Why?', answer: 'Because I like … / Because I want to help …' },
    { ask: 'What does a doctor do?', answer: 'A doctor helps sick people.' },
    { ask: 'Where does a teacher work?', answer: 'A teacher works in a …' },
    { ask: 'What does your mom do?', answer: 'My mom is …' },
    { ask: 'What does your dad do?', answer: 'My dad is …' },
  ],
  orders: [
    {
      title: 'A day as a doctor',
      steps: [
        { emoji: '🏥', text: 'Arrive at the hospital in the morning' },
        { emoji: '🥼', text: 'Put on my white coat and wash my hands' },
        { emoji: '👋', text: 'Call the first sick child in' },
        { emoji: '🗣️', text: 'Ask "Where does it hurt?"' },
        { emoji: '🌡️', text: "Take the child's temperature and listen to the heart" },
        { emoji: '💊', text: 'Give the child some medicine' },
        { emoji: '😊', text: 'Say "Get well soon!"' },
        { emoji: '🧥', text: 'Take off my white coat at the end of the day' },
        { emoji: '🏠', text: 'Go home and have a rest' },
      ],
    },
  ],
  myTurn: [
    'When I grow up, I want to be ___.',
    'A ___ helps ___.',
    "I'd like to work in ___.",
    'Every day, I would ___.',
    'I want to be ___ because ___.',
  ],
  tips: {
    look: 'Trước nghề bắt đầu bằng nguyên âm dùng "an": "an astronaut", "an artist". Còn lại dùng "a": "a doctor", "a vet".',
    sentence: '"I want to be…" và "I\'d like to be…" đều là "em muốn làm…". "I\'d" là viết tắt của "I would".',
    ask: 'Hỏi thêm về nghề của bố mẹ, ông bà. Bé nói "My grandpa is a farmer" là bé đã biết dùng từ vào đời sống.',
    play: 'Chơi đố nghề: bố mẹ nói "This person helps sick people", bé đoán "A doctor!". Rồi đổi vai cho bé đố.',
    myTurn: 'Để bé chọn nghề bé thích thật, không cần đúng sách. Khen ý tưởng trước, sửa câu sau.',
  },
};
