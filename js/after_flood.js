// AOS is included on both pages that load this file.
if (window.AOS) {
    window.AOS.init({
        duration: 750,
        once: true,
        offset: 70
    });
}


(function () {
    const recoverySection = document.getElementById("recovery-checklist");

    if (!recoverySection) return;

    const recoveryChecks = recoverySection.querySelectorAll(".recovery-check");
    const progressFill = recoverySection.querySelector("#progress-fill, #after-progress-fill");
    const progressCount = recoverySection.querySelector("#progress-count, #after-progress-count");
    const progressPercent = recoverySection.querySelector("#progress-percent, #after-progress-percent");
    const checklistMessage = recoverySection.querySelector("#checklist-message");
    const resetChecklist = recoverySection.querySelector("#reset-checklist, #reset-after-checklist");
    const storageKey = "waveSafetyRecoveryChecklist";
    const totalTasks = recoveryChecks.length;

    // Leave the page usable if its checklist markup is incomplete.
    if (!totalTasks || !progressFill || !progressCount || !progressPercent || !checklistMessage || !resetChecklist) {
        return;
    }

    function updateChecklist() {
        const completed = Array.from(recoveryChecks).filter(function (checkbox) {
            return checkbox.checked;
        }).length;
        const percentage = Math.round((completed / totalTasks) * 100);

        progressFill.style.width = percentage + "%";
        progressCount.textContent = completed + "/" + totalTasks;
        progressPercent.textContent = percentage + "%";

        if (completed === 0) {
            checklistMessage.innerHTML =
                '<i class="bi bi-leaf-fill"></i> Every safe step brings you closer to recovery.';
        } else if (completed < 4) {
            checklistMessage.innerHTML =
                '<i class="bi bi-flower1"></i> Good start! Keep taking recovery one step at a time.';
        } else if (completed < totalTasks) {
            checklistMessage.innerHTML =
                '<i class="bi bi-check-circle-fill"></i> Great progress! You are completing important safety tasks.';
        } else {
            checklistMessage.innerHTML =
                '<i class="bi bi-trophy-fill"></i> All tasks completed! Great job prioritizing safety.';
        }

        try {
            localStorage.setItem(storageKey, JSON.stringify(Array.from(recoveryChecks).map(function (checkbox) {
                return checkbox.checked;
            })));
        } catch (error) {
            // The checklist still works for this visit if browser storage is unavailable.
        }
    }

    function loadChecklist() {
        try {
            const savedChecks = JSON.parse(localStorage.getItem(storageKey));

            if (Array.isArray(savedChecks)) {
                recoveryChecks.forEach(function (checkbox, index) {
                    checkbox.checked = savedChecks[index] === true;
                });
            }
        } catch (error) {
            // Ignore invalid or unavailable saved data and start unchecked.
        }

        updateChecklist();
    }

    recoveryChecks.forEach(function (checkbox) {
        checkbox.addEventListener("change", updateChecklist);
    });

    resetChecklist.addEventListener("click", function () {
        recoveryChecks.forEach(function (checkbox) {
            checkbox.checked = false;
        });
        updateChecklist();
    });

    loadChecklist();
})();
