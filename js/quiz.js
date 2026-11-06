// quiz questions
const quizzes = {

    before: {
        title: "BEFORE A FLOOD",
        questions: [
            {
                question: "What should you prepare before the rainy season begins?",
                options: [
                    "An emergency kit with essential supplies",
                    "Only extra clothes and shoes",
                    "Decorations for the house",
                    "Extra electronic devices"
                ],
                answer: 0,
                explanation: "An emergency kit should include drinking water, food, a flashlight, batteries, first-aid supplies, and important items."
            },
            {
                question: "Where should you keep important documents before a flood?",
                options: [
                    "On the floor",
                    "Inside an open box outside",
                    "In a waterproof bag in a safe, elevated place",
                    "Beside the windows"
                ],
                answer: 2,
                explanation: "Keep identity documents and important papers in waterproof bags and store them somewhere safe and elevated."
            },
            {
                question: "What should you do when you receive an official flood warning?",
                options: [
                    "Ignore it until water enters your home",
                    "Prepare to evacuate and follow official instructions",
                    "Go outside to watch the river",
                    "Wait for your neighbours to leave first"
                ],
                answer: 1,
                explanation: "Early preparation gives you more time to move to safety. Follow instructions from local authorities."
            },
            {
                question: "Which item is especially important during a power outage?",
                options: [
                    "A television",
                    "A decorative lamp",
                    "A cooking appliance",
                    "A flashlight with extra batteries"
                ],
                answer: 3,
                explanation: "A flashlight and spare batteries help you see safely when electricity is unavailable."
            },
            {
                question: "Why should families prepare an evacuation plan?",
                options: [
                    "To decide where to shop",
                    "To avoid talking to neighbours",
                    "To know where to go and how to contact each other",
                    "To make the house look organised"
                ],
                answer: 2,
                explanation: "An evacuation plan helps family members know their safe destination, route, and meeting point."
            }
        ]
    },

    during: {
        title: "DURING A FLOOD",
        questions: [
            {
                question: "Floodwater is rising around your home. What should you do?",
                options: [
                    "Move to higher ground and follow evacuation instructions",
                    "Walk through the floodwater to find another road",
                    "Stay downstairs and wait",
                    "Touch electrical appliances to check whether they work"
                ],
                answer: 0,
                explanation: "Move to a safer, higher location. Follow evacuation instructions and avoid entering floodwater."
            },
            {
                question: "Why should you avoid walking or driving through floodwater?",
                options: [
                    "It always damages your shoes",
                    "It can hide dangerous objects, strong currents, and open drains",
                    "It makes your clothes dirty",
                    "It is always very cold"
                ],
                answer: 1,
                explanation: "Floodwater can be deeper or faster than it appears and may hide drains, debris, and other hazards."
            },
            {
                question: "What should you do if you are inside a building and floodwater enters the ground floor?",
                options: [
                    "Go into the basement",
                    "Stand near the electrical panel",
                    "Move to a higher level if it is safe and contact emergency help",
                    "Swim outside immediately"
                ],
                answer: 2,
                explanation: "Move to a higher level if you can do so safely. Contact local emergency services or rescue teams."
            },
            {
                question: "What should you do with electrical appliances if flooding is approaching?",
                options: [
                    "Use them before they get wet",
                    "Put them on the floor",
                    "Touch wet plugs to unplug them",
                    "Stay away from electrical equipment and only switch off power if safe"
                ],
                answer: 3,
                explanation: "Water and electricity can cause electrocution. Never touch wet electrical equipment. Only turn off power from a dry, safe location."
            },
            {
                question: "What is the safest response when local authorities order evacuation?",
                options: [
                    "Leave promptly using the recommended safe route",
                    "Wait until the water reaches your door",
                    "Stay home to protect belongings",
                    "Take a shortcut through flooded streets"
                ],
                answer: 0,
                explanation: "Follow evacuation orders promptly and use the recommended safe route. Do not risk your life to protect belongings."
            }
        ]
    },

    after: {
        title: "AFTER A FLOOD",
        questions: [
            {
                question: "When should you return to your home after evacuation?",
                options: [
                    "As soon as the rain stops",
                    "When neighbours begin returning",
                    "Only when authorities say it is safe",
                    "When the streets look dry"
                ],
                answer: 2,
                explanation: "Floodwater may leave hidden structural, electrical, and contamination hazards. Wait for official safety advice."
            },
            {
                question: "What should you do if your house has been damaged by floodwater?",
                options: [
                    "Enter immediately to collect belongings",
                    "Stay away from unsafe areas and get the building checked",
                    "Touch damaged walls to test them",
                    "Sleep inside the building"
                ],
                answer: 1,
                explanation: "Flooding can weaken buildings. Stay away from damaged structures until they have been checked by qualified people."
            },
            {
                question: "What should you do with drinking water that may have been contaminated by floodwater?",
                options: [
                    "Drink it if it looks clear",
                    "Mix it with cold water",
                    "Use it without checking",
                    "Use safe bottled or properly treated water"
                ],
                answer: 3,
                explanation: "Floodwater can contaminate drinking water even when it looks clear. Use bottled or properly treated water."
            },
            {
                question: "What should you wear when cleaning a flooded area?",
                options: [
                    "Protective gloves, boots, and suitable clothing",
                    "Bare feet and shorts",
                    "Only sandals",
                    "No protection is needed"
                ],
                answer: 0,
                explanation: "Protective equipment helps reduce contact with contaminated water, sharp objects, and dirty surfaces."
            },
            {
                question: "What should you do if you find a fallen electrical wire after a flood?",
                options: [
                    "Move it with a wooden stick",
                    "Step over it carefully",
                    "Stay away and report it to the electricity provider or authorities",
                    "Pour water on it"
                ],
                answer: 2,
                explanation: "A fallen wire may still carry electricity. Keep away and report it immediately."
            }
        ]
    },

    help: {
        title: "HELPING OTHERS",
        questions: [
            {
                question: "An older neighbour lives alone and floodwater is rising. What is a safe way to help?",
                options: [
                    "Tell them to walk through the water alone",
                    "Check on them, contact rescue services, and help them evacuate if safe",
                    "Ignore them because they are not family",
                    "Ask them to wait until the water goes down"
                ],
                answer: 1,
                explanation: "Check on vulnerable neighbours, contact local rescue services, and help them move only when it is safe."
            },
            {
                question: "You see someone struggling in fast-moving floodwater. What should you do?",
                options: [
                    "Jump into the water immediately",
                    "Swim toward them without equipment",
                    "Drive into the water to reach them",
                    "Call trained rescuers and offer help from a safe location"
                ],
                answer: 3,
                explanation: "Do not enter dangerous floodwater. Contact trained rescue teams and follow their instructions."
            },
            {
                question: "How can you help children during a flood evacuation?",
                options: [
                    "Keep them close, calm, and with a trusted adult",
                    "Allow them to walk ahead alone",
                    "Let them play near floodwater",
                    "Ask them to collect belongings"
                ],
                answer: 0,
                explanation: "Children need close supervision. Keep them calm and together with a responsible adult."
            },
            {
                question: "What is a useful way to support flood-affected families?",
                options: [
                    "Share unverified information",
                    "Visit flooded areas without permission",
                    "Donate needed supplies through trusted relief organisations",
                    "Take photographs of families without permission"
                ],
                answer: 2,
                explanation: "Donate useful supplies through trusted organisations and respect the privacy and dignity of affected families."
            },
            {
                question: "How can neighbours help each other before the rainy season?",
                options: [
                    "Hide flood warnings",
                    "Share reliable warnings and plan safe meeting points",
                    "Block evacuation routes",
                    "Ignore people who need assistance"
                ],
                answer: 1,
                explanation: "Sharing reliable information and planning together can help communities prepare and respond more safely."
            }
        ]
    },

    situations: {
        title: "FLOOD SAFETY SITUATIONS",
        questions: [
            {
                question: "You are travelling and notice that the road ahead is covered with floodwater. What should you do?",
                options: [
                    "Drive quickly through it",
                    "Follow another vehicle through the water",
                    "Stop at a safe place and find an alternative route",
                    "Walk through the water to check its depth"
                ],
                answer: 2,
                explanation: "Never assume a flooded road is safe. Stop somewhere safe and find another route."
            },
            {
                question: "Your family receives a flood warning while some members are away from home. What should you do?",
                options: [
                    "Contact family members and follow your agreed emergency plan",
                    "Wait until everyone returns before preparing",
                    "Turn off your phones",
                    "Ignore the warning"
                ],
                answer: 0,
                explanation: "Contact family members and follow your communication and evacuation plan."
            },
            {
                question: "You notice that a nearby river is rising quickly after heavy rain. What is the safest action?",
                options: [
                    "Go closer to take photographs",
                    "Stay near the riverbank",
                    "Wait beside the river for updates",
                    "Move away from the river and follow official warnings"
                ],
                answer: 3,
                explanation: "Move away from riverbanks and low-lying areas. Rising water can cause sudden flooding."
            },
            {
                question: "You are trapped inside a building by floodwater. What should you do?",
                options: [
                    "Enter the floodwater and swim away",
                    "Move to a safe higher location, call for help, and signal rescuers",
                    "Hide in a basement",
                    "Touch electrical wires to attract attention"
                ],
                answer: 1,
                explanation: "Move to a safe higher location if possible, contact rescue services, and make yourself visible to rescuers."
            },
            {
                question: "A friend shares a message online claiming that a dam has broken, but there is no reliable source. What should you do?",
                options: [
                    "Forward it to everyone immediately",
                    "Add more details to the message",
                    "Check official announcements before sharing it",
                    "Ignore all future flood warnings"
                ],
                answer: 2,
                explanation: "Unverified messages can cause panic. Check information with reliable official sources before sharing."
            }
        ]
    }
};
// Get a storage key for the currently logged-in user
// Get a storage key for the currently logged-in user
function getUserStorageKey(key) {

    let currentUser = null;

    try {
        currentUser = JSON.parse(
            localStorage.getItem("currentUser") || "null"
        );
    } catch (error) {
        currentUser = null;
    }

    const userId = currentUser && currentUser.email
        ? currentUser.email.toLowerCase()
        : "guest";

    return userId + "_" + key;
}
function getChallengePoints() {
    let completedChallenges = JSON.parse(localStorage.getItem(getUserStorageKey("floodCompletedChallenges")) || "[]");

    return completedChallenges.length * 50;
}
// saved points and progress
let totalPoints = Number(localStorage.getItem(getUserStorageKey("floodQuizPoints"))) || 0;

let completedQuizzes = JSON.parse(
    localStorage.getItem(getUserStorageKey("floodCompletedQuizzes")) || "[]"
);

let answeredQuestions = JSON.parse(
    localStorage.getItem(getUserStorageKey("floodAnsweredQuestions")) || "[]"
);

let perfectQuizzes = JSON.parse(
    localStorage.getItem(getUserStorageKey("floodPerfectQuizzes")) || "[]"
);



// current quiz information
let currentQuiz = "";
let currentQuestion = 0;
let currentScore = 0;
let earnedThisQuiz = 0;
let selectedAnswer = null;
let answerChecked = false;


// page elements
const quizList = document.getElementById("quiz-list");
const quizArea = document.getElementById("quiz-area");
const resultArea = document.getElementById("result-area");

const totalPointsDisplay = document.getElementById("total-points");
const completedCountDisplay = document.getElementById("completed-count");
const answeredCountDisplay = document.getElementById("answered-count");

const quizTopic = document.getElementById("quiz-topic");
const questionNumber = document.getElementById("question-number");
const questionScore = document.getElementById("question-score");
const questionText = document.getElementById("question-text");
const answerOptions = document.getElementById("answer-options");
const answerFeedback = document.getElementById("answer-feedback");

const progressFill = document.getElementById("progress-fill");
const nextButton = document.getElementById("next-btn");


// save progress
function saveProgress() {

    localStorage.setItem(
        getUserStorageKey("floodQuizPoints"),totalPoints
    );

    localStorage.setItem(
        getUserStorageKey("floodCompletedQuizzes"),
        JSON.stringify(completedQuizzes)
    );

    localStorage.setItem(
        getUserStorageKey("floodAnsweredQuestions"),
        JSON.stringify(answeredQuestions)
    );

    localStorage.setItem(
        getUserStorageKey("floodPerfectQuizzes"),
        JSON.stringify(perfectQuizzes)
    );
}


// update points dashboard
function updateDashboard() {
    totalPointsDisplay.textContent = totalPoints + getChallengePoints();

    completedCountDisplay.textContent =
        completedQuizzes.length + " / 5";

    answeredCountDisplay.textContent =
        answeredQuestions.length;
}


// start a quiz
function startQuiz(quizName) {
    currentQuiz = quizName;
    currentQuestion = 0;
    currentScore = 0;
    earnedThisQuiz = 0;

    quizList.hidden = true;
    resultArea.hidden = true;
    quizArea.hidden = false;

    quizTopic.textContent = quizzes[currentQuiz].title;

    showQuestion();

    quizArea.scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// show question
function showQuestion() {
    const question = quizzes[currentQuiz].questions[currentQuestion];

    selectedAnswer = null;
    answerChecked = false;

    questionNumber.textContent =
        "QUESTION " + (currentQuestion + 1) + " OF 5";

    questionScore.textContent =
        currentScore + " / 5 Correct";

    questionText.textContent = question.question;

    progressFill.style.width =
        (currentQuestion / 5) * 100 + "%";

    answerFeedback.hidden = true;
    answerFeedback.textContent = "";
    answerFeedback.className = "answer-feedback";

    nextButton.disabled = true;
    nextButton.textContent = "Check Answer";

    answerOptions.innerHTML = "";

    question.options.forEach(function(option, index) {
        const button = document.createElement("button");

        button.className = "answer-option";

        button.innerHTML =
            '<span class="option-letter">' +
            String.fromCharCode(65 + index) +
            '</span><span>' + option + '</span>';

        button.addEventListener("click", function() {
            selectAnswer(index);
        });

        answerOptions.appendChild(button);
    });
}


// select an answer
function selectAnswer(index) {
    if (answerChecked) {
        return;
    }

    selectedAnswer = index;

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(function(button, buttonIndex) {
        button.classList.remove("selected");

        if (buttonIndex === index) { 
            button.classList.add("selected");
        }
    });

    nextButton.disabled = false;
}


// check answer
function checkAnswer() {
    const question = quizzes[currentQuiz].questions[currentQuestion];

    if (selectedAnswer === null || answerChecked) {
        return;
    }

    answerChecked = true;

    const buttons = answerOptions.querySelectorAll(".answer-option");

    buttons.forEach(function(button, index) {
        button.disabled = true;

        if (index === question.answer) {
            button.classList.add("correct");
        }

        if (index === selectedAnswer && selectedAnswer !== question.answer) {
            button.classList.add("wrong");
        }
    });

    const questionId = currentQuiz + "-q" + currentQuestion;

    if (selectedAnswer === question.answer) {
        currentScore++;

        // award points only once for each question
        if (!answeredQuestions.includes(questionId)) {
            totalPoints += 10;
            earnedThisQuiz += 10;

            answeredQuestions.push(questionId);
        }

        answerFeedback.textContent =
            "Correct! " + question.explanation;

        answerFeedback.classList.add("correct-feedback");

    } else {
        answerFeedback.textContent =
            "Not quite. " + question.explanation;

        answerFeedback.classList.add("wrong-feedback");
    }

    answerFeedback.hidden = false;

    saveProgress();
    updateDashboard();

    nextButton.textContent =
        currentQuestion === 4 ? "See Results" : "Next Question";

    progressFill.style.width =
        ((currentQuestion + 1) / 5) * 100 + "%";
}


// move to next question
function nextQuestion() {
    if (!answerChecked) {
        checkAnswer();
        return;
    }

    if (currentQuestion < 4) {
        currentQuestion++;
        showQuestion();
    } else {
        finishQuiz();
    }
}


// finish quiz
function finishQuiz() {
    let bonusPoints = 0;

    // completion bonus only once
    if (!completedQuizzes.includes(currentQuiz)) {
        totalPoints += 20;
        bonusPoints += 20;

        completedQuizzes.push(currentQuiz);
    }

    // perfect score bonus only once
    if (
        currentScore === 5 &&
        !perfectQuizzes.includes(currentQuiz)
    ) {
        totalPoints += 10;
        bonusPoints += 10;

        perfectQuizzes.push(currentQuiz);
    }

    saveProgress();
    updateDashboard();

    quizArea.hidden = true;
    resultArea.hidden = false;

    document.getElementById("final-score").textContent =
        currentScore + " / 5";

    document.getElementById("earned-points").textContent =
        "+" + (earnedThisQuiz + bonusPoints);

    document.getElementById("result-title").textContent =
        currentScore === 5 ? "Perfect Score!" :
        currentScore >= 3 ? "Well Done!" : "Keep Practising!";

    document.getElementById("result-message").textContent =
        "You answered " + currentScore +
        " out of 5 questions correctly.";

    if (bonusPoints === 30) {
        document.getElementById("result-note").textContent =
            "Amazing! You earned the completion bonus and perfect score bonus!";

    } else if (bonusPoints === 20) {
        document.getElementById("result-note").textContent =
            "You earned the first-time quiz completion bonus!";

    } else if (bonusPoints === 10) {
        document.getElementById("result-note").textContent =
            "You earned a bonus for getting every question correct!";

    } else {
        document.getElementById("result-note").textContent =
            "You have already collected the available bonus points for this quiz. Keep practising!";
    }

    resultArea.scrollIntoView({
        behavior: "smooth",
        block: "center"
    });
}


// return to quiz list
function backToQuizzes() {
    quizArea.hidden = true;
    resultArea.hidden = true;
    quizList.hidden = false;

    updateDashboard();

    document.querySelector(".section-heading").scrollIntoView({
        behavior: "smooth",
        block: "start"
    });
}


// quiz buttons
const startButtons = document.querySelectorAll(".start-quiz-btn[data-quiz]");

startButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const quizName = button.getAttribute("data-quiz");

        startQuiz(quizName);
    });
});


// check answer / next question
nextButton.addEventListener("click", nextQuestion);


// back button
document.getElementById("back-btn").addEventListener(
    "click",
    backToQuizzes
);

document.getElementById("result-back-btn").addEventListener(
    "click",
    backToQuizzes
);


// retry quiz
document.getElementById("retry-btn").addEventListener(
    "click",
    function() {
        startQuiz(currentQuiz);
    }
);


// load dashboard when page opens
updateDashboard();