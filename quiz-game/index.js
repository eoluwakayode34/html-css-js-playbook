const quizQuestions = [
  {
    question: "What is the capital of France?",
    answers: [
      { text: "London", correct: false },
      { text: "Berlin", correct: false },
      { text: "Paris", correct: true },
      { text: "Madrid", correct: false },
    ],
  },
  {
    question: "Which planet is known as the Red Planet?",
    answers: [
      { text: "Venus", correct: false },
      { text: "Mars", correct: true },
      { text: "Jupiter", correct: false },
      { text: "Saturn", correct: false },
    ],
  },
  {
    question: "What is the largest ocean on Earth?",
    answers: [
      { text: "Atlantic Ocean", correct: false },
      { text: "Indian Ocean", correct: false },
      { text: "Arctic Ocean", correct: false },
      { text: "Pacific Ocean", correct: true },
    ],
  },
  {
    question: "Which of these is NOT a programming language?",
    answers: [
      { text: "Java", correct: false },
      { text: "Python", correct: false },
      { text: "Banana", correct: true },
      { text: "JavaScript", correct: false },
    ],
  },
  {
    question: "What is the chemical symbol for gold?",
    answers: [
      { text: "Go", correct: false },
      { text: "Gd", correct: false },
      { text: "Au", correct: true },
      { text: "Ag", correct: false },
    ],
  },
];

const startScreen = document.getElementById("start-screen");
const startButton = document.getElementById("start-button");
const questionScreen = document.getElementById("question-screen");
const resultScreen = document.getElementById("result-screen");
const questionText = document.getElementById("question-text");
const currentQuestionElement = document.getElementById("current-question");
const totalQuestionsElement = document.getElementById("total-questions");
const totalScoreElement = document.getElementById("total-score");
const finalScoreElement = document.getElementById("final-score");
const restartButton = document.getElementById("restart-button");
const answerContainer = document.getElementById("answers-button");
const progressBar = document.getElementById("progress-bar");
let currentQuestionIndex;
let score;
let answerDisabled;

startButton.addEventListener("click", startQuiz);

function startQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  answerDisabled = false;
  startScreen.classList.remove("active");
  questionScreen.classList.add("active");

  totalQuestionsElement.textContent = quizQuestions.length;
  totalScoreElement.textContent = score;

  getCurrentQuestion();
}

function getCurrentQuestion() {
  answerDisabled = false;
  answerContainer.innerHTML = "";
  currentQuestionElement.textContent = currentQuestionIndex + 1;

  const curQuiz = quizQuestions[currentQuestionIndex];
  questionText.textContent = curQuiz.question;

  const percentage = ((currentQuestionIndex + 1) / quizQuestions.length) * 100;
  progressBar.style.width = `${percentage}%`;

  curQuiz.answers.forEach((answer) => {
    const button = document.createElement("button");
    button.textContent = answer.text;
    button.classList.add("answer-button");

    button.dataset.correct = answer.correct;

    button.addEventListener("click", selectAnswer);
    answerContainer.appendChild(button);
  });
}

function selectAnswer(e) {
  if (answerDisabled) return;
  const selectedButton = e.target;
  const isCorrect = selectedButton.dataset.correct === "true";

  if (isCorrect) {
    score++;
    totalScoreElement.textContent = score;
  }

  if (isCorrect) {
    selectedButton.classList.add("correct");
  } else {
    selectedButton.classList.add("incorrect");
    Array.from(answerContainer.children).forEach((button) => {
      button.disabled = true;
      if (button.dataset.correct === "true") {
        button.classList.add("correct");
      }
    });
  }

  setTimeout(() => {
    currentQuestionIndex++;
    if (currentQuestionIndex < quizQuestions.length) {
      getCurrentQuestion();
    } else {
      showResultScreen();
    }
  }, 1000);
  answerDisabled = true;
}

function showResultScreen() {
  questionScreen.classList.remove("active");
  resultScreen.classList.add("active");
  finalScoreElement.textContent = score;
}

restartButton.addEventListener("click", restartQuiz);

function restartQuiz() {
  startQuiz();
  resultScreen.classList.remove("active");
}
