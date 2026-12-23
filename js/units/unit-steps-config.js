// The six steps of a Movers unit, about 15 minutes in all. `tip` is general advice for the
// parent; each unit adds its own in `tips[key]`.
import { renderUnitWords } from './unit-words.js';
import { renderUnitGrammar } from './unit-grammar.js';
import { renderUnitListen } from './unit-listen.js';
import { renderUnitRead } from './unit-read.js';
import { renderUnitTalk } from './unit-talk.js';
import { renderUnitQuiz } from './unit-quiz.js';

export const UNIT_STEPS = [
  { key: 'words', icon: '🃏', name: 'Words', render: renderUnitWords, tip: 'Bé nhìn tranh và nói từ trước, rồi chạm vào thẻ để xem chữ và nghe đọc. Từ nào quên thì bấm “Lần sau”.' },
  { key: 'grammar', icon: '🧩', name: 'Grammar', render: renderUnitGrammar, tip: 'Cho bé đọc to từng câu mẫu, để ý phần chữ màu, rồi mới bấm Practise.' },
  { key: 'listen', icon: '🎧', name: 'Listen', render: renderUnitListen, tip: 'Nghe hết một lần chưa cần làm gì, lần hai mới trả lời. Bấm 🐢 nếu bé thấy nhanh.', readAloudTip: 'Bố mẹ đọc to phần lời bên dưới, chậm và rõ. Lần đầu bé chỉ nghe, lần hai mới trả lời.' },
  { key: 'read', icon: '📖', name: 'Read', render: renderUnitRead, tip: 'Bé tự đọc câu, bố mẹ chỉ giúp từ khó.' },
  { key: 'talk', icon: '🎤', name: 'Talk', render: renderUnitTalk, tip: 'Bố mẹ hỏi, bé trả lời cả câu. Bấm “Gợi ý” khi bé cần khung câu.' },
  { key: 'quiz', icon: '⭐', name: 'Quiz', render: renderUnitQuiz, tip: 'Bé tự làm. Đúng ngay lần đầu mới tính điểm; đúng từ 90% được 3 sao, từ 60% được 2 sao.' },
];
