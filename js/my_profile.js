// ==================== GET USER DATA ====================

function getSavedData(key) {
    try {
        return JSON.parse(localStorage.getItem(key)) || [];
    } catch (error) {
        return [];
    }
}

let currentUser = null;

try {
    currentUser = JSON.parse(localStorage.getItem("currentUser"));
} catch (error) {
    currentUser = null;
}


// ==================== CHECK LOGIN ====================

if (!currentUser) {

    alert("Please log in to access your profile.");

    window.location.href = "../index.html";

} else {

    // ==================== PROFILE ELEMENTS ====================

    const profileName = document.getElementById("profileName");
    const profileEmail = document.getElementById("profileEmail");

    const profileAvatar = document.getElementById("profileAvatar");
    const profileDisplayName = document.getElementById("profileDisplayName");
    const profileDisplayEmail = document.getElementById("profileDisplayEmail");

    const profileCardEmail = document.getElementById("profileCardEmail");
    const accountInfoEmail = document.getElementById("accountInfoEmail");

    const navbarAvatar = document.getElementById("navbarAvatar");
    const navbarUsername = document.getElementById("navbarUsername");

    const dropdownUsername = document.getElementById("dropdownUsername");
    const dropdownEmail = document.getElementById("dropdownEmail");

    const mobileProfileAvatar = document.getElementById("mobileProfileAvatar");
    const mobileProfileName = document.getElementById("mobileProfileName");
    const mobileProfileEmail = document.getElementById("mobileProfileEmail");

    const profileForm = document.getElementById("profileForm");
    const profileMessage = document.getElementById("profileMessage");

    const logoutButton = document.getElementById("logoutButton");
    const mobileLogoutButton = document.getElementById("mobileLogoutButton");


    // ==================== DISPLAY PROFILE ====================

    function displayProfile(user) {

        const initial = user.name.charAt(0).toUpperCase();

        // Form fields
        profileName.value = user.name;
        profileEmail.value = user.email;

        // Profile card
        profileAvatar.textContent = initial;
        profileDisplayName.textContent = user.name;
        profileDisplayEmail.textContent = user.email;

        profileCardEmail.textContent = user.email;
        accountInfoEmail.textContent = user.email;

        // Desktop navbar
        navbarAvatar.textContent = initial;
        navbarUsername.textContent = user.name;

        dropdownUsername.textContent = user.name;
        dropdownEmail.textContent = user.email;

        // Mobile sidebar
        mobileProfileAvatar.textContent = initial;
        mobileProfileName.textContent = user.name;
        mobileProfileEmail.textContent = user.email;

    }


    // Display current user information
    displayProfile(currentUser);


    // ==================== SAVE PROFILE CHANGES ====================

    profileForm.addEventListener("submit", function (event) {

        event.preventDefault();

        const newName = profileName.value.trim();
        const newEmail = profileEmail.value.trim().toLowerCase();

        // Check empty fields
        if (!newName || !newEmail) {

            showMessage("Please complete all fields.", "error");
            return;

        }

        // Check email format
        const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(newEmail)) {

            showMessage("Please enter a valid email address.", "error");
            return;

        }


        // Get saved accounts
        let accounts = getSavedData("accounts");

        // Check if the email belongs to another account
        const emailExists = accounts.some(function (account) {

            return account.email === newEmail &&
                account.email !== currentUser.email;

        });

        if (emailExists) {

            showMessage("This email is already registered to another account.", "error");
            return;

        }


        // Find the current account
        const accountIndex = accounts.findIndex(function (account) {

            return account.email === currentUser.email;

        });


        if (accountIndex === -1) {

            showMessage("Account not found. Please log in again.", "error");
            return;

        }


        // Update account information
        const updatedUser = {
            ...accounts[accountIndex],
            name: newName,
            email: newEmail
        };


        // Update accounts list
        accounts[accountIndex] = updatedUser;

        localStorage.setItem("accounts", JSON.stringify(accounts));


        // Update current user
        currentUser = updatedUser;

        localStorage.setItem("currentUser", JSON.stringify(currentUser));


        // Update switch account list
        let switchAccounts = getSavedData("swAccList");

        switchAccounts = switchAccounts.map(function (account) {

            if (account.email === profileForm.dataset.oldEmail ||
                account.email === updatedUser.email) {

                return updatedUser;

            }

            return account;

        });

        // Also update the matching account using the original email
        switchAccounts = switchAccounts.map(function (account) {

            if (account.email === currentUser.email) {
                return updatedUser;
            }

            return account;

        });

        // Save updated switch accounts
        localStorage.setItem("swAccList", JSON.stringify(switchAccounts));


        // Update the profile display
        displayProfile(currentUser);

        // Store the latest email for future changes
        profileForm.dataset.oldEmail = currentUser.email;

        showMessage("Your profile has been updated successfully!", "success");

    });


    // ==================== CANCEL CHANGES ====================

    profileForm.dataset.oldEmail = currentUser.email;

    document.getElementById("cancelChanges").addEventListener("click", function () {

        profileForm.reset();

        displayProfile(currentUser);

        showMessage("", "");

    });


    // ==================== PROFILE MESSAGE ====================

    function showMessage(message, type) {

        profileMessage.textContent = message;

        profileMessage.className = "profile-message";

        if (type) {
            profileMessage.classList.add(type);
        }

    }


    // ==================== LOG OUT ====================

    function logout() {

        localStorage.removeItem("currentUser");

        window.location.href = "../index.html";

    }

    logoutButton.addEventListener("click", logout);

    mobileLogoutButton.addEventListener("click", logout);

}