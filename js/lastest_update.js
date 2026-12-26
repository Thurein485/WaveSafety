
/* ==========================================
    HTML ELEMENTS
========================================== */

const regionSelect = document.getElementById("region");
const precipitationElement = document.getElementById("precipitation");
const updatedTimeElement = document.getElementById("updated_time");
const rainfall24H = document.getElementById("rainfall_24h");
const refreshButton = document.getElementById("refresh_data");
const floodRiskDisplay = document.getElementById("flood_risk_percentage");
const riskStatusNote = document.querySelector(".alert_explanation");

const rainfallThresholdElement = document.getElementById("rainfall_threshold");
const rainfallMeter = document.getElementById("rainfall_meter");
const rainfallMeterFill = document.getElementById("rainfall_meter_fill");
const rainfallMeterText = document.getElementById("rainfall_meter_text");


/* ==========================================
   REGION SETTINGS AND LOADING STATE
========================================== */

const centralRegions = ["sagaing", "magway"];


const rainfallDataForAllStatesAndRegion = {
    "ayeyarwady":{
        "rainfall_24h":0,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:43.442Z"
    },
    "yangon":{
        "rainfall_24h":0.8,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:43.702Z"
    },
    "rakhine":{
        "rainfall_24h":0,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:43.922Z"
    },
    "tanintharyi":{
        "rainfall_24h":0.30000000000000004,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:44.157Z"
    },
    "mandalay":{
        "rainfall_24h":3.8000000000000007,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:44.382Z"
    },
    "bago":{
        "rainfall_24h":0.4,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:44.606Z"
    },
    "sagaing":{
        "rainfall_24h":8.6,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:44.967Z"
    },
    "magway":{
        "rainfall_24h":0,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:45.363Z"
    },
    "kachin":{
        "rainfall_24h":0.1,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:45.641Z"
    },
    "kayah":{
        "rainfall_24h":1.4000000000000001,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:46.010Z"
    },
    "kayin":{
        "rainfall_24h":0.2,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:46.277Z"
    },
    "chin":{
        "rainfall_24h":8.7,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:46.511Z"
    },
    "mon":{
        "rainfall_24h":0.2,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:46.765Z"
    },
    "shan":{
        "rainfall_24h":4.8,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:47.000Z"
    },
    "naypyitaw":{
        "rainfall_24h":0,
        "current_rainfall":0,
        "saved_at":"2026-11-20T00:38:47.303Z"
    }
}
/* ==========================================
   GET RAINFALL DATA
========================================== */


function getRainfallData() {

    const selectedRegion = regionSelect.value;

    const rainfallData = rainfallDataForAllStatesAndRegion[selectedRegion];

    if (!rainfallData) {
        precipitationElement.textContent = "No data available";
        rainfall24H.textContent = "No data available";
        return;
    }

    const currentRainfall = rainfallData.current_rainfall;
    const totalRainfall = rainfallData.rainfall_24h;

    /* ==========================================
        DISPLAY TOTAL 24-HOUR RAINFALL
    ========================================== */

    rainfall24H.textContent = totalRainfall.toFixed(1) + " mm";


    /* ==========================================
        SET THE HEAVY-RAINFALL THRESHOLD
    ========================================== */

    let heavyRainfallThreshold;

    if (centralRegions.includes(selectedRegion)) {
        heavyRainfallThreshold = 1.50 * 25.4;
    } else {
        heavyRainfallThreshold = 3.00 * 25.4;
    }

    rainfallThresholdElement.textContent = (heavyRainfallThreshold / 25.4).toFixed(2) + " inches (" + heavyRainfallThreshold.toFixed(1) + " mm)";


    /* ==========================================
        CALCULATE THE RAINFALL PERCENTAGE
    ========================================== */

    const percentage = (totalRainfall / heavyRainfallThreshold) * 100;

    const meterPercentage = Math.max(0, Math.min(percentage, 100));

    rainfallMeterFill.style.width = meterPercentage + "%";

    rainfallMeter.setAttribute("aria-valuenow", meterPercentage.toFixed(0));

    rainfallMeterText.textContent =  percentage.toFixed(0) + "% of threshold";


    /* ==========================================
        UPDATE THE FLOOD-RISK STATUS DISPLAY
    ========================================== */

    const statusCard = document.querySelector(".alert_panel");
    const statusIcon = statusCard.querySelector(".alert_symbol i");

    if (totalRainfall >= heavyRainfallThreshold) {

        floodRiskDisplay.textContent = "Heavy-rainfall threshold reached";

        riskStatusNote.textContent = "The past 24-hour rainfall has reached or exceeded the regional threshold. Stay informed about official weather warnings.";

        statusCard.classList.remove("below-threshold");
        statusCard.classList.add("threshold-reached");

        statusIcon.className = "bi bi-exclamation-triangle-fill";

    } else {

        floodRiskDisplay.textContent = "Below heavy-rainfall threshold";

        riskStatusNote.textContent =
            "This indicator compares past 24-hour rainfall with the heavy-rainfall threshold for the selected region. Reaching the threshold does not necessarily mean flooding will occur.";

        statusCard.classList.remove("threshold-reached");
        statusCard.classList.add("below-threshold");

        statusIcon.className = "bi bi-shield-check";

    }


    /* ==========================================
        DISPLAY CURRENT PRECIPITATION AND TIME
    ========================================== */

    precipitationElement.textContent = currentRainfall + " mm";

    updatedTimeElement.textContent = new Date(rainfallData.saved_at).toLocaleString();

}





getRainfallData();

refreshButton.addEventListener("click", getRainfallData);

regionSelect.addEventListener("change", getRainfallData);


// Flood map
const myanmarMap = document.getElementById("myanmar_map");

const regionName = document.getElementById("region_name");
const regionRisk = document.getElementById("region_risk");
const regionRainfall = document.getElementById("region_rainfall");
const regionRainfallCurrent = document.getElementById("region_rainfall_current");


// Region codes from the SVG map
const region_codes = {
    "MM-01": "Sagaing",
    "MM-02": "Bago",
    "MM-03": "Magway",
    "MM-04": "Mandalay",
    "MM-05": "Tanintharyi",
    "MM-06": "Yangon",
    "MM-07": "Ayeyarwady",
    "MM-11": "Kachin",
    "MM-12": "Kayah",
    "MM-13": "Kayin",
    "MM-14": "Chin",
    "MM-15": "Mon",
    "MM-16": "Rakhine",
    "MM-17": "Shan",
    "MM-18": "Nay Pyi Taw"
};

const region_code_by_name = {
    sagaing: "MM-01",
    bago: "MM-02",
    mandalay: "MM-04",
    tanintharyi: "MM-05",
    yangon: "MM-06",
    ayeyarwady: "MM-07",
    kachin: "MM-11",
    kayah: "MM-12",
    kayin: "MM-13",
    chin: "MM-14",
    mon: "MM-15",
    rakhine: "MM-16",
    shan: "MM-17",
    naypyitaw: "MM-18",
    magway: "MM-03"
};


function getRainfallStage(rainfall) {

    if (rainfall < 10) {
        return "low";
    } else if (rainfall < 38) {
        return "moderate";
    } else if (rainfall < 76) {
        return "high";
    } else {
        return "very_high";
    }

}

// Load the local SVG map
fetch("image/myanmar.svg").then(response => response.text()).then(svg_text => {

    myanmarMap.innerHTML = svg_text;

    // Get the SVG regions
    for (const code in region_codes) {

        const region = myanmarMap.querySelector(`[id="${code}"]`);

        if (region === null) {
            continue;
        }

        // Click a region
        region.addEventListener("click", function () {

            regionName.textContent = region_codes[code];

            regionRisk.textContent = "Loading rainfall data...";
            regionRainfall.textContent = "";

            const regionKey = region_codes[code].toLowerCase().replaceAll(" ", "");

            const rainfallData = rainfallDataForAllStatesAndRegion[regionKey];

            if (rainfallData) {

                let rainfallStage = "";

                regionRainfall.textContent = "24-hour rainfall: " + rainfallData.rainfall_24h.toFixed(2) + " mm";

                regionRainfallCurrent.textContent = "Current rainfall: " + rainfallData.current_rainfall + " mm";

                if (rainfallData.rainfall_24h < 10) {
                    rainfallStage = "Low";

                } else if (rainfallData.rainfall_24h < 38) {
                    rainfallStage = "Moderate";

                } else if (rainfallData.rainfall_24h < 76) {
                    rainfallStage = "High";

                } else {
                    rainfallStage = "Very High";
                }

                regionRisk.textContent = "Rainfall stage: " + rainfallStage;

                region.classList.remove("low", "moderate", "high", "very_high");

                region.classList.add(rainfallStage.toLowerCase().replace(" ", "_"));

            } else {

                regionRisk.textContent = "Unable to load rainfall data.";
                regionRainfall.textContent = "";

            }

        });

        // Automatically load rainfall and colour the region
        const regionKey = region_codes[code].toLowerCase().replaceAll(" ", "");

        const rainfallData = rainfallDataForAllStatesAndRegion[regionKey];

        if (rainfallData) {

            const rainfallStage = getRainfallStage(rainfallData.rainfall_24h);

            region.classList.remove("low", "moderate", "high", "very_high");

            region.classList.add(rainfallStage);

        }

    }

});
 