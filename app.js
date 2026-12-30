const app = document.getElementById('app');
const SECONDS = 15;
let quiz; let timer;

// Build elements with textContent so names and questions are never treated as HTML.
function el(tag, props = {}, ...children) {
  const node = Object.assign(document.createElement(tag), props);
  node.append(...children);
  return node;
}
const show = (...nodes) => app.replaceChildren(...nodes);
const shuffle = (list) => {
  const copy = [...list];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
};

// High scores stay in this browser only.
function loadScores() {
  try { return JSON.parse(localStorage.getItem('quizScores')) || []; } catch { return []; }
}
function saveScore(entry) {
  const scores = [...loadScores(), entry].sort((a, b) => b.percent - a.percent).slice(0, 5);
  try { localStorage.setItem('quizScores', JSON.stringify(scores)); } catch { /* storage blocked */ }
  return scores;
}

function home() {
  const name = el('input', { id: 'name', placeholder: 'Your name', maxLength: 30, required: true });
  const category = el('select', { id: 'category' }, ...Object.keys(QUESTIONS).map((c) => el('option', { textContent: c })));
  const form = el('form', {
    onsubmit: (e) => {
      e.preventDefault();
      quiz = { name: name.value.trim() || 'Player', category: category.value, list: shuffle(QUESTIONS[category.value]), index: 0, score: 0, review: [] };
      question();
    },
  }, el('label', {}, 'Name', name), el('label', {}, 'Category', category), el('button', { textContent: 'Start quiz' }));
  show(el('h1', { textContent: 'Quiz App' }), el('p', { textContent: `${SECONDS} seconds per question.` }), form);
}

function question() {
  const item = quiz.list[quiz.index];
  let left = SECONDS;
  const clock = el('span', { textContent: `${left}s` });
  const next = el('button', {
    textContent: quiz.index === quiz.list.length - 1 ? 'See result' : 'Next', hidden: true,
    onclick: () => { quiz.index += 1; quiz.index < quiz.list.length ? question() : result(); },
  });
  const buttons = item.options.map((text, i) => el('button', { className: 'option', textContent: text, onclick: () => answer(i) }));

  function answer(choice) {
    clearInterval(timer);
    buttons.forEach((b, i) => {
      b.disabled = true;
      if (i === item.answer) b.classList.add('correct');
      else if (i === choice) b.classList.add('wrong');
    });
    if (choice === item.answer) quiz.score += 1;
    quiz.review.push([item.q, choice === null ? 'No answer' : item.options[choice], item.options[item.answer]]);
    next.hidden = false;
  }

  show(
    el('div', { className: 'bar' }, el('span', { textContent: `Question ${quiz.index + 1} of ${quiz.list.length}` }), clock),
    el('progress', { value: quiz.index + 1, max: quiz.list.length }),
    el('h2', { textContent: item.q }),
    ...buttons, next,
  );
  timer = setInterval(() => {
    left -= 1;
    clock.textContent = `${left}s`;
    if (left <= 0) answer(null);
  }, 1000);
}

const table = (head, rows) => el('table', {},
  el('tr', {}, ...head.map((h) => el('th', { textContent: h }))),
  ...rows.map((r) => el('tr', {}, ...r.map((c) => el('td', { textContent: c })))));

function result() {
  const percent = Math.round((quiz.score / quiz.list.length) * 100);
  const scores = saveScore({ name: quiz.name, category: quiz.category, percent });
  show(
    el('h1', { textContent: `${quiz.name}, you scored ${quiz.score}/${quiz.list.length} (${percent}%)` }),
    el('h2', { textContent: 'Review' }),
    table(['Question', 'Your answer', 'Correct answer'], quiz.review),
    el('h2', { textContent: 'Top 5 scores' }),
    table(['Name', 'Category', 'Score'], scores.map((s) => [s.name, s.category, `${s.percent}%`])),
    el('button', { textContent: 'Play again', onclick: home }),
  );
}

home();
