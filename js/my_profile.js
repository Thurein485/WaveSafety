const currentUser = JSON.parse(localStorage.getItem("currentUser"));

if (currentUser) {
    const userName = currentUser.name || "WaveSafety Member";
    const userEmail = currentUser.email || "—";

    document.getElementById("profileDisplayName").textContent = userName;
    document.getElementById("profileDisplayEmail").textContent = userEmail;
    document.getElementById("profileCardEmail").textContent = userEmail;
    document.getElementById("accountInfoEmail").textContent = userEmail;
    document.getElementById("profileEmail").value = userEmail === "—" ? "" : userEmail;
    document.getElementById("profileAvatar").textContent = userName.charAt(0).toUpperCase();
    document.getElementById("profileName").value = userName;
}
const profileForm = document.getElementById("profileForm");
const nameInput = document.getElementById("profileName");
const profileAvatar = document.getElementById("profileAvatar");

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
    document.getElementById("profileCardEmail").textContent = currentUser.email;
    document.getElementById("accountInfoEmail").textContent = currentUser.email;
    profileAvatar.textContent = name.charAt(0).toUpperCase();

    alert("Profile updated successfully!");

});
