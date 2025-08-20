const questions = [
  {
    question: "What is the capital of Spain?",
    options: ["Lisbon", "Madrid", "Paris", "Barcelona"],
    correctAnswer: "Madrid",
  },
  {
    question: "What is the capital of India?",
    options: ["Mumbai", "Budapest", "Karachi", "New Delhi"],
    correctAnswer: "New Delhi",
  },
  {
    question: "What is the capital of Japan?",
    options: ["Tokyo", "Seoul", "Manila", "Kyoto"],
    correctAnswer: "Tokyo",
  },
  {
    question: "What is the capital of Argentina?",
    options: ["Bogota", "Lima", "Buenos Aires", "Rio de Janeiro"],
    correctAnswer: "Buenos Aires",
  },
  {
    question: "What is the capital of Canada?",
    options: ["Casablanca", "Ottawa", "Geneva", "Toronto"],
    correctAnswer: "Ottawa",
  },
];

let currentQuestionIndex = 0;
let score = 0;
let selectedOption = null;

const questionElement = document.getElementById("question");
const optionsContainer = document.getElementById("options");
const submitButton = document.getElementById("submit-btn");
const resultElement = document.getElementById("result");
const restartButton = document.getElementById("restart-btn");

function loadQuestion() {
  selectedOption = null; // Reset selected option for new question
  const currentQuestion = questions[currentQuestionIndex];
  questionElement.textContent = currentQuestion.question;
  optionsContainer.innerHTML = ""; // Clear previous options

  currentQuestion.options.forEach((option) => {
    const button = document.createElement("button");
    button.classList.add("option-btn");
    button.textContent = option;
    button.addEventListener("click", () => selectOption(button, option));
    optionsContainer.appendChild(button);
  });
}

function selectOption(button, option) {
  // Remove 'selected' class from previously selected button
  const previouslySelected = document.querySelector(".option-btn.selected");
  if (previouslySelected) {
    previouslySelected.classList.remove("selected");
  }
  // Add 'selected' class to the clicked button
  button.classList.add("selected");
  selectedOption = option;
}

function checkAnswer() {
  if (selectedOption === null) {
    resultElement.textContent = "Please select an answer!";
    return;
  }

  const currentQuestion = questions[currentQuestionIndex];
  if (selectedOption === currentQuestion.correctAnswer) {
    score++;
    resultElement.textContent = "Correct!";
  } else {
    resultElement.textContent = `Incorrect. The correct answer was: ${currentQuestion.correctAnswer}`;
  }

  // Move to the next question or end the quiz
  currentQuestionIndex++;
  if (currentQuestionIndex < questions.length) {
    setTimeout(loadQuestion, 500); // Load next question after a delay
  } else {
    setTimeout(showFinalResults, 500); // Show final results
  }
}

function showFinalResults() {
  questionElement.textContent = "Quiz Completed!";
  optionsContainer.innerHTML = "";
  submitButton.style.display = "none";
  resultElement.textContent = `You scored ${score} out of ${questions.length}!`;
}

restartButton.addEventListener("click", loadQuiz);
function loadQuiz() {
  currentQuestionIndex = 0;
  score = 0;
  resultElement.textContent = "";
  submitButton.style.display = "inline-block";
  loadQuestion();
}

submitButton.addEventListener("click", checkAnswer);

// Initial load of the first question
loadQuestion();

