const backToTopButton = document.getElementById("backToTop");

if (backToTopButton) {
    const updateBackToTopVisibility = () => {
        backToTopButton.classList.toggle("show", window.scrollY > 400);
    };

    window.addEventListener("scroll", updateBackToTopVisibility, { passive: true });
    updateBackToTopVisibility();

    backToTopButton.addEventListener("click", () => {
        const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

        window.scrollTo({
            top: 0,
            behavior: reduceMotion ? "auto" : "smooth"
        });
    });
}
