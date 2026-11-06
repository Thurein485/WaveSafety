// challenge information
const challengeTasks = [
    {
        id: 1,
        points: 50,
        name: "Build an Emergency Kit"
    },
    {
        id: 2,
        points: 50,
        name: "Create an Evacuation Plan"
    },
    {
        id: 3,
        points: 50,
        name: "Know Your Flood Warnings"
    },
    {
        id: 4,
        points: 50,
        name: "Help a Neighbour Prepare"
    },
    {
        id: 5,
        points: 50,
        name: "Share a Flood Safety Message"
    }
];


// leaderboard participants
const pointParticipants = [
    { 
        name: "Aye Chan", 
        points: 420 },
    { 
        name: "Min Thant", 
        points: 350 },
    { 
        name: "Thiri Win", 
        points: 280 },
    { 
        name: "Htet Htet", 
        points: 190 
    } 
];


// Use the same per-user storage namespace as the quiz page.
function getChallengeStorageKey(key) {
    let currentUser = null;

    try {
        currentUser = JSON.parse(localStorage.getItem("currentUser") || "null");
    } catch (error) {
        currentUser = null;
    }

    const userId = currentUser && currentUser.email
        ? currentUser.email.toLowerCase()
        : "guest";

    return userId + "_" + key;
}


// Load the current user's progress, with a fallback for progress saved by the
// older unscoped version of this page.
const challengeProgressKey = getChallengeStorageKey("floodCompletedChallenges");
const savedChallengeProgress = localStorage.getItem(challengeProgressKey)
    ?? localStorage.getItem("floodCompletedChallenges");
let completedTasks = [];

try {
    const parsedChallengeProgress = JSON.parse(savedChallengeProgress || "[]");
    completedTasks = Array.isArray(parsedChallengeProgress)
        ? parsedChallengeProgress
        : [];
} catch (error) {
    completedTasks = [];
}


// get the points collected from the quizzes page
function getQuizPoints() {

    return Number(localStorage.getItem(getChallengeStorageKey("floodQuizPoints"))) || 0;

}

// get the points earned from challenges
function getChallengePoints() {
    return completedTasks.length * 50;
}


// calculate total points
function getTotalPoints() {
    return getQuizPoints() + getChallengePoints();
}


// save completed challenges
function saveChallenges() {

    localStorage.setItem(
<<<<<<< HEAD
        getUserStorageKey("floodCompletedChallenges"),
=======
        challengeProgressKey,
>>>>>>> b1e12b966c7b7fbb231f84549aee50f7764fc6e9
        JSON.stringify(completedTasks)
    );

}


// update the overview dashboard
function updateOverview() {
    const totalPoints = getTotalPoints();
    const completedCount = completedTasks.length;
    const percentage = (completedCount / challengeTasks.length) * 100;

    document.getElementById("total-points").textContent =
        totalPoints;

    document.getElementById("completed-challenges").textContent =
        completedCount + " / " + challengeTasks.length;

    document.getElementById("overall-percentage").textContent =
        Math.round(percentage) + "%";

    document.getElementById("overall-fill").style.width =
        percentage + "%";

    if (completedCount === 5) {
        document.getElementById("overall-message").textContent =
            "Amazing! You have completed every flood safety challenge!";
    } else if (completedCount > 0) {
        document.getElementById("overall-message").textContent =
            "Great progress! Keep going and complete your remaining challenges.";
    } else {
        document.getElementById("overall-message").textContent =
            "Start completing challenges to build your flood safety skills!";
    }
}


// update the challenge task buttons
function updateChallenges() {
    challengeTasks.forEach(function(task) {
        const taskElement = document.querySelector(
            '.complete-btn[data-task="' + task.id + '"]'
        );

        const statusElement = document.getElementById(
            "status-" + task.id
        );

        const card = taskElement.closest(".challenge-item");

        if (completedTasks.includes(task.id)) {
            taskElement.textContent = "Completed";
            taskElement.disabled = true;

            statusElement.textContent = "Completed successfully";

            card.classList.add("completed");

        } else {
            taskElement.textContent = "Complete Challenge";
            taskElement.disabled = false;

            statusElement.textContent = "Not completed";

            card.classList.remove("completed");
        }
    });
}


// unlock awards
function updateAwards() {
    const totalPoints = getTotalPoints();
    const completedCount = completedTasks.length;

    const awards = [
        totalPoints >= 50,
        completedCount >= 2,
        completedCount === 5,
        totalPoints >= 200,
        totalPoints >= 500
    ];

    let unlockedCount = 0;

    awards.forEach(function(unlocked, index) {
        const awardCard = document.getElementById(
            "award-" + (index + 1)
        );

        const status = awardCard.querySelector(".award-status");

        if (unlocked) {
            awardCard.classList.add("unlocked");
            status.textContent = "Unlocked";
            unlockedCount++;

        } else {
            awardCard.classList.remove("unlocked");
            status.textContent = "Locked";
        }
    });

    document.getElementById("unlocked-awards").textContent =
        unlockedCount + " / 5";
}


// show notification
function showToast(message) {
    const toast = document.getElementById("challenge-toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(function() {
        toast.classList.remove("show");
    }, 2500);
}


// complete a challenge
function completeChallenge(taskId) {
    const task = challengeTasks.find(function(item) {
        return item.id === taskId;
    });

    if (!task || completedTasks.includes(taskId)) {
        return;
    }

    completedTasks.push(taskId);

    // save challenge progress
    saveChallenges();

    // update all page sections
    updatePage();

    showToast("Challenge completed! +" + task.points + " points earned.");
}


// leaderboard
function updateLeaderboard() {
    const leaderboard = document.getElementById("leaderboard-list");

    const participants = [...pointParticipants];
<<<<<<< HEAD
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));
=======
>>>>>>> b1e12b966c7b7fbb231f84549aee50f7764fc6e9

    // add the current user using their saved points
    participants.push({
        name: currentUser.name,
        points: getTotalPoints(),
        isUser: true
    });

    // sort participants from highest to lowest points
    participants.sort(function(a, b) {
        return b.points - a.points;
    });

    leaderboard.innerHTML = "";

    participants.forEach(function(person, index) {
        const row = document.createElement("div");

        row.className = "leaderboard-row";

        if (person.isUser) {
            row.classList.add("current-user");
        }

        let rankClass = "";

        if (index === 0) {
            rankClass = "first";
        } else if (index === 1) {
            rankClass = "second";
        } else if (index === 2) {
            rankClass = "third";
        }

        let participantName = person.name;

        if (person.isUser) {
            participantName += ' <span class="you-label">YOU</span>';
        }

        row.innerHTML = `
            <div class="rank-number ${rankClass}">
                #${index + 1}
            </div>

            <div class="participant">
                <div class="participant-avatar">
                    <i class="bi bi-person-fill"></i>
                </div>

                <div>${participantName}</div>
            </div>

            <div class="participant-points">
                ${person.points} pts
            </div>
        `;

        leaderboard.appendChild(row);
    });
}


// update the entire page
function updatePage() {
    updateOverview();
    updateChallenges();
    updateAwards();
    updateLeaderboard();
}


// challenge buttons
const challengeButtons = document.querySelectorAll(".complete-btn");

challengeButtons.forEach(function(button) {
    button.addEventListener("click", function() {
        const taskId = Number(button.getAttribute("data-task"));

        completeChallenge(taskId);
    });
});


// load saved progress
updatePage();

// reset progress elements

const resetButton = document.getElementById("reset-progress");
const resetModal = document.getElementById("reset-modal");
const cancelReset = document.getElementById("cancel-reset");
const confirmReset = document.getElementById("confirm-reset");


// open confirmation modal

resetButton.addEventListener("click", function() {
    resetModal.classList.add("show");
});


// cancel reset

cancelReset.addEventListener("click", function() {
    resetModal.classList.remove("show");
});


// confirm reset

confirmReset.addEventListener("click", function() {

    // clear completed challenges

    localStorage.removeItem(challengeProgressKey);
    // Remove the legacy key too so older saved progress does not reappear.
    localStorage.removeItem("floodCompletedChallenges");

    // reset the saved challenge list

<<<<<<< HEAD
    const completedChallenges = [];
=======
    completedTasks = [];
>>>>>>> b1e12b966c7b7fbb231f84549aee50f7764fc6e9

    // close modal

    resetModal.classList.remove("show");

    // update the page

    updatePage();

    // show confirmation message

    showToast("Challenge progress has been reset!");

});


// close modal when clicking outside

resetModal.addEventListener("click", function(event) {

    if (event.target === resetModal) {
        resetModal.classList.remove("show");
    }

});
