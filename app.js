const startScreen = document.getElementById("start-screen");
const quizScreen = document.getElementById("quiz-screen");
const resultScreen = document.getElementById("result-screen");

const startBtn = document.getElementById("start-btn");
const restartBtn = document.getElementById("restart-btn");
const skipBtn = document.getElementById("skip-btn");

const questionText = document.getElementById("question-text");
const answersDiv = document.getElementById("answers");
const scoreSpan = document.getElementById("score");
const finalScore = document.getElementById("final-score");
const message = document.getElementById("message");
const progress = document.getElementById("progress");

let quiz = [];
let index = 0;
let score = 0;

startBtn.onclick = startQuiz;
restartBtn.onclick = () => location.reload();
skipBtn.onclick = nextQuestion;

function startQuiz() {
  const category = document.getElementById("category").value;
  const difficulty = document.getElementById("difficulty").value;

  quiz = QUESTIONS.filter(q =>
    (category === "all" || q.category === category) &&
    q.difficulty === difficulty
  );

  quiz = shuffle(quiz);
  startScreen.classList.remove("active");
  quizScreen.classList.add("active");
  showQuestion();
}

function showQuestion() {
  if (index >= quiz.length) return showResult();

  startTimer(15, nextQuestion);

  questionText.textContent = quiz[index].question;
  answersDiv.innerHTML = "";

  shuffle(quiz[index].answers).forEach(ans => {
    const btn = document.createElement("button");
    btn.textContent = ans.text;
    btn.onclick = () => selectAnswer(ans.correct, btn);
    answersDiv.appendChild(btn);
  });

  progress.style.width = `${(index / quiz.length) * 100}%`;
}

function selectAnswer(correct, btn) {
  stopTimer();
  if (correct) {
    score++;
    btn.classList.add("correct");
  } else {
    btn.classList.add("wrong");
  }
  scoreSpan.textContent = score;
  setTimeout(nextQuestion, 800);
}

function nextQuestion() {
  stopTimer();
  index++;
  showQuestion();
}

function showResult() {
  quizScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScore.textContent = score;
  message.textContent =
    score === quiz.length ? "🔥 Perfect!" :
    score >= quiz.length / 2 ? "👏 Good Job!" :
    "📚 Keep Practicing!";
}