
// Medicine cabinet animation

const medicineCabinet = document.getElementById("medicine_cabinet");

const cabinetToggle = document.getElementById("cabinet_toggle");

const medicineInventory = document.getElementById("medicine_inventory");


cabinetToggle.addEventListener("click", function () {

    // Toggle cabinet opening
    medicineCabinet.classList.toggle("is-open");

    // Check whether cabinet is open
    const isOpen = medicineCabinet.classList.contains("is-open");

    // Update accessibility attributes
    cabinetToggle.setAttribute("aria-expanded", isOpen);

    medicineInventory.setAttribute("aria-hidden", !isOpen);

});
 