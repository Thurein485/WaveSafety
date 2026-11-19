​
// ==============================
// flood risk calendar
// ==============================

const container = document.querySelector(".calendar-days");
const prevBtn = document.querySelector("#prevBtn");
const nextBtn = document.querySelector("#nextBtn");
const todayBtn = document.querySelector("#todayBtn");

const selectedDate = document.querySelector("#selectedDate");
const riskBadge = document.querySelector("#riskBadge");
const riskDescription = document.querySelector("#riskDescription");

const eventTitle = document.querySelector("#eventTitle");
const addEvent = document.querySelector("#addEvent");
const eventList = document.querySelector("#eventList");
const regionSelect = document.getElementById("region");

let date = new Date();
let month = date.getMonth();
let year = date.getFullYear();

let selectedDay = date.getDate();



const floodRisks = {};


// flood risk descriptions

const riskInformation = {
    low: {
        title: "Low",
        badge: "low-badge",
        description: "Flooding is currently unlikely based on the available rainfall forecast. Continue to monitor weather updates and stay informed."
    },

    moderate: {
        title: "Moderate",
        badge: "moderate-badge",
        description: "Flooding is possible under current conditions. Stay alert and prepare for potential flooding."
    },

    high: {
        title: "High",
        badge: "high-badge",
        description: "There is an increased possibility of flooding under current conditions. Stay alert, follow local warnings, and be prepared to move to a safer area if advised."
    },

    none: {
        title: "No Forecast Data",
        badge: "no-data-badge",
        description: "No weather forecast is available for this date."
    }
};


// save and load events

let events = JSON.parse(localStorage.getItem("events")) || {};


// format date

function formatDate(y, m, d) {
    return y + "-" +
        String(m + 1).padStart(2, "0") + "-" +
        String(d).padStart(2, "0");
}


// get selected date

function getSelectedDateKey() {
    return formatDate(year, month, selectedDay);
}


// go to previous month

prevBtn.addEventListener("click", function () {

    month--;

    if (month < 0) {
        month = 11;
        year--;
    }

    selectedDay = 1;

    updateCalendar();
});


// go to next month

nextBtn.addEventListener("click", function () {

    month++;

    if (month > 11) {
        month = 0;
        year++;
    }

    selectedDay = 1;

    updateCalendar();
});


// go back to current month

todayBtn.addEventListener("click", function () {

    date = new Date();

    month = date.getMonth();
    year = date.getFullYear();
    selectedDay = date.getDate();

    updateCalendar();
});


// update calendar

function updateCalendar() {

    const longMonth = new Date(year, month).toLocaleString("default", {month: "long"});

    document.getElementById("monthYear").textContent = longMonth + " " + year;

    showCalendar();
    renderSelectedDate();
    renderEvents();
    updateNoteDate();
    renderUpcomingAlerts();
    updateStatistics();

}


// generate calendar days

function showCalendar() {

    container.innerHTML = "";

    const firstDay = new Date(year, month, 1).getDay();

    const daysInMonth = new Date(year, month + 1, 0).getDate();

    const today = new Date();

    const todayKey = formatDate(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const selectedKey = getSelectedDateKey();

    for (let i = 0; i < 42; i++) {

        const dayNumber = i - firstDay + 1;

        const day = document.createElement("button");

        day.classList.add("day");
        day.type = "button";


        // create empty calendar spaces

        if (dayNumber < 1 || dayNumber > daysInMonth) {

            day.classList.add("empty-day");
            day.disabled = true;

        } else {

            const dateKey = formatDate(year, month, dayNumber);

            const risk = floodRisks[dateKey] || "none";


            // display day number

            const number = document.createElement("span");

            number.classList.add("day-number");
            number.textContent = dayNumber;

            day.appendChild(number);
            displayWeatherIcon(day, dateKey);

            // display flood risk label

            const riskLabel = document.createElement("span");

            riskLabel.classList.add("day-risk");

            if (risk === "low") {

                riskLabel.classList.add("risk-low");
                riskLabel.textContent = "LOW";

            } else if (risk === "moderate") {

                riskLabel.classList.add("risk-moderate");
                riskLabel.textContent = "MED";

            } else if (risk === "high") {

                riskLabel.classList.add("risk-high");
                riskLabel.textContent = "HIGH";

            } else {

                riskLabel.classList.add("risk-no-data");
                riskLabel.textContent = "N/A";

            }

            day.appendChild(riskLabel);


            // highlight today's date

            if (dateKey === todayKey) {
                day.classList.add("today");
            }


            // highlight selected date

            if (dateKey === selectedKey) {
                day.classList.add("active");
            }


            // show activity marker

            if (events[dateKey] && events[dateKey].length > 0) {

                const marker = document.createElement("span");

                marker.classList.add("event-marker");

                day.appendChild(marker);

            }


            // select a date

            day.addEventListener("click", function () {

                selectedDay = dayNumber;

                showCalendar();
                renderSelectedDate();
                renderEvents();
                updateNoteDate();

            });

        }

        container.appendChild(day);

    }

    updateSelectedRisk();

}

function displayWeatherIcon(day, dateKey) {

    const selectedRegion = regionSelect.value.toLowerCase();

    // Get forecast data from your JavaScript object
    const daily = savedCalendarData[selectedRegion];

    if (!daily || !daily.weather_code) {
        return;
    }

    // Find the weather code for this date
    const index = daily.time.indexOf(dateKey);

    if (index === -1) {
        return;
    }

    const weatherCode = daily.weather_code[index];

    let iconClass = "bi-cloud";

    if (weatherCode === 0) {
        iconClass = "bi-sun";
    } else if (weatherCode === 1) {
        iconClass = "bi-cloud-sun";
    } else if (weatherCode === 2 || weatherCode === 3) {
        iconClass = "bi-cloud";
    } else if (weatherCode === 45 || weatherCode === 48) {
        iconClass = "bi-cloud-fog";
    } else if (weatherCode >= 51 && weatherCode <= 57) {
        iconClass = "bi-cloud-drizzle";
    } else if (weatherCode >= 61 && weatherCode <= 67) {
        iconClass = "bi-cloud-rain";
    } else if (weatherCode >= 71 && weatherCode <= 77) {
        iconClass = "bi-cloud-snow";
    } else if (weatherCode >= 80 && weatherCode <= 82) {
        iconClass = "bi-cloud-rain";
    } else if (weatherCode >= 85 && weatherCode <= 86) {
        iconClass = "bi-cloud-snow";
    } else if (weatherCode >= 95 && weatherCode <= 99) {
        iconClass = "bi-cloud-lightning";
    }

    const icon = document.createElement("i");

    icon.className = `bi ${iconClass} weather-icon`;

    day.appendChild(icon);
}

// display selected date

function renderSelectedDate() {

    const dateText = new Date(year, month, selectedDay);

    selectedDate.textContent = dateText.toLocaleDateString("en-US", {
        weekday: "long",
        month: "long",
        day: "numeric",
        year: "numeric"
    });

    updateSelectedRisk();

}


// display flood risk information

function updateSelectedRisk() {

    const dateKey = getSelectedDateKey();

    const risk = floodRisks[dateKey] || "none";

    const information = riskInformation[risk];

    riskBadge.textContent = information.title;

    riskBadge.className = "risk-badge " + information.badge;

    riskDescription.textContent = information.description;

}


// display activities for selected date

function renderEvents() {

    eventList.innerHTML = "";

    const dateKey = getSelectedDateKey();

    const selectedEvents = events[dateKey] || [];

    document.getElementById("eventCount").textContent =
        selectedEvents.length;


    if (selectedEvents.length === 0) {

        const empty = document.createElement("li");

        empty.classList.add("empty-event");

        empty.textContent = "No activities planned for this date.";

        eventList.appendChild(empty);

        return;
    }


    selectedEvents.forEach(function (eventText, index) {

        const li = document.createElement("li");

        const text = document.createElement("span");

        text.textContent = eventText;

        li.appendChild(text);


        // delete activity button

        const deleteBtn = document.createElement("button");

        deleteBtn.classList.add("event-delete");

        deleteBtn.innerHTML = '<i class="bi bi-trash"></i>';

        deleteBtn.addEventListener("click", function () {

            events[dateKey].splice(index, 1);

            if (events[dateKey].length === 0) {
                delete events[dateKey];
            }

            saveEvents();

            renderEvents();

            showCalendar();

            updateStatistics();

        });

        li.appendChild(deleteBtn);

        eventList.appendChild(li);

    });

}


// create a new activity

function createEvent() {

    const title = eventTitle.value.trim();

    if (!title) {

        alert("Please enter an activity name!");

        return;
    }

    const dateKey = getSelectedDateKey();

    if (!events[dateKey]) {
        events[dateKey] = [];
    }

    events[dateKey].push(title);

    saveEvents();

    eventTitle.value = "";

    renderEvents();

    showCalendar();

    updateStatistics();

}


// save activities to localstorage

function saveEvents() {

    localStorage.setItem("events", JSON.stringify(events));

}


// add activity button

addEvent.addEventListener("click", createEvent);


// press enter to add activity

eventTitle.addEventListener("keydown", function (event) {

    if (event.key === "Enter") {
        createEvent();
    }

});
// Get the heavy rainfall threshold for each region
function getHeavyRainThreshold(region) {

    if (region === "magway" || region === "lower sagaing") {
        return 38.1;
        
    }
    else {
        return 76.2;
    }
    
}

// Calculate weekly rainfall risk
function calculateFloodRisk(rainfallData, region) {

    let heavyRainDays = 0;
    const heavyRainThreshold = getHeavyRainThreshold(region);

    rainfallData.forEach(function(rainfall) {

        if (rainfall !== null && rainfall >= heavyRainThreshold) {
            heavyRainDays++;
        }

    });

    if (heavyRainDays >= 3) {
        return "high";
    } else if (heavyRainDays >= 1) {
        return "moderate";
    } else {
        return "low";
    }
}

const savedCalendarData = {
    "yangon":{
        "time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],
        "precipitation_sum":[0.3,0.1,0.4,0.3,0.9,11.5,2.2,0.7,0.6,0,0,0,0,0,0,0],"precipitation_probability_max":[81,6,24,27,44,65,61,43,29,31,25,12,6,16,12,19],"rain_sum":[0.3,0.1,0.4,0.3,0.3,3.1,0.8,0.6,0.6,0,0,0,0,0,0,0],
        "showers_sum":[0,0,0,0,0.6,8.4,1.4,0.1,0,0,0,0,0,0,0,0],"weather_code":[51,51,51,51,51,95,51,51,51,0,3,3,3,3,3,3],"temperature_2m_max":[30.3,30.8,31.4,31.4,31,30.9,31.1,31.9,32.2,32.4,32.3,33.2,32.7,33,32.9,27.9],
        "saved_at":"2026-11-12T13:20:50.691Z"
    },
    "ayeyarwady":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[0.2,0,0,0,4.2,15.6,4.2,2.4,0.6,0,0,0,0,0,0,0],"precipitation_probability_max":[61,8,0,10,49,73,63,57,51,27,16,20,14,10,8,19],"rain_sum":[0.2,0,0,0,4.2,1.5,4.2,0.6,0.6,0,0,0,0,0,0,0],"showers_sum":[0,0,0,0,0,14.1,0,1.8,0,0,0,0,0,0,0,0],"weather_code":[51,3,3,3,55,96,53,51,51,1,3,2,3,3,3,3],"temperature_2m_max":[29.6,30.4,30.6,31.2,30.7,30.6,29.9,31.3,31.5,31.5,31.4,31.6,31.6,31.1,30.7,25.9],"saved_at":"2026-11-12T13:20:50.432Z"},
    "rakhine":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[2.7,0,0,0,0,0.3,0.9,0,0,0,0,0,0,0,0,0.6],"precipitation_probability_max":[80,0,0,0,6,29,35,22,47,27,11,8,0,0,0,9],"rain_sum":[2.1,0,0,0,0,0,0.9,0,0,0,0,0,0,0,0,0],"showers_sum":[0.6,0,0,0,0,0.3,0,0,0,0,0,0,0,0,0,0.6],"weather_code":[53,0,0,3,3,51,51,3,3,3,0,0,3,3,3,51],"temperature_2m_max":[26.8,29.6,29.6,29.9,29,28.3,26.7,29.5,31.1,30.9,30.5,30.5,29.4,29.1,27.5,28.4],"saved_at":"2026-11-12T13:20:50.932Z"},
    "tanintharyi":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[0,0,6.4,10.5,10.3,14.4,4.2,0,0,0,0,3.5,12.1,3.6,2.9,0.1],"precipitation_probability_max":[6,49,96,91,88,92,98,43,25,16,12,33,51,61,63,39],"rain_sum":[0,0,3.9,4.3,2.1,2.4,1.2,0,0,0,0,1.1,3.7,1.8,1.7,0.1],"showers_sum":[0,0,2.5,6.2,8.2,12,3,0,0,0,0,2.4,8.4,1.8,1.2,0],"weather_code":[3,3,80,95,80,96,53,0,0,3,3,53,95,53,51,51],"temperature_2m_max":[31.8,33.1,32.2,30.9,30.9,32.6,32.5,32.2,33.1,33.1,33.2,33.5,30.9,31.4,31.5,29.5],"saved_at":"2026-11-12T13:20:51.170Z"},
    "mandalay":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[3.7,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2],"precipitation_probability_max":[55,0,0,0,2,14,21,19,12,14,8,6,9,8,2,13],"rain_sum":[0.9,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"showers_sum":[2.8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0.2],"weather_code":[80,45,45,2,3,3,3,3,3,3,3,0,0,2,2,51],"temperature_2m_max":[25.4,27.7,27.8,28.1,28.6,25.7,26,27.9,28.5,27.7,30,29.9,30,29.6,29.3,27.8],"saved_at":"2026-11-12T13:20:51.400Z"},
    "bago":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[0.1,0,0,0.3,0.3,6.6,1.2,2.8,0.2,0,0,0,0,0,0,0.15],"precipitation_probability_max":[83,0,2,12,32,53,51,51,24,16,6,10,2,2,10,19],"rain_sum":[0.1,0,0,0.3,0.3,3.3,0.6,1.6,0.2,0,0,0,0,0,0,0.15],"showers_sum":[0,0,0,0,0,3.3,0.6,1.2,0,0,0,0,0,0,0,0],"weather_code":[51,2,3,51,51,95,51,51,51,0,3,3,3,3,3,3],"temperature_2m_max":[30.2,31,31.7,31.8,32.1,32.2,31.9,32.6,32.5,32.7,32.6,33.3,32.7,32.5,32.4,29.6],"saved_at":"2026-11-12T13:20:51.630Z"},
    "sagaing":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[2.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"precipitation_probability_max":[55,0,0,0,2,14,21,19,12,14,8,6,9,8,2,13],"rain_sum":[1.1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"showers_sum":[1,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"weather_code":[53,3,3,45,3,3,3,45,3,3,3,1,0,1,1,45],"temperature_2m_max":[25.7,27.6,27.7,28.3,28.8,26,26.3,28,28.8,27.9,29.9,29.9,29.7,29.6,29.4,27.6],"saved_at":"2026-11-12T13:20:51.861Z"},
    "kachin":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[7.8,0,0,0,0,0,0,0,0,0,0,8.4,0,0.6,2.7,0.3],"precipitation_probability_max":[92,2,0,2,2,4,11,12,24,27,14,25,11,6,4,2],"rain_sum":[1.4,0,0,0,0,0,0,0,0,0,0,2.4,0,0,2.2,0.2],"showers_sum":[6.4,0,0,0,0,0,0,0,0,0,0,6,0,0.6,0.5,0.1],"weather_code":[95,45,0,0,45,3,3,45,45,3,3,55,45,51,51,51],"temperature_2m_max":[23.6,25.1,25.7,25.9,26.1,26.6,27.4,27.1,26.2,27.1,27.4,26.4,26.9,26.5,26.4,28.1],"saved_at":"2026-11-12T13:20:52.098Z"},
    "kayah":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[10.4,1.2,0.7,0,0,0,0,1.2,3.6,0.6,0,0,0,0,0,6.8],"precipitation_probability_max":[100,35,37,6,6,26,35,69,71,35,27,18,12,4,12,40],"rain_sum":[1,1.1,0.6,0,0,0,0,0.6,0.6,0.6,0,0,0,0,0,0],"showers_sum":[9.4,0.1,0.1,0,0,0,0,0.6,3,0,0,0,0,0,0,6.8],"weather_code":[81,53,51,45,45,45,3,51,53,51,45,45,2,1,45,55],"temperature_2m_max":[20.6,23.7,25.5,27.2,26,26.1,25.6,27,26.1,26.1,27.3,27.7,27.6,27.4,27.5,23.5],"saved_at":"2026-11-12T13:20:52.375Z"},
    "kayin":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[1.9,0,0,0.8,2.1,9.9,10.3,3.5,0,0,0,0,0,0,0,0],"precipitation_probability_max":[35,0,6,39,33,38,71,37,14,14,4,4,5,10,14,26],"rain_sum":[1.9,0,0,0.8,1.8,3.9,3.2,0.4,0,0,0,0,0,0,0,0],"showers_sum":[0,0,0,0,0.3,6,7.1,3.1,0,0,0,0,0,0,0,0],"weather_code":[53,3,3,51,53,95,55,55,45,1,3,3,3,3,3,45],"temperature_2m_max":[31.5,31.9,32.8,32.5,32.1,33,32.8,33.1,33,33.1,33.3,33.5,33.4,33,32.8,28.7],"saved_at":"2026-11-12T13:20:52.605Z"},
    "chin":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[3.3,0,0,0,0,0,5.6,3.4,2.1,1.7,2.5,0,0,0,0,0],"precipitation_probability_max":[86,4,0,0,4,31,69,55,68,47,24,10,0,0,0,26],"rain_sum":[1.4,0,0,0,0,0,5.6,3.4,0.9,1.7,1.3,0,0,0,0,0],"showers_sum":[1.9,0,0,0,0,0,0,0,1.2,0,1.2,0,0,0,0,0],"weather_code":[53,45,45,3,3,45,53,51,51,51,51,0,0,45,1,0],"temperature_2m_max":[17.3,19.3,18.7,19.6,20.6,19.9,16,18.3,19.5,19.8,19.5,20.4,19.7,19.9,20.8,19.8],"saved_at":"2026-11-12T13:20:52.833Z"},
    "mon":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[0,0,0.1,2.2,6.9,15.1,6.5,0.6,0,0,0,0,0,1.2,0,1.8],"precipitation_probability_max":[41,0,20,50,59,59,63,39,18,22,18,12,18,12,22,38],"rain_sum":[0,0,0.1,1.8,2.4,4.3,2.7,0.2,0,0,0,0,0,1.2,0,0],"showers_sum":[0,0,0,0.4,4.5,10.8,3.8,0.4,0,0,0,0,0,0,0,1.8],"weather_code":[3,3,51,53,95,95,53,53,0,2,3,2,45,51,0,53],"temperature_2m_max":[31.2,32.3,32.8,31.9,31.1,32.6,33.2,33,33.2,32.8,33.4,33.7,33.2,32.7,33.3,29.3],"saved_at":"2026-11-12T13:20:53.070Z"},
    "shan":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[14.5,0.5,0.1,0,0,0,0,0,3,0.6,0,0,0,0,0,0.9],"precipitation_probability_max":[100,25,24,0,1,19,29,67,73,49,25,16,16,7,16,36],"rain_sum":[6.7,0.1,0.1,0,0,0,0,0,0.6,0.6,0,0,0,0,0,0],"showers_sum":[7.8,0.4,0,0,0,0,0,0,2.4,0,0,0,0,0,0,0.9],"weather_code":[80,51,51,45,45,3,3,3,53,51,45,0,45,45,2,51],"temperature_2m_max":[16.8,21.8,22.8,24.4,24.2,24.1,24.3,24.8,24.5,24.7,25.3,25.8,25.4,25,24.4,19.8],"saved_at":"2026-11-12T13:20:53.313Z"},
    "magway":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[25.8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1.2],"precipitation_probability_max":[100,0,0,2,2,23,24,14,14,6,6,4,4,2,2,10],"rain_sum":[4.8,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0],"showers_sum":[21,0,0,0,0,0,0,0,0,0,0,0,0,0,0,1.2],"weather_code":[82,3,0,45,45,3,3,3,3,3,1,45,45,45,3,51],"temperature_2m_max":[25,28.3,28.2,29.2,29.2,29.4,27.8,29.6,29.4,29.1,30,30.6,29.8,29.5,28.8,26.8],"saved_at":"2026-11-12T13:20:53.551Z"},
    "naypyidaw":{"time":["2026-11-12","2026-11-13","2026-11-14","2026-11-15","2026-11-16","2026-11-17","2026-11-18","2026-11-19","2026-11-20","2026-11-21","2026-11-22","2026-11-23","2026-11-24","2026-11-25","2026-11-26","2026-11-27"],"precipitation_sum":[5.7,0,0,0,0,0,0,0,1.2,0,0,0,0,0,0,7.2],"precipitation_probability_max":[86,14,0,0,8,16,20,20,24,29,14,12,2,0,2,19],"rain_sum":[1.8,0,0,0,0,0,0,0,0.6,0,0,0,0,0,0,0],"showers_sum":[3.9,0,0,0,0,0,0,0,0.6,0,0,0,0,0,0,7.2],"weather_code":[80,2,0,45,45,3,3,3,51,3,0,0,0,1,2,55],"temperature_2m_max":[25.4,28.3,29.1,29.3,30.1,29.7,29.1,30.5,30.7,29.7,30.8,31.2,30.8,30.2,29.8,27.1],"saved_at":"2026-11-12T13:20:53.780Z"}
};


// Organize future weather data
function loadWeatherForecast() {

    const selectedRegion = regionSelect.value.toLowerCase();
    const daily = savedCalendarData[selectedRegion];

    // Clear previous data
    Object.keys(floodRisks).forEach(function(key) {
        delete floodRisks[key];
    });

    if (!daily) {
        console.log("No forecast data available.");
        updateCalendar();
        return;
    }

    const rainfallData = daily.precipitation_sum;

    // Calculate risk separately for each week
    for (let start = 0; start < daily.time.length; start += 7) {

        const end = Math.min(start + 7, daily.time.length);

        const weeklyRainfall = rainfallData.slice(start, end);

        // Calculate this week's rainfall risk
        const weeklyRisk = calculateFloodRisk(weeklyRainfall, selectedRegion);

        // Apply the same risk to every day in this week
        for (let i = start; i < end; i++) {

            const day = daily.time[i];

            floodRisks[day] = weeklyRisk;
        }
    }

    updateCalendar();
}


regionSelect.addEventListener("change", function() {
    loadWeatherForecast();
});
// display upcoming flood alerts

function renderUpcomingAlerts() {

    const upcomingAlerts = document.getElementById("upcomingAlerts");

    upcomingAlerts.innerHTML = "";

    const today = new Date();

    const todayKey = formatDate(
        today.getFullYear(),
        today.getMonth(),
        today.getDate()
    );

    const upcomingDates = Object.keys(floodRisks)
        .filter(function (key) {

            return key >= todayKey && floodRisks[key] !== "low";

        }).sort().slice(0, 4);


    if (upcomingDates.length === 0) {

        const message = document.createElement("p");

        message.classList.add("empty-event");

        message.textContent = "No upcoming sample alerts.";

        upcomingAlerts.appendChild(message);

        return;
    }


    upcomingDates.forEach(function (key) {

        const item = document.createElement("div");

        item.classList.add("upcoming-item");

        const info = document.createElement("div");

        const dateText = document.createElement("strong");

        const displayDate = new Date(key + "T12:00:00");

        dateText.textContent = displayDate.toLocaleDateString("en-US", {month: "short",day: "numeric"});

        const description = document.createElement("small");

        description.textContent = "Sample risk information";

        info.appendChild(dateText);

        info.appendChild(description);


        // display risk level

        const risk = document.createElement("span");

        risk.classList.add("upcoming-risk");

        risk.textContent = floodRisks[key].toUpperCase();

        if (floodRisks[key] === "high") {

            risk.style.color = "#c23d32";

        } else {

            risk.style.color = "#ae6800";

        }

        item.appendChild(info);

        item.appendChild(risk);

        upcomingAlerts.appendChild(item);

    });

}


// preparation notes


const noteTitle = document.querySelector("#noteTitle");
const noteBody = document.querySelector("#noteBody");

const noteCategory = document.querySelector("#noteCategory");

const noteButton = document.querySelector("#createNote");
const clearNote = document.querySelector("#clearNote");

const noteList = document.querySelector("#noteList");

const searchNotes = document.querySelector("#searchNotes");
const filterNotes = document.querySelector("#filterNotes");


// load saved notes

let notes = JSON.parse(localStorage.getItem("note")) || [];

let editingNoteId = null;


// display today's date

function updateNoteDate() {

    const today = new Date();

    document.getElementById("noteDate").textContent =
        today.toLocaleDateString();

    document.getElementById("noteSelectedDate").textContent =
        "For: " + getSelectedDateKey();

}


// create and save a note

function createNote() {

    const title = noteTitle.value.trim();

    const body = noteBody.value.trim();

    const category = noteCategory.value;


    if (title === "" || body === "") {

        alert("Please enter both a title and a note.");

        return;
    }


    // edit an existing note

    if (editingNoteId !== null) {

        const note = notes.find(function (item) {

            return item.id === editingNoteId;

        });

        if (note) {

            note.title = title;

            note.body = body;

            note.category = category;

            note.updated = new Date().toLocaleDateString();

        }

        editingNoteId = null;

        noteButton.innerHTML =
            '<i class="bi bi-plus-lg"></i> Save Note';

    } else {

        // create a new note

        const newNote = {

            id: Date.now(),

            title: title,

            body: body,

            category: category,

            date: new Date().toLocaleDateString(),

            plannedDate: getSelectedDateKey()

        };

        notes.unshift(newNote);

    }


    updateLocalStorage();

    clearNoteForm();

    renderNotes();

    updateStatistics();

}


// clear note form

function clearNoteForm() {

    noteTitle.value = "";

    noteBody.value = "";

    noteCategory.selectedIndex = 0;

    editingNoteId = null;

    noteButton.innerHTML =
        '<i class="bi bi-plus-lg"></i> Save Note';

}


// clear button

clearNote.addEventListener("click", clearNoteForm);


// save note button

noteButton.addEventListener("click", createNote);


// save notes to localstorage

function updateLocalStorage() {

    localStorage.setItem("note", JSON.stringify(notes));

}


// display saved notes

function renderNotes() {

    noteList.innerHTML = "";

    const searchValue = searchNotes.value.toLowerCase();

    const selectedCategory = filterNotes.value;


    // search and filter notes

    const filteredNotes = notes.filter(function (note) {

        const matchesSearch =
            note.title.toLowerCase().includes(searchValue) ||
            note.body.toLowerCase().includes(searchValue);

        const matchesCategory =
            selectedCategory === "All" ||
            note.category === selectedCategory;

        return matchesSearch && matchesCategory;

    });


    // display empty message

    if (filteredNotes.length === 0) {

        const empty = document.createElement("div");

        empty.classList.add("empty-notes");

        const icon = document.createElement("i");

        icon.className = "bi bi-journal-text";

        const heading = document.createElement("h4");

        heading.textContent = notes.length === 0
            ? "No notes yet"
            : "No matching notes";

        const paragraph = document.createElement("p");

        paragraph.textContent = notes.length === 0
            ? "Create your first preparation note to get started."
            : "Try another search or category.";

        empty.appendChild(icon);

        empty.appendChild(heading);

        empty.appendChild(paragraph);

        noteList.appendChild(empty);

    }


    filteredNotes.forEach(function (note) {

        const item = document.createElement("div");

        item.classList.add("note-item");


        // display note category

        const top = document.createElement("div");

        top.classList.add("note-item-top");

        const category = document.createElement("span");

        category.classList.add("note-category");

        category.textContent = note.category;

        top.appendChild(category);


        // display note title

        const title = document.createElement("h4");

        title.textContent = note.title;


        // display note body

        const body = document.createElement("p");

        body.textContent = note.body;


        // create bottom section

        const bottom = document.createElement("div");

        bottom.classList.add("note-item-bottom");

        const noteDate = document.createElement("small");

        noteDate.textContent = "Saved: " + note.date;

        bottom.appendChild(noteDate);


        const actions = document.createElement("div");

        actions.classList.add("note-actions");


        // edit note button

        const editBtn = document.createElement("button");

        editBtn.innerHTML = '<i class="bi bi-pencil-fill"></i>';

        editBtn.title = "Edit note";

        editBtn.addEventListener("click", function () {

            noteTitle.value = note.title;

            noteBody.value = note.body;

            noteCategory.value = note.category;

            editingNoteId = note.id;

            noteButton.innerHTML =
                '<i class="bi bi-check-lg"></i> Update Note';

            document.getElementById("preparation-notes")
                .scrollIntoView({ behavior: "smooth" });

        });


        // delete note button

        const deleteBtn = document.createElement("button");

        deleteBtn.classList.add("delete-note");

        deleteBtn.innerHTML = '<i class="bi bi-trash-fill"></i>';

        deleteBtn.title = "Delete note";

        deleteBtn.addEventListener("click", function () {

            const confirmDelete = confirm(
                "Are you sure you want to delete this note?"
            );

            if (!confirmDelete) {
                return;
            }

            notes = notes.filter(function (item) {

                return item.id !== note.id;

            });

            if (editingNoteId === note.id) {

                clearNoteForm();

            }

            updateLocalStorage();

            renderNotes();

            updateStatistics();

        });


        actions.appendChild(editBtn);

        actions.appendChild(deleteBtn);

        bottom.appendChild(actions);


        item.appendChild(top);

        item.appendChild(title);

        item.appendChild(body);

        item.appendChild(bottom);

        noteList.appendChild(item);

    });


    // update note count

    document.getElementById("notesCount").textContent =
        filteredNotes.length + (filteredNotes.length === 1 ? " Note" : " Notes");

}


// search notes

searchNotes.addEventListener("input", renderNotes);


// filter notes by category

filterNotes.addEventListener("change", renderNotes);



// preparation overview

// update preparation statistics

function updateStatistics() {

    // count scheduled activities

    let eventTotal = 0;

    Object.keys(events).forEach(function (key) {

        eventTotal += events[key].length;

    });

    document.getElementById("totalEvents").textContent = eventTotal;


    // count saved notes

    document.getElementById("totalNotes").textContent = notes.length;


    // count high risk days in selected month

    let highRiskTotal = 0;

    Object.keys(floodRisks).forEach(function (key) {

        const parts = key.split("-");

        const riskYear = Number(parts[0]);

        const riskMonth = Number(parts[1]) - 1;

        if (
            riskYear === year &&
            riskMonth === month &&
            floodRisks[key] === "high"
        ) {

            highRiskTotal++;

        }

    });

    document.getElementById("totalRisk").textContent = highRiskTotal;

}


// initial display


function initializePage() {

    updateCalendar();

    renderSelectedDate();

    renderEvents();

    renderUpcomingAlerts();

    renderNotes();

    updateStatistics();

}

initializePage();
loadWeatherForecast();