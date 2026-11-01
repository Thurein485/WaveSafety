// AOS animation
AOS.init({
    duration: 800,
    once: true,
    offset: 80
});


// checklist
const duringChecks = document.querySelectorAll(".during-check");

const checklistStatus = document.getElementById("checklist-status");
const resetChecklist = document.getElementById("reset-during-checklist");
const checklistProgress = document.getElementById("checklist-progress");
const checklistPercentage = document.getElementById("checklist-percentage");
const progressContainer = document.querySelector(".supply-progress-bar");

const checklistStorage = "waveSafetyDuringChecklist";


// save checklist
function saveChecklist() {
    let checkedItems = [];

    duringChecks.forEach(function (checkbox) {
        if (checkbox.checked) {
            checkedItems.push(checkbox.value);
        }
    });

    localStorage.setItem(checklistStorage, JSON.stringify(checkedItems));
}


// update checklist
function updateChecklist() {
    let completed = 0;

    duringChecks.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    const percentage = Math.round((completed / duringChecks.length) * 100);

    checklistProgress.style.width = percentage + "%";
    checklistPercentage.textContent = percentage + "%";

    progressContainer.setAttribute("aria-valuenow", percentage);

    if (completed === duringChecks.length) {
        checklistStatus.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> All essential supplies are ready!';

    } else if (completed > 0) {
        checklistStatus.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> ' +
            completed + " of " + duringChecks.length +
            " supplies prepared. Keep going!";

    } else {
        checklistStatus.innerHTML =
            '<i class="fa-solid fa-circle-info"></i> Start checking your supplies.';
    }
}


// load checklist
function loadChecklist() {
    const savedItems = localStorage.getItem(checklistStorage);

    if (savedItems) {
        try {
            const checkedItems = JSON.parse(savedItems);

            duringChecks.forEach(function (checkbox) {
                checkbox.checked = checkedItems.includes(checkbox.value);
            });

        } catch (error) {
            localStorage.removeItem(checklistStorage);
        }
    }

    updateChecklist();
}


// checklist events
duringChecks.forEach(function (checkbox) {
    checkbox.addEventListener("change", function () {
        saveChecklist();
        updateChecklist();
    });
});


// reset checklist
resetChecklist.addEventListener("click", function () {
    duringChecks.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    localStorage.removeItem(checklistStorage);

    updateChecklist();
});


// flood safety questions
const questions = [
    {
        question: "What should you do when floodwater starts entering your home?",
        options: [
            "A. Move to higher ground",
            "B. Stay and protect your belongings",
            "C. Walk through the floodwater"
        ],
        answer: 0,
        explanation: "Correct! Move to higher ground and follow official evacuation instructions."
    },

    {
        question: "What should you do if authorities issue an evacuation warning?",
        options: [
            "A. Ignore the warning",
            "B. Wait until the water reaches your home",
            "C. Follow instructions and evacuate promptly"
        ],
        answer: 2,
        explanation: "Correct! Follow official warnings and leave promptly when instructed."
    },

    {
        question: "Is it safe to walk through floodwater?",
        options: [
            "A. Yes, if the water looks shallow",
            "B. No, it may hide dangerous currents and debris",
            "C. Yes, if you walk slowly"
        ],
        answer: 1,
        explanation: "Correct! Even shallow-looking floodwater can be dangerous."
    },

    {
        question: "What should you do if you see a fallen power line?",
        options: [
            "A. Stay away and report it to authorities",
            "B. Move it using a wooden stick",
            "C. Walk past it carefully"
        ],
        answer: 0,
        explanation: "Correct! Stay far away and report the danger to the authorities."
    },

    {
        question: "What should you do before drinking water that may have been contaminated by floodwater?",
        options: [
            "A. Drink it if it looks clean",
            "B. Mix it with cold water",
            "C. Use a safe water source or follow official treatment advice"
        ],
        answer: 2,
        explanation: "Correct! Floodwater can contaminate drinking water even when it looks clean."
    }
];


// quiz elements
const questionNumber = document.getElementById("question-number");
const questionText = document.getElementById("question-text");
const challengeOptions = document.getElementById("challenge-options");
const challengeFeedback = document.getElementById("challenge-feedback");
const nextQuestion = document.getElementById("next-question");

const quizScore = document.getElementById("quiz-score");
const quizProgress = document.getElementById("quiz-progress");


// quiz variables
let currentQuestion = 0;
let score = 0;
let answered = false;
let quizFinished = false;


// display question
function showQuestion() {
    const question = questions[currentQuestion];

    answered = false;
    quizFinished = false;

    questionNumber.textContent =
        "QUESTION " + (currentQuestion + 1) + " OF " + questions.length;

    questionText.textContent = question.question;

    quizScore.textContent = "SCORE: " + score;

    quizProgress.style.width =
        ((currentQuestion + 1) / questions.length) * 100 + "%";

    challengeOptions.innerHTML = "";

    question.options.forEach(function (option, index) {
        const button = document.createElement("button");

        button.type = "button";
        button.className = "challenge-option";
        button.textContent = option;

        button.addEventListener("click", function () {
            checkAnswer(index);
        });

        challengeOptions.appendChild(button);
    });

    challengeFeedback.innerHTML =
        '<i class="fa-solid fa-circle-info"></i> Choose an answer to see your result.';

    challengeFeedback.className = "challenge-feedback";

    nextQuestion.disabled = true;

    nextQuestion.innerHTML =
        'Next question <i class="fa-solid fa-arrow-right"></i>';
}


// check answer
function checkAnswer(selectedAnswer) {
    if (answered) {
        return;
    }

    answered = true;

    const question = questions[currentQuestion];

    const options = challengeOptions.querySelectorAll(".challenge-option");

    options.forEach(function (button, index) {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedAnswer && selectedAnswer !== question.answer) {
            button.classList.add("wrong");
        }
    });

    if (selectedAnswer === question.answer) {
        score++;

        challengeFeedback.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> ' + question.explanation;

        challengeFeedback.classList.add("correct-feedback");

    } else {
        challengeFeedback.innerHTML =
            '<i class="fa-solid fa-circle-xmark"></i> Not quite! ' + question.explanation;

        challengeFeedback.classList.add("wrong-feedback");
    }

    quizScore.textContent = "SCORE: " + score;

    nextQuestion.disabled = false;

    if (currentQuestion === questions.length - 1) {
        nextQuestion.innerHTML =
            'See my result <i class="fa-solid fa-arrow-right"></i>';
    }
}


// next question
nextQuestion.addEventListener("click", function () {
    if (!answered) {
        return;
    }

    if (quizFinished) {
        currentQuestion = 0;
        score = 0;

        showQuestion();

        return;
    }

    currentQuestion++;

    if (currentQuestion < questions.length) {
        showQuestion();

    } else {
        showResult();
    }
});


// show final result
function showResult() {
    quizFinished = true;

    questionNumber.textContent = "CHALLENGE COMPLETED";

    questionText.textContent =
        "You scored " + score + " out of " + questions.length + "!";

    quizScore.textContent = "FINAL SCORE: " + score;

    quizProgress.style.width = "100%";

    challengeOptions.innerHTML = "";

    challengeFeedback.className = "challenge-feedback";

    if (score === questions.length) {
        challengeFeedback.innerHTML =
            '<i class="fa-solid fa-trophy"></i> Excellent! You know your flood safety rules. Keep following official instructions.';

        challengeFeedback.classList.add("correct-feedback");

    } else if (score >= 3) {
        challengeFeedback.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> Good job! Review the questions you missed to improve your safety knowledge.';

        challengeFeedback.classList.add("correct-feedback");

    } else {
        challengeFeedback.innerHTML =
            '<i class="fa-solid fa-book-open"></i> Keep learning! Review the flood safety tips and try again.';

        challengeFeedback.classList.add("wrong-feedback");
    }

    nextQuestion.disabled = false;

    nextQuestion.innerHTML =
        'Try again <i class="fa-solid fa-rotate-right"></i>';
}


// initialize
loadChecklist();
showQuestion();