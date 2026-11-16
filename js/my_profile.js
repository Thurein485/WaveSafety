const currentUser = JSON.parse(localStorage.getItem("currentUser"));

const profileDisplayName = document.getElementById("profileDisplayName");
const profileDisplayEmail = document.getElementById("profileDisplayEmail");
const profileCardEmail = document.getElementById("profileCardEmail");
const accountInfoEmail = document.getElementById("accountInfoEmail");
const profileEmailInput = document.getElementById("profileEmail");
const profileNameInput = document.getElementById("profileName");

function displayRegisteredEmail(email) {
    const registeredEmail = email || "No registered email";
    profileDisplayEmail.textContent = registeredEmail;
    profileCardEmail.textContent = registeredEmail;
    accountInfoEmail.textContent = registeredEmail;
}

if (currentUser) {
    profileDisplayName.textContent = currentUser.name || "WaveSafety Member";
    displayRegisteredEmail(currentUser.email);
    profileEmailInput.value = currentUser.email || "";
    profileNameInput.value = currentUser.name || "";
} else {
    displayRegisteredEmail("");
}

const profileForm = document.getElementById("profileForm");
const nameInput = profileNameInput;

profileForm.addEventListener("submit", function (event) {

    event.preventDefault();

    const name = nameInput.value.trim();

    if (!name) {
        alert("Please enter your name.");
        return;
    }

    // Get current user
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    if (!currentUser) {
        alert("Please log in first.");
        return;
    }


    // Update currentUser
    currentUser.name = name;

    localStorage.setItem("currentUser", JSON.stringify(currentUser));


    // Update accounts
    let accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    const accountIndex = accounts.findIndex(function (account) {
        return account.email === currentUser.email;
    });

    if (accountIndex !== -1) {

        accounts[accountIndex].name = name;

        localStorage.setItem("accounts", JSON.stringify(accounts));

    }


    // Update swAccList if account exists
    let swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    const swIndex = swAccounts.findIndex(function (account) {
        return account.email === currentUser.email;
    });

    if (swIndex !== -1) {

        swAccounts[swIndex].name = name;

        localStorage.setItem("swAccList", JSON.stringify(swAccounts));

    }

    // Update displayed information
    profileDisplayName.textContent = name;
    displayRegisteredEmail(currentUser.email);

    alert("Profile updated successfully!");

});
