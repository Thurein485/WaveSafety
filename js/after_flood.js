// aos animation 
AOS.init({
    duration: 750,
    once: true,
    offset: 70
});


// recovery checklist 
const recoveryChecks = document.querySelectorAll(".recovery-check");
const progressFill = document.getElementById("progress-fill");
const progressCount = document.getElementById("progress-count");
const progressPercent = document.getElementById("progress-percent");
const checklistMessage = document.getElementById("checklist-message");
const resetChecklist = document.getElementById("reset-checklist");

const totalTasks = recoveryChecks.length;


// update checklist progress 
function updateChecklist() {

    let completed = 0;

    recoveryChecks.forEach(function (checkbox) {
        if (checkbox.checked) {
            completed++;
        }
    });

    const percentage = Math.round((completed / totalTasks) * 100);

    progressFill.style.width = percentage + "%";
    progressCount.textContent = completed + "/" + totalTasks;
    progressPercent.textContent = percentage + "%";

    if (completed === 0) {

        checklistMessage.innerHTML =
            '<i class="fa-solid fa-leaf"></i> Every safe step brings you closer to recovery.';

    } else if (completed < 4) {

        checklistMessage.innerHTML =
            '<i class="fa-solid fa-seedling"></i> Good start! Keep taking recovery one step at a time.';

    } else if (completed < totalTasks) {

        checklistMessage.innerHTML =
            '<i class="fa-solid fa-circle-check"></i> Great progress! You are completing important safety tasks.';

    } else {

        checklistMessage.innerHTML =
            '<i class="fa-solid fa-trophy"></i> All tasks completed! Great job prioritizing safety.';
    }

    localStorage.setItem(
        "waveSafetyRecoveryChecklist",
        JSON.stringify(
            Array.from(recoveryChecks).map(function (checkbox) {
                return checkbox.checked;
            })
        )
    );
}


// load saved checklist 
function loadChecklist() {

    const savedChecks = localStorage.getItem("waveSafetyRecoveryChecklist");

    if (savedChecks) {

        try {
            const savedValues = JSON.parse(savedChecks);

            recoveryChecks.forEach(function (checkbox, index) {
                checkbox.checked = savedValues[index] === true;
            });

        } catch (error) {
            localStorage.removeItem("waveSafetyRecoveryChecklist");
        }
    }

    updateChecklist();
}


// listen for checklist changes 
recoveryChecks.forEach(function (checkbox) {
    checkbox.addEventListener("change", updateChecklist);
});


// reset checklist
resetChecklist.addEventListener("click", function () {

    recoveryChecks.forEach(function (checkbox) {
        checkbox.checked = false;
    });

    localStorage.removeItem("waveSafetyRecoveryChecklist");

    updateChecklist();
});


// start checklist 
loadChecklist();
