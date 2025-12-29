const questions = [
    {
        question: "What does CSS stand for?",
        answers: ["Creative Style Sheets", "Cascading Style Sheets", "Computer Style Sheets", "Colorful Style Sheets"],
        correct: 1
    },
    {
        question: "Which HTML tag is used to define an internal style sheet?",
        answers: ["<script>", "<css>", "<style>", "<link>"],
        correct: 2
    },
    {
        question: "Which property is used to change the background color?",
        answers: ["color", "bgcolor", "background-color", "fill"],
        correct: 2
    },
    {
        question: "How do you select an element with id 'demo'?",
        answers: [".demo", "#demo", "demo", "*demo"],
        correct: 1
    },
    {
        question: "Which property is used to change the font of an element?",
        answers: ["font-style", "font-weight", "font-family", "text-style"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;

// Elements
const startBtn = document.getElementById('start-button');
const restartBtn = document.getElementById('restart-btn');
const screens = document.querySelectorAll('.screen');
const questionText = document.getElementById('question-text');
const answersContainer = document.getElementById('answers-container');
const currentCountEl = document.getElementById('current-question');
const scoreEl = document.getElementById('score');
const progressBar = document.getElementById('progress');

// Start Game
startBtn.addEventListener('click', () => {
    showScreen('quiz-screen');
    loadQuestion();
});

// Restart Game
restartBtn.addEventListener('click', () => {
    currentQuestionIndex = 0;
    score = 0;
    scoreEl.innerText = score;
    showScreen('start-screen');
});

function showScreen(screenId) {
    screens.forEach(screen => {
        screen.classList.remove('active');
        if(screen.id === screenId) screen.classList.add('active');
    });
}

function loadQuestion() {
    const currentQuestion = questions[currentQuestionIndex];
    questionText.innerText = currentQuestion.question;
    currentCountEl.innerText = currentQuestionIndex + 1;
    
    // Update Progress Bar
    const progressPercent = ((currentQuestionIndex + 1) / questions.length) * 100;
    progressBar.style.width = `${progressPercent}%`;

    // Clear and build answers
    answersContainer.innerHTML = '';
    currentQuestion.answers.forEach((answer, index) => {
        const button = document.createElement('button');
        button.innerText = answer;
        button.className = "w-full text-left p-4 rounded-lg border-2 border-stone-200 hover:border-rose-400 hover:bg-rose-50 transition-all duration-200 text-gray-700 font-medium";
        button.addEventListener('click', () => selectAnswer(index));
        answersContainer.appendChild(button);
    });
}

function selectAnswer(selectedIndex) {
    const correctIndex = questions[currentQuestionIndex].correct;
    
    if(selectedIndex === correctIndex) {
        score++;
        scoreEl.innerText = score;
    }

    currentQuestionIndex++;

    if(currentQuestionIndex < questions.length) {
        loadQuestion();
    } else {
        showResult();
    }
}

function showResult() {
    showScreen('result-screen');
    document.getElementById('final-score').innerText = score;
    document.getElementById('max-score').innerText = questions.length;
    
    const message = document.getElementById('result-message');
    if(score === questions.length) message.innerText = "Perfect Score! 🎉";
    else if(score > 2) message.innerText = "Great Job! 👍";
    else message.innerText = "Better luck next time! 📚";
}