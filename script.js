const questions = [
  { question: "What is the capital of the Philippines?", answers: ["Cebu", "Manila", "Davao", "Quezon City"], correct: "Manila" },
  { question: "Which planet is known as the Red Planet?", answers: ["Earth", "Venus", "Mars", "Jupiter"], correct: "Mars" },
  { question: "How many days are there in a week?", answers: ["5", "6", "7", "8"], correct: "7" },
  { question: "What is the largest ocean in the world?", answers: ["Atlantic", "Indian", "Arctic", "Pacific"], correct: "Pacific" },
  { question: "What is 12 × 5?", answers: ["50", "60", "70", "55"], correct: "60" },
  { question: "Which animal is commonly called the king of the jungle?", answers: ["Tiger", "Elephant", "Lion", "Bear"], correct: "Lion" },
  { question: "What gas do plants absorb from the air?", answers: ["Oxygen", "Carbon dioxide", "Nitrogen", "Hydrogen"], correct: "Carbon dioxide" },
  { question: "How many colors are traditionally listed in a rainbow?", answers: ["5", "6", "7", "8"], correct: "7" },
  { question: "Who wrote Romeo and Juliet?", answers: ["William Shakespeare", "Charles Dickens", "Mark Twain", "J.K. Rowling"], correct: "William Shakespeare" },
  { question: "What is the fastest land animal?", answers: ["Lion", "Horse", "Cheetah", "Leopard"], correct: "Cheetah" }
];

const $ = (id) => document.getElementById(id);
const startScreen = $("start-screen");
const quizScreen = $("quiz-screen");
const resultScreen = $("result-screen");
const startBtn = $("start-btn");
const nextBtn = $("next-btn");
const restartBtn = $("restart-btn");
const questionElement = $("question");
const answerButtons = $("answer-buttons");
const questionNumber = $("question-number");
const timerElement = $("timer");
const progressBar = $("progress-bar");
const feedback = $("feedback");
const finalScore = $("final-score");
const resultMessage = $("result-message");

let currentQuestion = 0;
let score = 0;
let timeLeft = 15;
let timerId = null;
let answered = false;

function showScreen(screen) {
  [startScreen, quizScreen, resultScreen].forEach(item => item.classList.remove("active"));
  screen.classList.add("active");
}

function startQuiz() {
  currentQuestion = 0;
  score = 0;
  showScreen(quizScreen);
  showQuestion();
}

function showQuestion() {
  clearInterval(timerId);
  answered = false;
  timeLeft = 15;
  feedback.textContent = "";
  nextBtn.classList.add("hidden");
  timerElement.classList.remove("urgent");

  const item = questions[currentQuestion];
  questionElement.textContent = item.question;
  questionNumber.textContent = `Question ${currentQuestion + 1} of ${questions.length}`;
  progressBar.style.width = `${(currentQuestion / questions.length) * 100}%`;
  answerButtons.innerHTML = "";

  item.answers.forEach(answer => {
    const button = document.createElement("button");
    button.type = "button";
    button.textContent = answer;
    button.className = "answer-btn";
    button.addEventListener("click", () => selectAnswer(button, answer));
    answerButtons.appendChild(button);
  });

  updateTimer();
  timerId = setInterval(countdown, 1000);
}

function updateTimer() {
  timerElement.textContent = `⏱ ${timeLeft}s`;
  timerElement.classList.toggle("urgent", timeLeft <= 5);
}

function countdown() {
  timeLeft--;
  updateTimer();
  if (timeLeft <= 0) {
    clearInterval(timerId);
    finishQuestion(null);
    feedback.textContent = `⏰ Time's up! Answer: ${questions[currentQuestion].correct}`;
    feedback.style.color = "#c47a00";
  }
}

function selectAnswer(button, answer) {
  if (answered) return;
  finishQuestion(answer);
  const correct = questions[currentQuestion].correct;
  if (answer === correct) {
    button.classList.add("correct");
    feedback.textContent = "🎉 Correct! Great job!";
    feedback.style.color = "#16843b";
  } else {
    button.classList.add("wrong");
    feedback.textContent = "Not quite! The correct answer is highlighted.";
    feedback.style.color = "#c52b38";
  }
}

function finishQuestion(answer) {
  if (answered) return;
  answered = true;
  clearInterval(timerId);
  if (answer === questions[currentQuestion].correct) score++;

  [...answerButtons.children].forEach(button => {
    button.disabled = true;
    if (button.textContent === questions[currentQuestion].correct) {
      button.classList.add("correct");
    }
  });
  nextBtn.classList.remove("hidden");
}

function showResults() {
  clearInterval(timerId);
  progressBar.style.width = "100%";
  showScreen(resultScreen);
  finalScore.textContent = `Your Score: ${score}/${questions.length}`;

  if (score === questions.length) resultMessage.textContent = "🏆 Perfect score! You're a genius!";
  else if (score >= 7) resultMessage.textContent = "🌟 Excellent! You did amazing!";
  else if (score >= 5) resultMessage.textContent = "👏 Good job! Keep practicing!";
  else resultMessage.textContent = "💪 Keep learning and try again!";
}

nextBtn.addEventListener("click", () => {
  currentQuestion++;
  if (currentQuestion < questions.length) showQuestion();
  else showResults();
});

startBtn.addEventListener("click", startQuiz);
restartBtn.addEventListener("click", startQuiz);
