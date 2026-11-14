
// Medicine cabinet animation

const medicineCabinet = document.getElementById("medicine_cabinet");

const cabinetToggle = document.getElementById("cabinet_toggle");

const medicineInventory = document.getElementById("medicine_inventory");
const medkitInstruction = document.getElementById("medkit_instruction");


cabinetToggle.addEventListener("click", function () {

    // Toggle cabinet opening
    medicineCabinet.classList.toggle("is-open");

    // Check whether cabinet is open
    const isOpen = medicineCabinet.classList.contains("is-open");

    // Update accessibility attributes
    cabinetToggle.setAttribute("aria-expanded", isOpen);
    cabinetToggle.setAttribute("aria-label", isOpen ? "Close first-aid kit" : "Open first-aid kit");

    medicineInventory.setAttribute("aria-hidden", !isOpen);
    medkitInstruction.textContent = isOpen
        ? "Press the white latch to close the kit"
        : "Press the white latch to open the kit";

});
