const questions = [
    {
        question: "Who is known as the Father of the Indian Constitution?",
        options: ["Mahatma Gandhi", "B. R. Ambedkar", "Jawaharlal Nehru", "Sardar Patel"],
        correct: 1
    },
    {
        question: "Who is the ex-officio Chairman of the Rajya Sabha?",
        options: ["The President", "The Prime Minister", "The Vice President", "The Speaker"],
        correct: 2
    },
    {
        question: "Who was the first Prime Minister of India?",
        options: ["Indira Gandhi", "Lal Bahadur Shastri", "Jawaharlal Nehru", "Rajendra Prasad"],
        correct: 2
    },
    {
        question: "The 'Preamble' of the Indian Constitution was inspired by the constitution of which country?",
        options: ["USA", "UK", "France", "Canada"],
        correct: 0
    },
    {
        question: "The President of India is elected for a term of how many years?",
        options: ["4 years", "5 years", "6 years", "Life term"],
        correct: 1
    },
    {
        question: "How many schedules does the Indian Constitution currently have?",
        options: ["8", "10", "12", "14"],
        correct: 2
    },
    {
        question: "Which Article of the Indian Constitution abolishes 'Untouchability'?",
        options: ["Article 14", "Article 19", "Article 17", "Article 21"],
        correct: 2
    },
    {
        question: "Who appoints the Chief Justice of India?",
        options: ["The Prime Minister", "The President", "The Law Minister", "The Lok Sabha"],
        correct: 1
    },
    {
        question: "What is the minimum age required to become the Prime Minister of India?",
        options: ["21 years", "25 years", "30 years", "35 years"],
        correct: 1
    },
    {
        question: "The concept of 'Fundamental Duties' was borrowed from which country?",
        options: ["USA", "UK", "USSR (Russia)", "Germany"],
        correct: 2
    }
];

let currentQuestionIndex = 0;
let score = 0;
let currentPlayer = {
    name: '',
    code: ''
};

// DOM Elements
const startScreen = document.getElementById('start-screen');
const quizContent = document.getElementById('quiz-content');
const resultScreen = document.getElementById('result-screen');
const startBtn = document.getElementById('start-btn');
const restartBtn = document.getElementById('restart-btn');
const printBtn = document.getElementById('print-btn');
const shareBtn = document.getElementById('share-btn');
const scoreDisplay = document.getElementById('score');
const finalScoreDisplay = document.getElementById('final-score');
const resultMessage = document.getElementById('result-message');
const progressBar = document.getElementById('progress-fill');

// Input Elements
const nameInput = document.getElementById('player-name');
const codeInput = document.getElementById('player-code');

// Result Elements
const resultName = document.getElementById('result-name');
const resultCode = document.getElementById('result-code');
const prevResultContainer = document.getElementById('previous-result');
const prevNameDisplay = document.getElementById('prev-name');
const prevCodeDisplay = document.getElementById('prev-code');
const prevScoreDisplay = document.getElementById('prev-score');

// Event Listeners
startBtn.addEventListener('click', startQuiz);
restartBtn.addEventListener('click', nextPerson);
printBtn.addEventListener('click', () => window.print());
shareBtn.addEventListener('click', shareResult);

function startQuiz() {
    const name = nameInput.value.trim();
    const code = codeInput.value.trim();

    if (!name || !code) {
        alert("Please enter both Name and Code to start!");
        return;
    }

    currentPlayer.name = name;
    currentPlayer.code = code;

    currentQuestionIndex = 0;
    score = 0;
    scoreDisplay.textContent = score;

    startScreen.classList.add('hidden');
    resultScreen.classList.add('hidden');
    quizContent.innerHTML = '';

    loadQuestion();
}

function loadQuestion() {
    if (currentQuestionIndex >= questions.length) {
        showResults();
        return;
    }

    const questionData = questions[currentQuestionIndex];

    // Update progress bar
    const progress = ((currentQuestionIndex) / questions.length) * 100;
    progressBar.style.width = `${progress}%`;

    // Create question HTML
    const questionContainer = document.createElement('div');
    questionContainer.className = 'question-container';

    const questionText = document.createElement('div');
    questionText.className = 'question-text';
    questionText.textContent = `${currentQuestionIndex + 1}. ${questionData.question}`;

    const optionsGrid = document.createElement('div');
    optionsGrid.className = 'options-grid';

    questionData.options.forEach((option, index) => {
        const button = document.createElement('button');
        button.className = 'option-btn';
        button.textContent = option;
        button.addEventListener('click', () => selectAnswer(index, questionData.correct, button, optionsGrid));
        optionsGrid.appendChild(button);
    });

    questionContainer.appendChild(questionText);
    questionContainer.appendChild(optionsGrid);

    quizContent.innerHTML = '';
    quizContent.appendChild(questionContainer);
}

function selectAnswer(selectedIndex, correctIndex, selectedButton, optionsGrid) {
    const buttons = optionsGrid.querySelectorAll('.option-btn');
    buttons.forEach(btn => btn.disabled = true);

    if (selectedIndex === correctIndex) {
        selectedButton.classList.add('correct');
        score++;
        scoreDisplay.textContent = score;
    } else {
        selectedButton.classList.add('wrong');
        buttons[correctIndex].classList.add('correct');
    }

    setTimeout(() => {
        currentQuestionIndex++;
        loadQuestion();
    }, 1500);
}

function showResults() {
    quizContent.innerHTML = '';
    resultScreen.classList.remove('hidden');
    quizContent.appendChild(resultScreen);

    // Display Current Result
    finalScoreDisplay.textContent = score;
    resultName.textContent = currentPlayer.name;
    resultCode.textContent = currentPlayer.code;
    progressBar.style.width = '100%';

    // Set Message
    if (score === 10) {
        resultMessage.textContent = "Perfect! You're an Indian Political Science master! 🏆";
    } else if (score >= 7) {
        resultMessage.textContent = "Great job! You know Indian Political Science well! 👏";
    } else if (score >= 4) {
        resultMessage.textContent = "Not bad, but there's room for improvement. 📚";
    } else {
        resultMessage.textContent = "Time to hit the Indian Political Science books! 📖";
    }

    // Load Previous Result
    loadPreviousResult();
}

function loadPreviousResult() {
    const prevData = localStorage.getItem('historyQuizLastResult');

    if (prevData) {
        const { name, code, score } = JSON.parse(prevData);
        prevNameDisplay.textContent = name;
        prevCodeDisplay.textContent = code;
        prevScoreDisplay.textContent = score;
        prevResultContainer.classList.remove('hidden');
    } else {
        prevResultContainer.classList.add('hidden');
    }
}

function nextPerson() {
    // Save current result as previous before resetting
    const resultToSave = {
        name: currentPlayer.name,
        code: currentPlayer.code,
        score: score
    };
    localStorage.setItem('historyQuizLastResult', JSON.stringify(resultToSave));

    // Reset UI
    nameInput.value = '';
    codeInput.value = '';
    startScreen.classList.remove('hidden');
    resultScreen.classList.add('hidden');
    quizContent.innerHTML = ''; // Clear any residual content

    // Reloading is safest to clear all state.
    location.reload();
}

async function shareResult() {
    // Format text to match the visual result card exactly
    const shareText = `Quiz Completed!\n` +
        `${currentPlayer.name} (${currentPlayer.code})\n` +
        `${score} / 10\n` +
        `${resultMessage.textContent}`;

    const shareData = {
        title: 'Indian Political Science Quiz Result',
        text: shareText
    };

    try {
        if (navigator.share) {
            await navigator.share(shareData);
        } else {
            // Fallback for browsers that don't support Web Share API
            await navigator.clipboard.writeText(shareData.text);
            const originalText = shareBtn.textContent;
            shareBtn.textContent = "Copied! ✅";
            setTimeout(() => {
                shareBtn.textContent = originalText;
            }, 2000);
        }
    } catch (err) {
        console.error('Error sharing:', err);
    }
}
