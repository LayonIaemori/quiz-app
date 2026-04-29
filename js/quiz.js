// ============================================
// Quiz App — Game Logic
// Author: Layon Iaemori
// ============================================

const LETTERS = ['A', 'B', 'C', 'D'];
const QUESTIONS_PER_GAME = 10;

let questions    = [];
let currentIndex = 0;
let score        = 0;
let answered     = false;

// ---- DOM refs ----
const screens = {
  start:  document.getElementById('screen-start'),
  quiz:   document.getElementById('screen-quiz'),
  result: document.getElementById('screen-result'),
};

const el = {
  category:      document.getElementById('category'),
  btnStart:      document.getElementById('btn-start'),
  btnNext:       document.getElementById('btn-next'),
  btnRestart:    document.getElementById('btn-restart'),
  questionText:  document.getElementById('question-text'),
  questionNum:   document.getElementById('question-counter'),
  scoreLive:     document.getElementById('score-live'),
  progressFill:  document.getElementById('progress-fill'),
  options:       document.getElementById('options'),
  resultEmoji:   document.getElementById('result-emoji'),
  resultTitle:   document.getElementById('result-title'),
  resultSub:     document.getElementById('result-subtitle'),
  resultHits:    document.getElementById('result-hits'),
  resultPct:     document.getElementById('result-pct'),
};

// ---- Helpers ----
function showScreen(name) {
  Object.values(screens).forEach(s => s.classList.remove('active'));
  screens[name].classList.add('active');
}

function shuffle(arr) {
  return [...arr].sort(() => Math.random() - 0.5);
}

function filterQuestions(category) {
  const pool = category === 'all'
    ? QUESTIONS
    : QUESTIONS.filter(q => q.category === category);
  return shuffle(pool).slice(0, QUESTIONS_PER_GAME);
}

// ---- Game flow ----
function startGame() {
  const cat = el.category.value;
  questions    = filterQuestions(cat);
  currentIndex = 0;
  score        = 0;
  el.scoreLive.textContent = '⭐ 0';
  showScreen('quiz');
  renderQuestion();
}

function renderQuestion() {
  answered = false;
  const q = questions[currentIndex];

  el.questionNum.textContent  = `Pergunta ${currentIndex + 1}/${questions.length}`;
  el.progressFill.style.width = `${((currentIndex) / questions.length) * 100}%`;
  el.questionText.textContent = q.text;
  el.btnNext.classList.add('hidden');

  el.options.innerHTML = '';
  q.options.forEach((opt, i) => {
    const btn = document.createElement('button');
    btn.className = 'option-btn';
    btn.innerHTML = `<span class="opt-letter">${LETTERS[i]}</span>${opt}`;
    btn.addEventListener('click', () => selectOption(i));
    el.options.appendChild(btn);
  });
}

function selectOption(index) {
  if (answered) return;
  answered = true;

  const q    = questions[currentIndex];
  const btns = el.options.querySelectorAll('.option-btn');

  btns.forEach(b => b.disabled = true);
  btns[q.correct].classList.add('correct');

  if (index === q.correct) {
    score++;
    el.scoreLive.textContent = `⭐ ${score}`;
  } else {
    btns[index].classList.add('wrong');
  }

  el.btnNext.classList.remove('hidden');
}

function nextQuestion() {
  currentIndex++;
  if (currentIndex >= questions.length) {
    showResult();
  } else {
    renderQuestion();
  }
}

function showResult() {
  const pct = Math.round((score / questions.length) * 100);
  el.progressFill.style.width = '100%';

  let emoji, title, sub;
  if (pct === 100)      { emoji = '🏆'; title = 'Perfeito!';         sub = 'Você acertou tudo! Incrível!'; }
  else if (pct >= 80)   { emoji = '🎉'; title = 'Muito bom!';        sub = 'Você se saiu muito bem!'; }
  else if (pct >= 60)   { emoji = '😊'; title = 'Bom resultado!';    sub = 'Continue praticando!'; }
  else if (pct >= 40)   { emoji = '🤔'; title = 'Pode melhorar!';    sub = 'Tente novamente!'; }
  else                  { emoji = '😅'; title = 'Não foi dessa vez'; sub = 'Estude mais e tente de novo!'; }

  el.resultEmoji.textContent = emoji;
  el.resultTitle.textContent = title;
  el.resultSub.textContent   = sub;
  el.resultHits.textContent  = `${score}/${questions.length}`;
  el.resultPct.textContent   = `${pct}%`;

  showScreen('result');
}

// ---- Events ----
el.btnStart.addEventListener('click',   startGame);
el.btnNext.addEventListener('click',    nextQuestion);
el.btnRestart.addEventListener('click', () => showScreen('start'));
