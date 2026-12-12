const testModal = document.getElementById("testModal");
const stepOne = document.getElementById("testStepOne");
const quizStep = document.getElementById("quizStep");
const resultsStep = document.getElementById("resultsStep");
const modalProgress = document.getElementById("modalProgress");
let currentQuestion = 0;
let score = 0;
let selectedSubject = "Mathematics";

const questions = {
  Mathematics: [
    { text: "Solve for x: 2x + 6 = 14", answers: ["x = 2", "x = 4", "x = 6", "x = 8"], correct: 1 },
    { text: "What is 15% of 80?", answers: ["10", "12", "15", "20"], correct: 1 },
    { text: "Simplify: 3(x + 2) − x", answers: ["2x + 6", "4x + 2", "3x + 2", "2x + 2"], correct: 0 }
  ],
  Science: [
    { text: "Which organelle produces energy in a cell?", answers: ["Nucleus", "Mitochondria", "Vacuole", "Ribosome"], correct: 1 },
    { text: "What is the chemical symbol for water?", answers: ["O2", "H2O", "CO2", "HO"], correct: 1 },
    { text: "A force that pulls objects toward Earth is called…", answers: ["Friction", "Inertia", "Gravity", "Magnetism"], correct: 2 }
  ],
  Languages: [
    { text: "Choose the correct past tense: “Yesterday, I ___ a book.”", answers: ["read", "reads", "reading", "readed"], correct: 0 },
    { text: "Which word is a synonym for “rapid”?", answers: ["Slow", "Quick", "Quiet", "Heavy"], correct: 1 },
    { text: "In “The bright sun warmed the sand,” which word is an adjective?", answers: ["sun", "warmed", "bright", "sand"], correct: 2 }
  ]
};

function openTest(subject) {
  if (subject) selectedSubject = subject;
  currentQuestion = 0;
  score = 0;
  stepOne.style.display = subject ? "none" : "block";
  quizStep.style.display = subject ? "block" : "none";
  resultsStep.style.display = "none";
  modalProgress.style.width = subject ? "35%" : "20%";
  testModal.classList.add("open");
  if (subject) showQuestion();
}

function closeTest() {
  testModal.classList.remove("open");
}

function showQuestion() {
  const question = questions[selectedSubject][currentQuestion];
  document.getElementById("quizSubject").textContent = selectedSubject;
  document.getElementById("questionCount").textContent = `Question ${currentQuestion + 1} of 3`;
  document.getElementById("questionText").textContent = question.text;
  modalProgress.style.width = `${35 + currentQuestion * 20}%`;
  const answers = document.getElementById("answers");
  answers.innerHTML = "";
  question.answers.forEach((answer, index) => {
    const button = document.createElement("button");
    button.textContent = answer;
    button.onclick = () => chooseAnswer(button, index, question.correct);
    answers.appendChild(button);
  });
}

function chooseAnswer(button, index, correct) {
  const buttons = [...document.querySelectorAll(".answers button")];
  buttons.forEach(btn => btn.disabled = true);
  if (index === correct) {
    button.classList.add("correct");
    score++;
  } else {
    button.classList.add("wrong");
    buttons[correct].classList.add("correct");
  }
  setTimeout(() => {
    currentQuestion++;
    if (currentQuestion < 3) showQuestion();
    else showResults();
  }, 650);
}

function showResults() {
  quizStep.style.display = "none";
  resultsStep.style.display = "block";
  modalProgress.style.width = "100%";
  const value = Math.round((score / 3) * 100);
  document.getElementById("scoreValue").textContent = value;
  const title = resultsStep.querySelector("h2");
  title.textContent = value >= 67 ? "You're at an intermediate level" : "You're building a strong foundation";
}

document.getElementById("takeTestBtn").addEventListener("click", () => openTest());
document.getElementById("heroTestBtn").addEventListener("click", () => openTest());
document.getElementById("emptyTestBtn")?.addEventListener("click", () => openTest());
document.getElementById("closeTest").addEventListener("click", closeTest);
testModal.addEventListener("click", event => { if (event.target === testModal) closeTest(); });

document.querySelectorAll("[data-modal-subject]").forEach(button => {
  button.addEventListener("click", () => {
    selectedSubject = button.dataset.modalSubject;
    stepOne.style.display = "none";
    quizStep.style.display = "block";
    showQuestion();
  });
});

document.querySelectorAll(".subject-card").forEach(card => {
  card.addEventListener("click", () => openTest(card.dataset.subject));
});

document.getElementById("createGuideBtn").addEventListener("click", () => {
  closeTest();
  const toast = document.getElementById("toast");
  toast.textContent = `Your ${selectedSubject} study guide is ready`;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 3000);
  switchView("guides");
});

function switchView(view) {
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  document.querySelector(`[data-view="${view}"]`)?.classList.add("active");
  document.getElementById("homeView").classList.toggle("view-hidden", view !== "home");
  document.getElementById("guidesView").classList.toggle("view-hidden", view !== "guides");
  document.getElementById("pageTitle").textContent = view === "guides" ? "My study guides" : "Good afternoon, Maya";
}

document.querySelectorAll("[data-view]").forEach(button => {
  button.addEventListener("click", () => switchView(button.dataset.view));
});
