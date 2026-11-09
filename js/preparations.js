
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

let date = new Date();
let month = date.getMonth();
let year = date.getFullYear();

let selectedDay = date.getDate();



const floodRisks = {
};
const forecastDetails = {};


// flood risk descriptions

const riskInformation = {
    low: {
        title: "Low Risk",
        badge: "low-badge"
    },

    moderate: {
        title: "Moderate Risk",
        badge: "moderate-badge"
    },

    high: {
        title: "High Risk",
        badge: "high-badge"
    },

    none: {
        title: "No Forecast Data",
        badge: "no-data-badge"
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

    const longMonth = new Date(year, month).toLocaleString("default", {
        month: "long"
    });

    document.getElementById("monthYear").textContent =
        longMonth + " " + year;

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
// Myanmar region coordinates

const regionCoordinates = {

    ayeyarwady: {
        latitude: 16.7792,
        longitude: 94.7321
    },

    yangon: {
        latitude: 16.8661,
        longitude: 96.1951
    },

    rakhine: {
        latitude: 20.1462,
        longitude: 92.8984
    },

    tanintharyi: {
        latitude: 14.0833,
        longitude: 98.2000
    },

    mandalay: {
        latitude: 21.9588,
        longitude: 96.0891
    },

    bago: {
        latitude: 17.3367,
        longitude: 96.4797
    },

    sagaing: {
        latitude: 21.8787,
        longitude: 95.9797
    },

    kachin: {
        latitude: 25.3833,
        longitude: 97.4000
    },

    kayah: {
        latitude: 19.6667,
        longitude: 97.2167
    },

    kayin: {
        latitude: 16.8500,
        longitude: 97.6333
    },

    chin: {
        latitude: 22.0000,
        longitude: 93.5000
    },

    mon: {
        latitude: 16.5000,
        longitude: 97.6167
    },

    shan: {
        latitude: 21.3000,
        longitude: 98.0000
    },

    magway: {
        latitude: 20.1500,
        longitude: 94.9500
    },

    naypyidaw: {
        latitude: 19.7633,
        longitude: 96.0785
    }

};


// region dropdown

const regionSelect = document.querySelector("#region");

// Create API endpoint and fetch weather data
async function getWeatherData() {

    const selectedRegion = regionSelect.value;
    const coordinates = regionCoordinates[selectedRegion];

    // Create the API URL
    const API = `https://api.open-meteo.com/v1/forecast?latitude=${coordinates.latitude}&longitude=${coordinates.longitude}&daily=precipitation_sum%2Cprecipitation_probability_max%2Crain_sum%2Cshowers_sum%2Cweather_code%2Ctemperature_2m_max&forecast_days=16&timezone=Asia%2FYangon`;

    // Fetch weather data
    try {
        const response = await fetch(API);

        if (!response.ok) {
            throw new Error("Failed to fetch weather data.");
        }

        const data = await response.json();

        return data.daily;

    } catch (error) {
        console.log("Weather API error:", error);
        return null;
    }
}
// Calculate rainfall risk
function calculateFloodRisk(rainfall, probability) {

    if (rainfall >= 76.2) {
        return "high";
    } else if (rainfall >= 25 || (rainfall >= 5 && probability >= 60)) {
        return "moderate";
    } else {
        return "low";
    }

}
// Organize future weather data
async function loadWeatherForecast() {

    const daily = await getWeatherData();

    if (!daily) return;

    // Clear previous forecast data
    Object.keys(floodRisks).forEach(function(key) {
        delete floodRisks[key];
    });

    Object.keys(forecastDetails).forEach(function(key) {
        delete forecastDetails[key];
    });

    // Organize weather data by date
    daily.time.forEach(function(day, index) {

        const rainfall = daily.precipitation_sum[index];
        const probability = daily.precipitation_probability_max[index];

        if (rainfall === null) return;

        // Calculate rainfall risk
        const risk = calculateFloodRisk(rainfall, probability || 0);

        floodRisks[day] = risk;

        // Store additional weather information
        forecastDetails[day] = {
            rainfall: rainfall,
            probability: probability,
            rain: daily.rain_sum[index],
            showers: daily.showers_sum[index],
            weatherCode: daily.weather_code[index],
            temperature: daily.temperature_2m_max[index]
        };

    });

    // Refresh the calendar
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

        })
        .sort()
        .slice(0, 4);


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

        dateText.textContent = displayDate.toLocaleDateString("en-US", {
            month: "short",
            day: "numeric"
        });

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