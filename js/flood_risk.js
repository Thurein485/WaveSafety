const medkitContainer = document.querySelector(".medkit_container");

const upperScroll = document.getElementById("upper_scroll");
const lowerScroll = document.getElementById("lower_scroll");

let currentStage = "closed";
let previousLowerScroll = 0;


// Check whether user reaches the bottom
function reachedBottom(container) {

    return container.scrollTop + container.clientHeight >= container.scrollHeight - 5;

}


// Check whether user reaches the top
function reachedTop(container) {

    return container.scrollTop <= 5;

}


// Open upper compartment
function openUpper() {
    currentStage = "upper";

    // Reset lower scroll position
    lowerScroll.scrollTop = 0;

    medkitContainer.classList.remove("lower_open");
    medkitContainer.classList.add("upper_open");
}

// Open lower compartment
function openLower() {
    currentStage = "lower";

    // Reset upper scroll position
    upperScroll.scrollTop = 0;

    medkitContainer.classList.remove("upper_open");
    medkitContainer.classList.add("lower_open");
}


// Upper compartment scrolling
upperScroll.addEventListener("scroll", function () {

    if (currentStage === "upper" && reachedBottom(upperScroll)) {

        // Reset upper scroll position
        upperScroll.scrollTop = 0;

        // Open lower compartment
        openLower();

        // Reset previous lower position
        previousLowerScroll = 0;
    }

});


// Lower compartment scrolling
lowerScroll.addEventListener("scroll", function () {

    const currentLowerScroll = lowerScroll.scrollTop;

    // Check whether the user is scrolling upwards
    const scrollingUp = currentLowerScroll < previousLowerScroll;

    if (currentStage === "lower" && scrollingUp && reachedTop(lowerScroll)) {

        // Reset lower scroll position
        lowerScroll.scrollTop = 0;

        // Open upper compartment
        openUpper();

        previousLowerScroll = 0;
    }

    // Save the current scroll position
    previousLowerScroll = currentLowerScroll;

});

// Detect webpage scrolling
window.addEventListener("scroll", function () {

    const position = medkitContainer.getBoundingClientRect();

    if (position.top < window.innerHeight * 0.7 &&
        position.bottom > 100 &&
        currentStage === "closed") {

        openUpper();

    }

});

const middleCross = document.getElementById("middle_cross");

middleCross.addEventListener("click", function () {

    // Close both compartments
    medkitContainer.classList.remove("upper_open");
    medkitContainer.classList.remove("lower_open");

    // Reset scroll positions
    upperScroll.scrollTop = 0;
    lowerScroll.scrollTop = 0;

    // Update current stage
    currentStage = "closed";

});

const browserSearch = document.getElementById("browser_search");
const searchInput = document.getElementById("search_input");

const notFound = document.getElementById("not_found");
const backHome = document.getElementById("back_home");

const peopleTab = document.getElementById("people_tab");
const communityTab = document.getElementById("community_tab");


// Tab names
const peopleName = "People MOST at risk during FLOOD";
const communityName = "Flood Risks in Local Community";

const peopleKeywords = [
    peopleName.toLowerCase(),
    "people at risk",
    "vulnerable people",
    "children",
    "older adults",
    "elderly",
    "people with disabilities",
    "health needs",
    "evacuation help"
];

const communityKeywords = [
    communityName.toLowerCase(),
    "community risks",
    "local community",
    "flood impacts",
    "flood consequences",
    "flood effects",
    "homes roads and services",
    "water and sanitation",
    "agriculture and livelihoods",
    "environment",
    "infrastructure"
];


// Update search bar
function updateSearchBar(tabName) {

    searchInput.value = tabName;

}


// Clear search bar when clicked
searchInput.addEventListener("focus", function () {

    searchInput.value = "";

});


// Search
browserSearch.addEventListener("submit", function (event) {

    event.preventDefault();

    const searchValue = searchInput.value.trim().toLowerCase();

    if (peopleKeywords.some(function (keyword) { return searchValue.includes(keyword); })) {

        notFound.style.display = "none";

        bootstrap.Tab.getOrCreateInstance(peopleTab).show();

        updateSearchBar(peopleName);

    } else if (communityKeywords.some(function (keyword) { return searchValue.includes(keyword); })) {

        notFound.style.display = "none";

        bootstrap.Tab.getOrCreateInstance(communityTab).show();

        updateSearchBar(communityName);

    } else {

        // Hide tab contents
        document.querySelectorAll(".browser_content .tab-pane").forEach(function (page) {

            page.classList.remove("show", "active");

        });

        // Remove active tab styling
        peopleTab.classList.remove("active");
        communityTab.classList.remove("active");

        // Show 404
        notFound.style.display = "block";

    }

});


// When clicking tabs manually
peopleTab.addEventListener("shown.bs.tab", function () {

    notFound.style.display = "none";

    updateSearchBar(peopleName);

});


communityTab.addEventListener("shown.bs.tab", function () {

    notFound.style.display = "none";

    updateSearchBar(communityName);

});


// Back Home
backHome.addEventListener("click", function () {

    notFound.style.display = "none";

    bootstrap.Tab.getOrCreateInstance(peopleTab).show();

    updateSearchBar(peopleName);

});


// Initial search bar value
updateSearchBar(peopleName);
