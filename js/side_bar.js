// sidebar elements
const sidebar = document.getElementById("sidebar");
const sidebarToggle = document.getElementById("sidebar-toggle");
const closeSidebar = document.getElementById("close-sidebar");
const sidebarOverlay = document.getElementById("sidebar-overlay");


// open sidebar
sidebarToggle.addEventListener("click", function () {
    sidebar.classList.add("show");
    sidebarOverlay.classList.add("show");
});


// close sidebar using close button
closeSidebar.addEventListener("click", function () {
    sidebar.classList.remove("show");
    sidebarOverlay.classList.remove("show");
});


// close sidebar by clicking outside
sidebarOverlay.addEventListener("click", function () {
    sidebar.classList.remove("show");
    sidebarOverlay.classList.remove("show");
});


// highlight current page
const sidebarLinks = document.querySelectorAll(".sidebar-link");

sidebarLinks.forEach(function (link) {

    const linkPage = link.getAttribute("href");

    if (linkPage === currentPage) {
        link.classList.add("active");
    }

});