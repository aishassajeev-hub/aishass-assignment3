// ===== 1. Questions array (8 question objects) =====
const questions = [
  {
    question: "Which keyword declares a variable that cannot be reassigned?",
    options: ["var", "let", "const", "static"],
    answer: "const"
  },
  {
    question: "What does typeof [] return in JavaScript?",
    options: ["array", "object", "list", "undefined"],
    answer: "object"
  },
  {
    question: "Which array method adds an element to the end of an array?",
    options: ["push()", "pop()", "shift()", "unshift()"],
    answer: "push()"
  },
  {
    question: "Which method selects an element by its id?",
    options: ["querySelectorAll()", "getElementsByClassName()", "getElementById()", "getElementsByTagName()"],
    answer: "getElementById()"
  },
  {
    question: "What is the result of 3 === '3'?",
    options: ["true", "false", "undefined", "TypeError"],
    answer: "false"
  },
  {
    question: "Which method attaches an event handler to an element?",
    options: ["attachEvent()", "addEventListener()", "onEvent()", "listen()"],
    answer: "addEventListener()"
  },
  {
    question: "How do you access the value of the 'name' property in const user = { name: 'Ali' }?",
    options: ["user[name]", "user->name", "user.name", "user::name"],
    answer: "user.name"
  },
  {
    question: "Which loop is guaranteed to run at least once?",
    options: ["for", "while", "do...while", "for...of"],
    answer: "do...while"
  }
];

// ===== 2. State variables =====
let currentIndex = 0;
let score = 0;

// ===== 3. DOM references =====
const quizArea = document.getElementById("quiz-area");
const nextBtn = document.getElementById("next-btn");
const progress = document.getElementById("progress");

// ===== 4. Render the current question and its options =====
function renderQuestion() {
  const current = questions[currentIndex];

  // Clear previous content and hide Next until an option is picked
  quizArea.innerHTML = "";
  nextBtn.classList.add("hidden");
  progress.textContent = `Question ${currentIndex + 1} of ${questions.length} | Score: ${score}`;

  // Question text
  const questionEl = document.createElement("h2");
  questionEl.className = "question-text";
  questionEl.textContent = current.question;
  quizArea.appendChild(questionEl);

  // Options container
  const optionsEl = document.createElement("div");
  optionsEl.className = "options";

  // Create one button per option using a loop
  current.options.forEach(function (option) {
    const btn = document.createElement("button");
    btn.className = "option-btn";
    btn.textContent = option;
    btn.addEventListener("click", function () {
      selectAnswer(btn, option);
    });
    optionsEl.appendChild(btn);
  });

  quizArea.appendChild(optionsEl);
}

// ===== 5. Handle an option click =====
function selectAnswer(selectedBtn, selectedOption) {
  const correctAnswer = questions[currentIndex].answer;
  const allButtons = document.querySelectorAll(".option-btn");

  // Lock all options so only one answer counts
  allButtons.forEach(function (btn) {
    btn.disabled = true;
  });

  const feedback = document.createElement("p");
  feedback.className = "feedback";

  if (selectedOption === correctAnswer) {
    selectedBtn.classList.add("correct");
    score++;
    feedback.textContent = "Correct!";
    feedback.classList.add("correct-text");
  } else {
    selectedBtn.classList.add("wrong");

    // Reveal the correct answer
    allButtons.forEach(function (btn) {
      if (btn.textContent === correctAnswer) {
        btn.classList.add("correct");
      }
    });
    feedback.textContent = `Wrong! The correct answer is: ${correctAnswer}`;
    feedback.classList.add("wrong-text");
  }

  quizArea.appendChild(feedback);
  progress.textContent = `Question ${currentIndex + 1} of ${questions.length} | Score: ${score}`;

  // Show the Next button now that an option has been selected
  nextBtn.textContent = currentIndex === questions.length - 1 ? "See Results" : "Next Question";
  nextBtn.classList.remove("hidden");
}

// ===== 6. Next Question button =====
nextBtn.addEventListener("click", function () {
  currentIndex++;

  if (currentIndex < questions.length) {
    renderQuestion();
  } else {
    showResult();
  }
});

// ===== 7. Feedback message based on score =====
function getFeedbackMessage() {
  const percent = (score / questions.length) * 100;

  if (percent === 100) return "Perfect score! Excellent work!";
  if (percent >= 75) return "Great job! You know your JavaScript.";
  if (percent >= 50) return "Good effort! A little more practice will help.";
  return "Keep practising — review the sessions and try again!";
}

// ===== 8. Final score screen =====
function showResult() {
  quizArea.innerHTML = "";
  nextBtn.classList.add("hidden");
  progress.textContent = "Quiz complete";

  const resultEl = document.createElement("div");
  resultEl.className = "result";

  const heading = document.createElement("h2");
  heading.textContent = `You scored ${score} out of ${questions.length}`;

  const message = document.createElement("p");
  message.textContent = getFeedbackMessage();

  const restartBtn = document.createElement("button");
  restartBtn.className = "restart-btn";
  restartBtn.textContent = "Restart Quiz";
  restartBtn.addEventListener("click", restartQuiz);

  resultEl.appendChild(heading);
  resultEl.appendChild(message);
  resultEl.appendChild(restartBtn);
  quizArea.appendChild(resultEl);
}

// ===== 9. Restart: reset index and score, render first question =====
function restartQuiz() {
  currentIndex = 0;
  score = 0;
  renderQuestion();
}

// ===== Start the quiz =====
renderQuestion();
