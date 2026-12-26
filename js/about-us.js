// members part

const cards = document.querySelectorAll(".member-card");
const prevButton = document.querySelector(".prev-btn");
const nextButton = document.querySelector(".next-btn");

let currentIndex = 0;

function updateMembers() {

    cards.forEach((card, index) => {

        card.classList.remove("left", "center", "right", "hidden");

        if (index === currentIndex) {
            card.classList.add("center");
        } 
        else if (index === (currentIndex - 1 + cards.length) % cards.length) {
            card.classList.add("left");
        } 
        else if (index === (currentIndex + 1) % cards.length) {
            card.classList.add("right");
        } 
        else {
            card.classList.add("hidden");
        }

    });

}

// Click a card to move it to the centre
cards.forEach((card, index) => {

    card.addEventListener("click", () => {
        currentIndex = index;
        updateMembers();
    });

});

// Previous button
prevButton.addEventListener("click", () => {

    currentIndex = (currentIndex - 1 + cards.length) % cards.length;
    updateMembers();

});

// Next button
nextButton.addEventListener("click", () => {

    currentIndex = (currentIndex + 1) % cards.length;
    updateMembers();

});

// Initial display
updateMembers();

// review section

const reviewForm = document.getElementById("reviewForm");
const reviewsList = document.getElementById("reviewsList");
const reviewCount = document.getElementById("reviewCount");
const reviewSort = document.getElementById("reviewSort");
const reviewStatus = document.getElementById("reviewMessageStatus");

let reviews = JSON.parse(localStorage.getItem("waveSafetyReviews")) || [];

function saveReviews() {
    localStorage.setItem("waveSafetyReviews", JSON.stringify(reviews));
}

function renderReviews() {

    reviewsList.innerHTML = "";

    reviewCount.textContent =
        reviews.length + (reviews.length === 1 ? " review" : " reviews");

    if (reviews.length === 0) {

        reviewsList.innerHTML = `
            <div class="empty-reviews">
                <i class="bi bi-chat-square-heart"></i>
                <h4>No reviews yet</h4>
                <p>Be the first to share your experience!</p>
            </div>
        `;

        return;
    }

    let sortedReviews = [...reviews];

    if (reviewSort.value === "highest") {
        sortedReviews.sort((a, b) => b.rating - a.rating);
    }
    else if (reviewSort.value === "lowest") {
        sortedReviews.sort((a, b) => a.rating - b.rating);
    }
    else {
        sortedReviews.sort((a, b) => b.id - a.id);
    }

    sortedReviews.forEach((review) => {

        const reviewCard = document.createElement("div");
        reviewCard.className = "review-card";

        const top = document.createElement("div");
        top.className = "review-top";

        const person = document.createElement("div");
        person.className = "review-person";

        const avatar = document.createElement("div");
        avatar.className = "review-avatar";
        avatar.textContent = review.name.charAt(0).toUpperCase();

        const personInfo = document.createElement("div");

        const name = document.createElement("h5");
        name.textContent = review.name;

        const role = document.createElement("span");
        role.textContent = review.role || "Community member";

        personInfo.append(name, role);
        person.append(avatar, personInfo);

        const stars = document.createElement("div");
        stars.className = "review-stars";
        stars.textContent =
            "★".repeat(review.rating) + "☆".repeat(5 - review.rating);

        top.append(person, stars);

        const message = document.createElement("p");
        message.className = "review-text";
        message.textContent = review.message;

        reviewCard.append(top, message);
        reviewsList.appendChild(reviewCard);

    });

}


// Submit a review
reviewForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("reviewName").value.trim();
    const role = document.getElementById("reviewRole").value.trim();
    const rating = Number(document.getElementById("reviewRating").value);
    const message = document.getElementById("reviewMessage").value.trim();

    if (!name || !message) {
        reviewStatus.textContent = "Please complete all required fields.";
        return;
    }

    const newReview = {
        id: Date.now(),
        name: name,
        role: role,
        rating: rating,
        message: message
    };

    reviews.push(newReview);

    saveReviews();

    reviewForm.reset();
    reviewSort.value = "newest";

    renderReviews();

    reviewStatus.textContent = "Thank you! Your review has been saved.";

});


// Sort reviews
reviewSort.addEventListener("change", renderReviews);


// Display saved reviews
renderReviews();


// contact form section

const contactForm = document.getElementById("contactForm");
const contactStatus = document.getElementById("contactStatus");
const contactSuccessModal = bootstrap.Modal.getOrCreateInstance(
    document.getElementById("contactSuccessModal")
);

contactForm.addEventListener("submit", (event) => {

    event.preventDefault();

    const name = document.getElementById("contactName").value.trim();
    const email = document.getElementById("contactEmail").value.trim();
    const subject = document.getElementById("contactSubject").value.trim();
    const message = document.getElementById("contactMessage").value.trim();

    if (!name || !email || !subject || !message) {
        contactStatus.textContent = "Please complete all fields.";
        return;
    }

    contactStatus.textContent = "";
    contactSuccessModal.show();
    contactForm.reset();

});
