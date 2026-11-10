const currentUser = JSON.parse(localStorage.getItem("currentUser"));

document.getElementById("profileDisplayName").textContent = currentUser.name;

document.getElementById("profileDisplayEmail").textContent = currentUser.email;

document.getElementById("profileEmail").value = currentUser.email;


document.getElementById("profileName").value = currentUser.name;
const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("profileName");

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
    document.getElementById("profileDisplayName").textContent = name;
    document.getElementById("profileDisplayEmail").textContent = currentUser.email;

    alert("Profile updated successfully!");

});