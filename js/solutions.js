// Solution Filtering

const filterButtons = document.querySelectorAll(".filter-btn");
const solutionCards = document.querySelectorAll(".solution-card");

filterButtons.forEach(button => {
    button.addEventListener("click", () => {

        const filter = button.dataset.filter;

        filterButtons.forEach(btn => btn.classList.remove("active"));
        button.classList.add("active");

        solutionCards.forEach(card => {

            if (filter === "all" || card.dataset.category === filter) {
                card.classList.remove("hide");
            } else {
                card.classList.add("hide");
            }

        });

    });
});


// Flood Solution Finder

const floodProblem = document.getElementById("floodProblem");
const findSolutionBtn = document.getElementById("findSolutionBtn");
const finderResults = document.getElementById("finderResults");

const solutionSuggestions = {

    drainage: [
        {
            title: "Drainage & Infrastructure",
            description: "Improve drainage systems, clear blocked drains and maintain canals."
        },
        {
            title: "Early Warning & Preparedness",
            description: "Prepare emergency plans and monitor local flood warnings."
        }
    ],

    coastal: [
        {
            title: "Nature-Based Solutions",
            description: "Protect mangroves, wetlands and natural coastal barriers."
        },
        {
            title: "Dam Safety & Flood Control",
            description: "Use suitable flood-control planning and water-management systems."
        }
    ],

    homes: [
        {
            title: "Flood-Resilient Homes",
            description: "Consider elevated floors, suitable materials and safer electrical systems."
        },
        {
            title: "Early Warning & Preparedness",
            description: "Prepare evacuation routes and emergency supplies before flooding occurs."
        }
    ],

    erosion: [
        {
            title: "Nature-Based Solutions",
            description: "Restore vegetation and protect riverbanks to help reduce erosion."
        },
        {
            title: "Drainage & Infrastructure",
            description: "Improve water management and maintain suitable drainage systems."
        }
    ],

    warning: [
        {
            title: "Early Warning & Preparedness",
            description: "Improve access to alerts, evacuation plans and emergency supplies."
        },
        {
            title: "Community Preparedness",
            description: "Organise community awareness activities and emergency planning."
        }
    ],

    dam: [
        {
            title: "Dam Safety & Flood Control",
            description: "Support regular inspections, water-level monitoring and emergency planning."
        },
        {
            title: "Early Warning & Preparedness",
            description: "Ensure communities understand official warnings and evacuation procedures."
        }
    ]

};

findSolutionBtn.addEventListener("click", () => {

    const selectedProblem = floodProblem.value;

    finderResults.innerHTML = "";

    if (selectedProblem === "") {
        finderResults.textContent = "Please select a flood-related problem first.";
        return;
    }

    const suggestions = solutionSuggestions[selectedProblem];

    const heading = document.createElement("h3");
    heading.className = "mt-3";
    heading.textContent = "Recommended Solutions";

    finderResults.appendChild(heading);

    suggestions.forEach(solution => {

        const card = document.createElement("div");
        card.className = "result-card";

        const title = document.createElement("h4");
        title.textContent = solution.title;

        const description = document.createElement("p");
        description.textContent = solution.description;

        card.appendChild(title);
        card.appendChild(description);

        finderResults.appendChild(card);

    });

});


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


// Scroll Progress

const scrollProgress = document.getElementById("scrollProgress");
const backToTop = document.getElementById("backToTop");

window.addEventListener("scroll", () => {

    const scrollableHeight =
        document.documentElement.scrollHeight - window.innerHeight;

    const scrollPercentage =
        scrollableHeight > 0
            ? (window.scrollY / scrollableHeight) * 100
            : 0;

    scrollProgress.style.width = scrollPercentage + "%";

    if (window.scrollY > 400) {
        backToTop.classList.add("show");
    } else {
        backToTop.classList.remove("show");
    }

});


// Back to Top

backToTop.addEventListener("click", () => {

    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });

});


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
