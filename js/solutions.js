// Region-based solution finder
const floodRegion = document.getElementById("floodRegion");
const findSolutionBtn = document.getElementById("findSolutionBtn");
const finderResults = document.getElementById("finderResults");
const comparisonRegionContext = document.getElementById("comparisonRegionContext");

if (floodRegion && findSolutionBtn && finderResults) {
    findSolutionBtn.addEventListener("click", () => {
        finderResults.replaceChildren();

        if (!floodRegion.value) {
            finderResults.textContent = "Choose a region to see its recommended strategies.";
            return;
        }

        const region = document.querySelector(`.regional-entry[data-region="${floodRegion.value}"]`);
        if (!region) {
            finderResults.textContent = "Regional strategies are not available for this selection yet.";
            return;
        }

        const regionName = region.querySelector(".regional-side h3").innerText.replace(/\s+/g, " ").trim();
        const priority = region.querySelector(".regional-priority").innerText.trim();
        const strategies = Array.from(region.querySelectorAll(".regional-action strong"))
            .map(item => item.innerText.trim());
        const recommendations = (region.dataset.recommendations || "").split(",").filter(Boolean);

        const heading = document.createElement("h3");
        heading.textContent = `Recommended approach for ${regionName}`;
        finderResults.appendChild(heading);

        const priorityCard = document.createElement("div");
        priorityCard.className = "regional-priority-result";
        const priorityLabel = document.createElement("span");
        priorityLabel.textContent = "REGIONAL PRIORITY";
        const priorityText = document.createElement("p");
        priorityText.textContent = priority;
        priorityCard.append(priorityLabel, priorityText);
        finderResults.appendChild(priorityCard);

        const strategyHeading = document.createElement("h4");
        strategyHeading.className = "finder-subheading";
        strategyHeading.textContent = "Strategies in this regional plan";
        finderResults.appendChild(strategyHeading);

        const strategyList = document.createElement("ul");
        strategyList.className = "finder-strategy-list";
        strategies.forEach(strategy => {
            const item = document.createElement("li");
            item.textContent = strategy;
            strategyList.appendChild(item);
        });
        finderResults.appendChild(strategyList);

        const approachHeading = document.createElement("h4");
        approachHeading.className = "finder-subheading";
        approachHeading.textContent = "Approaches available to compare";
        finderResults.appendChild(approachHeading);

        recommendations.forEach(id => {
            const info = comparisonData[id];
            if (!info) return;
            const card = document.createElement("div");
            card.className = "result-card";
            const name = document.createElement("h4");
            name.textContent = info.name;
            const detail = document.createElement("p");
            detail.textContent = info.benefit;
            card.append(name, detail);
            finderResults.appendChild(card);
        });

        const compareButton = document.createElement("button");
        compareButton.type = "button";
        compareButton.className = "btn primary-btn mt-3";
        compareButton.innerHTML = 'Compare recommended approaches <i class="bi bi-arrow-right"></i>';
        compareButton.addEventListener("click", () => {
            const preferred = recommendations.slice(0, 2);
            document.querySelectorAll(".compare-check").forEach(checkbox => {
                checkbox.checked = preferred.includes(checkbox.value);
            });
            if (comparisonRegionContext) {
                comparisonRegionContext.textContent = `Approaches recommended for ${regionName}`;
            }
            updateComparison();
            document.getElementById("compare").scrollIntoView({ behavior: "smooth", block: "start" });
        });
        finderResults.appendChild(compareButton);

        const regionLink = document.createElement("a");
        regionLink.className = "finder-region-link";
        regionLink.href = `#${region.id}`;
        regionLink.textContent = `Review the full ${regionName} strategy`;
        finderResults.appendChild(regionLink);
    });
}


// Compare Solutions

const compareCheckboxes = document.querySelectorAll(".compare-check");
const compareStatus = document.getElementById("compareStatus");
const comparisonBody = document.getElementById("comparisonBody");

const compareHeading1 = document.getElementById("compareHeading1");
const compareHeading2 = document.getElementById("compareHeading2");

const comparisonData = {

    nature: {
        name: "Nature-Based Solutions",
        benefit: "Reduces erosion and supports natural ecosystems",
        examples: "Mangrove restoration and wetland protection",
        consideration: "Needs land, time and care"
    },

    drainage: {
        name: "Drainage & Infrastructure",
        benefit: "Reduces waterlogging and improves water flow",
        examples: "Drainage systems and canal maintenance",
        consideration: "Requires regular maintenance"
    },

    homes: {
        name: "Flood-Resilient Homes",
        benefit: "Protects homes and reduces property damage",
        examples: "Elevated floors and flood-resistant materials",
        consideration: "Costs and site conditions vary"
    },

    warning: {
        name: "Early Warning & Preparedness",
        benefit: "Provides time to prepare and respond",
        examples: "Warning systems and evacuation plans",
        consideration: "Needs communication and community participation"
    },

    dam: {
        name: "Dam Safety & Flood Control",
        benefit: "Helps manage water levels and flood releases",
        examples: "Dam inspections and water-level monitoring",
        consideration: "Requires expert monitoring and maintenance"
    }

};

compareCheckboxes.forEach(checkbox => {

    checkbox.addEventListener("change", () => {

        const selected = document.querySelectorAll(".compare-check:checked");

        if (selected.length > 2) {
            checkbox.checked = false;
            compareStatus.textContent = "You can compare a maximum of two solutions.";
        }

        updateComparison();

    });

});


function updateComparison() {

    const selected = Array.from(
        document.querySelectorAll(".compare-check:checked")
    );

    if (selected.length === 0) {
        compareHeading1.textContent = "Solution 1";
        compareHeading2.textContent = "Solution 2";

        comparisonBody.innerHTML = `
            <tr>
                <td>Key benefit</td>
                <td colspan="2">Select two solutions above.</td>
            </tr>
        `;

        compareStatus.textContent = "Select two solutions to compare.";
        return;
    }

    if (selected.length === 1) {
        compareHeading1.textContent = comparisonData[selected[0].value].name;
        compareHeading2.textContent = "Solution 2";

        comparisonBody.innerHTML = `
            <tr>
                <td>Key benefit</td>
                <td>${comparisonData[selected[0].value].benefit}</td>
                <td>Select one more solution.</td>
            </tr>
        `;

        compareStatus.textContent = "Select one more solution to complete the comparison.";
        return;
    }

    const first = comparisonData[selected[0].value];
    const second = comparisonData[selected[1].value];

    compareHeading1.textContent = first.name;
    compareHeading2.textContent = second.name;

    const rows = [
        ["Key Benefit", first.benefit, second.benefit],
        ["Examples", first.examples, second.examples],
        ["Considerations", first.consideration, second.consideration]
    ];

    comparisonBody.innerHTML = "";

    rows.forEach(row => {

        const tr = document.createElement("tr");

        row.forEach((value, index) => {

            const td = document.createElement("td");
            td.textContent = value;

            if (index === 0) {
                td.classList.add("fw-bold");
            }

            tr.appendChild(td);

        });

        comparisonBody.appendChild(tr);

    });

    compareStatus.textContent = "Here is your solution comparison.";

}


// Animate the sourced flood exposure statistics when they enter the viewport.
const floodStatCounters = document.querySelectorAll("[data-count-to]");
const floodStatNumberFormat = new Intl.NumberFormat("en-US", {
    maximumFractionDigits: 0
});

function formatFloodStat(value, element) {
    const suffix = element.dataset.countSuffix || "";

    if (element.dataset.countFormat === "millions") {
        return `${(value / 1000000).toFixed(1)}M`;
    }

    return `${floodStatNumberFormat.format(Math.round(value))}${suffix}`;
}

function animateFloodStat(element) {
    const target = Number(element.dataset.countTo);

    if (!Number.isFinite(target) || target < 0) return;

    const duration = 1300;
    const startTime = performance.now();

    function updateCounter(currentTime) {
        const progress = Math.min((currentTime - startTime) / duration, 1);
        const easedProgress = 1 - Math.pow(1 - progress, 3);

        element.textContent = formatFloodStat(target * easedProgress, element);

        if (progress < 1) {
            requestAnimationFrame(updateCounter);
        }
    }

    requestAnimationFrame(updateCounter);
}

if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
    if ("IntersectionObserver" in window) {
        const floodStatObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    animateFloodStat(entry.target);
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.35 });

        floodStatCounters.forEach(counter => floodStatObserver.observe(counter));
    } else {
        floodStatCounters.forEach(animateFloodStat);
    }
}
