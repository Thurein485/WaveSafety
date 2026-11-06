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
function getChallengeStorageKey(key, email) {

    let userId = email;

    if (!userId) {
        let currentUser = null;

        try {
            currentUser = JSON.parse(
                localStorage.getItem("currentUser") || "null"
            );
        } catch (error) {
            currentUser = null;
        }

        userId = currentUser && currentUser.email
            ? currentUser.email
            : "guest";
    }

    return userId.toLowerCase() + "_" + key;
}


// Load the current user's challenge progress
let activeUserEmail = "";

function loadChallengeProgress() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    activeUserEmail = currentUser && currentUser.email
        ? currentUser.email.toLowerCase()
        : "guest";

    const savedProgress = localStorage.getItem(
        getChallengeStorageKey("floodCompletedChallenges")
    );

    try {
        const parsedProgress = JSON.parse(savedProgress || "[]");

        completedTasks = Array.isArray(parsedProgress)
            ? parsedProgress
            : [];

    } catch (error) {
        completedTasks = [];
    }

}


// Load progress when the page opens
let completedTasks = [];
function getQuizPoints() {
    return Number(localStorage.getItem(getChallengeStorageKey("floodQuizPoints"))) || 0;
}

function getChallengePoints() {
    return completedTasks.length * 50;
}

loadChallengeProgress();

// calculate total points
function getTotalPoints() {
    return getQuizPoints() + getChallengePoints();
}


// save completed challenges
function saveChallenges() {

    localStorage.setItem(
        getChallengeStorageKey("floodCompletedChallenges"),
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
// leaderboard
function updateLeaderboard() {

    const leaderboard = document.getElementById("leaderboard-list");

    const participants = [...pointParticipants];

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    // Get all registered accounts
    let accounts = [];

    try {
        accounts = JSON.parse(
            localStorage.getItem("accounts") || "[]"
        );
    } catch (error) {
        accounts = [];
    }


    // Calculate points for each account
    accounts.forEach(function(account) {

        const email = account.email.toLowerCase();

        // Get quiz points
        const quizPoints = Number(
            localStorage.getItem(
                getChallengeStorageKey("floodQuizPoints", email)
            )
        ) || 0;


        // Get completed challenges
        let completed = [];

        try {
            completed = JSON.parse(
                localStorage.getItem(
                    getChallengeStorageKey("floodCompletedChallenges", email)
                ) || "[]"
            );

        } catch (error) {
            completed = [];
        }


        // Calculate total points
        const totalPoints = quizPoints + completed.length * 50;

        participants.push({
            name: account.name,
            email: email,
            points: totalPoints,
            isUser: currentUser &&
                currentUser.email.toLowerCase() === email
        });

    });


    // Add current user if they are not in the accounts list
    if (
        currentUser &&
        !accounts.some(function(account) {
            return account.email.toLowerCase() ===
                currentUser.email.toLowerCase();
        })
    ) {

        participants.push({
            name: currentUser.name,
            email: currentUser.email.toLowerCase(),
            points: getTotalPoints(),
            isUser: true
        });

    }


    // Sort participants from highest to lowest points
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
// update the entire page
function updatePage() {

    const currentUser = JSON.parse(
        localStorage.getItem("currentUser") || "null"
    );

    const currentEmail = currentUser && currentUser.email
        ? currentUser.email.toLowerCase()
        : "guest";

    // Reload progress if the account changes
    if (currentEmail !== activeUserEmail) {
        loadChallengeProgress();
    }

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

    localStorage.removeItem(getChallengeStorageKey("floodCompletedChallenges"));
    // Remove the legacy key too so older saved progress does not reappear.
    localStorage.removeItem("floodCompletedChallenges");

    // reset the saved challenge list

    const completedChallenges = [];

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
