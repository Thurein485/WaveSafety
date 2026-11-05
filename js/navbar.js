const mobileHome = document.getElementById("mobile_home");
const mobileUpd = document.getElementById("mobile_updates");
const mobileMore = document.getElementById("mobile_more");
const mobileSolution = document.getElementById("mobile_solution");
const mobileFloodRisk = document.getElementById("mobile_flood_risk");
const mobileNavButton = document.querySelectorAll(".mobile-nav-item");
const activeMobileButton = document.querySelector(".mobile-bottom-nav .mobile-nav-item.active");
const activeMobileLabel = activeMobileButton?.querySelector(".active-label") || mobileHome;

const mobileLabels = [
    mobileHome,
    mobileUpd,
    mobileMore,
    mobileSolution,
    mobileFloodRisk
];

// Show the current page label by default
mobileLabels.forEach(function (label) {
    label.style.display = label === activeMobileLabel ? "block" : "none";
});

mobileNavButton.forEach(function (button) {
    button.addEventListener("mouseenter", function () {
        mobileLabels.forEach(function (label) {
            label.style.display = "none";
        });

        const label = button.querySelector(".active-label");

        if (label) {
            label.style.display = "block";
        }
    });

    button.addEventListener("mouseleave", function () {
        mobileLabels.forEach(function (label) {
            label.style.display = "none";
        });

        activeMobileLabel.style.display = "block";
    });
});

//  =========== Centering the profile in the mobile sidebar ===========
const centeringProfile = document.getElementById("mobile_account_dropdown")
centeringProfile.addEventListener("click", function () {
    centeringProfile.classList.remove("ms-5");
});

document.addEventListener("click", function (event) {

    if (!centeringProfile.contains(event.target)) {
        centeringProfile.classList.add("ms-5");
    }

});

// =================== Authentication ==============

const authLogin = document.querySelectorAll(".account_menu")
const authenticationButton = document.querySelectorAll(".authentication_button")
// Desktop and mobile username
const displayName = document.querySelectorAll(
    "#navbarUsername, #mobileNavbarUsername"
);

// Desktop and mobile navbar avatar
const navbarAvatar = document.querySelectorAll(
    "#navbarAvatar, #mobileNavbarAvatar"
);

// Desktop and mobile dropdown username
const dropdownUsername = document.querySelectorAll(
    "#dropdownUsername, #mobileDropdownUsername"
);

// Desktop and mobile dropdown email
const dropdownEmail = document.querySelectorAll(
    "#dropdownEmail, #mobileDropdownEmail"
);

// Desktop and mobile dropdown avatar
const dropdownAvatar = document.querySelectorAll(
    "#dropdownAvatar, #mobileDropdownAvatar"
);





authLogin.forEach(function (authLog) {
    authLog.style.display = "none";
});

// ==================== SIGN UP ====================

const signUpCloseBtn = document.getElementById("signup_close_btn")

// Get the sign-up form
const signupForm = document.getElementById("signupForm");

// Get all input fields
const signupName = document.getElementById("signupName");
const signupEmail = document.getElementById("signupEmail");
const signupPassword = document.getElementById("signupPassword");
const confirmPassword = document.getElementById("confirmPassword");

// Get the message container
const signupMessage = document.getElementById("signupMessage");


// Listen for form submission
signupForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // Get the values entered by the user
    const name = signupName.value.trim();
    const email = signupEmail.value.trim().toLowerCase();
    const password = signupPassword.value;
    const confirm = confirmPassword.value;


    // Check if the password has at least 8 characters
    if (password.length < 8) {

        signupMessage.textContent = "Password must be at least 8 characters.";
        signupMessage.style.color = "red";

    }

    // Check if both passwords match
    else if (password !== confirm) {

        signupMessage.textContent = "Passwords do not match!";
        signupMessage.style.color = "red";

    }

    else {

        // Get existing accounts from localStorage
        const accounts = JSON.parse(localStorage.getItem("accounts")) || [];


        // Check if the email is already registered
        const emailExists = accounts.some(function (account) {
            return account.email === email;
        });


        if (emailExists) {

            signupMessage.textContent = "This email is already registered!";
            signupMessage.style.color = "red";

        }

        else {

            // Create a new account
            const newAccount = {
                name: name,
                email: email,
                password: password
            };


            // Add the new account to the accounts array
            accounts.push(newAccount);


            // Save all accounts in localStorage
            localStorage.setItem("currentUser", JSON.stringify(newAccount));


            localStorage.setItem("accounts", JSON.stringify(accounts));


            // Display success message
            signupMessage.textContent = "Account created successfully!";
            signupMessage.style.color = "green";


            // Clear all input fields
            signupForm.reset();

            setTimeout(function () {

                signUpCloseBtn.click();

                update_authentication();

                window.location.reload();

            }, 1500);



        }

    }

});


// ==================== LOG IN ====================

const loginCloseBtn = document.getElementById("login_close_btn")

// Get the login form
const loginForm = document.getElementById("loginForm");

// Get input fields
const loginEmail = document.getElementById("loginEmail");
const loginPassword = document.getElementById("loginPassword");

// Get message container
const loginMessage = document.getElementById("loginMessage");


// Listen for form submission 

loginForm.addEventListener("submit", function (event) {

    // Prevent the page from refreshing
    event.preventDefault();


    // Get the values entered by the user
    const email = loginEmail.value.trim().toLowerCase();
    const password = loginPassword.value;


    // Get saved accounts from localStorage
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];


    // Find an account with the matching email and password
    const user = accounts.find(function (account) {
        return account.email === email && account.password === password;
    });


    // Check if an account was found
    if (user) {

        if (user) {

            // Display success message
            loginMessage.textContent = "Login successful! Welcome, " + user.name + "!";
            loginMessage.style.color = "green";

            // Clear the form
            loginForm.reset();

            // Add or switch the account in the switch account list
            handleNormalLogin(user);

        }
    }

    else {

        // Display error message
        loginMessage.textContent = "Incorrect email or password!";
        loginMessage.style.color = "red";

    }



});




// ========= log out =========
const logOutBtn = document.querySelectorAll(".account-logout");

logOutBtn.forEach(function (btn) {

    btn.addEventListener("click", function () {

        // Remove current user from localStorage
        localStorage.removeItem("currentUser");

        // Update authentication navigation
        update_authentication();
        window.location.reload();

    });

});


function update_authentication() {

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    saveFirstAccount();

    if (currentUser) {

        // Update desktop and mobile usernames
        displayName.forEach(function (name) {
            name.textContent = currentUser.name;
        });

        dropdownUsername.forEach(function (name) {
            name.textContent = currentUser.name;
        });

        // Update emails
        dropdownEmail.forEach(function (email) {
            email.textContent = currentUser.email;
        });

        // Update avatars
        navbarAvatar.forEach(function (avatar) {
            avatar.textContent = currentUser.name.charAt(0).toUpperCase();
        });

        dropdownAvatar.forEach(function (avatar) {
            avatar.textContent = currentUser.name.charAt(0).toUpperCase();
        });

        // Hide login and signup buttons
        authenticationButton.forEach(function (button) {
            button.style.display = "none";
        });

        // Show account menus
        authLogin.forEach(function (menu) {
            menu.style.display = "";
        });

    }

    else {

        // Show login and signup buttons
        authenticationButton.forEach(function (button) {
            button.style.display = "";
        });

        // Hide account menus
        authLogin.forEach(function (menu) {
            menu.style.display = "none";
        });

    }

}




// ==================== SWITCH ACCOUNT ====================

// Get the switch account elements
const switchAccountModal = document.getElementById("switch_account_modal");
const accListContainer = document.getElementById("acc_list_container");

// Get the switch login elements
const swLoginModal = document.getElementById("swLoginModal");
const swLoginForm = document.getElementById("swLoginForm");
const swLoginEmail = document.getElementById("swLoginEmail");
const swLoginPassword = document.getElementById("swLoginPassword");
const swLoginMessage = document.getElementById("swLoginMessage");
const swLoginCloseBtn = document.getElementById("sw_login_close_btn");

// ==================== SAVE FIRST ACCOUNT ====================

function saveFirstAccount() {

    // Get the current user
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Get saved switch accounts
    let swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    // Only save the first account if the list is empty
    if (currentUser && swAccounts.length === 0) {

        swAccounts.push(currentUser);

        localStorage.setItem("swAccList", JSON.stringify(swAccounts));

    }

}
// Display saved accounts
function displayAccounts() {

    // Clear the account list
    accListContainer.innerHTML = "";

    // Get the currently logged-in user
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Save the current account to the list


    // Get saved accounts
    const swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    // Display each account
    swAccounts.forEach(function (account) {

        // Create an account list item
        const listItem = document.createElement("li");

        // Create an account button
        const accountButton = document.createElement("button");

        accountButton.type = "button";
        accountButton.classList.add("list-group-item", "list-group-item-action");

        // Display account name and email
        accountButton.textContent = account.name + " (" + account.email + ")";

        // Check if this is the active account
        if (currentUser && account.email === currentUser.email) {

            accountButton.classList.add("active");
            accountButton.textContent += " - Active";

        }

        // Switch to the selected account
        accountButton.addEventListener("click", function () {

            localStorage.setItem("currentUser", JSON.stringify(account));

            window.location.reload();

        });

        listItem.appendChild(accountButton);
        accListContainer.appendChild(listItem);

    });

}


// Display accounts whenever the modal opens
switchAccountModal.addEventListener("show.bs.modal", displayAccounts);


// ==================== ADD ANOTHER ACCOUNT ====================

// Get replacement modal elements
const replaceAccountModal = document.getElementById("replaceAccountModal");
const replaceAccountSelect = document.getElementById("replaceAccountSelect");
const replaceAccountForm = document.getElementById("replaceAccountForm");
const replaceAccountMessage = document.getElementById("replaceAccountMessage");

// Get the normal login modal
const loginModal = document.getElementById("loginModal");

// Store the account waiting to be added or replaced
let pendingSwitchUser = null;

// ==================== HANDLE NORMAL LOGIN ====================

function handleNormalLogin(user) {

    let swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    const accountExists = swAccounts.some(function (account) {
        return account.email === user.email;
    });

    // Account already exists
    if (accountExists) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        setTimeout(function () {
            loginCloseBtn.click();
            window.location.reload();
        }, 1000);

        return;
    }

    // First account
    if (swAccounts.length === 0) {

        swAccounts.push(user);

        localStorage.setItem("swAccList", JSON.stringify(swAccounts));
        localStorage.setItem("currentUser", JSON.stringify(user));

        setTimeout(function () {
            loginCloseBtn.click();
            window.location.reload();
        }, 1000);

        return;
    }

    // A new account needs to be added or replace an existing one
    pendingSwitchUser = user;

    // Clear previous options
    replaceAccountSelect.innerHTML =
        '<option value="">Choose an account</option>';

    // Display saved accounts
    swAccounts.forEach(function (account) {

        const option = document.createElement("option");

        option.value = account.email;
        option.textContent = account.name + " (" + account.email + ")";

        replaceAccountSelect.appendChild(option);

    });

    replaceAccountMessage.textContent = "";

    // Close login modal and open replacement modal
    loginModal.addEventListener("hidden.bs.modal", function () {

        bootstrap.Modal.getOrCreateInstance(replaceAccountModal).show();

    }, { once: true });

    loginCloseBtn.click();

}

// Listen for login form submission
swLoginForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get the entered values
    const email = swLoginEmail.value.trim().toLowerCase();
    const password = swLoginPassword.value;

    // Get registered accounts
    const accounts = JSON.parse(localStorage.getItem("accounts")) || [];

    // Find the matching account
    const user = accounts.find(function (account) {
        return account.email === email && account.password === password;
    });

    // Check if the account exists
    if (!user) {

        swLoginMessage.textContent = "Incorrect email or password!";
        swLoginMessage.style.color = "red";

        return;
    }

    // Get saved switch accounts
    let swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    // Check if the account is already in the list
    const accountExists = swAccounts.some(function (account) {
        return account.email === user.email;
    });

    // If the account already exists, just switch to it
    if (accountExists) {

        localStorage.setItem("currentUser", JSON.stringify(user));

        swLoginMessage.textContent = "Account switched successfully!";
        swLoginMessage.style.color = "green";

        swLoginForm.reset();

        setTimeout(function () {
            swLoginCloseBtn.click();
            window.location.reload();
        }, 1000);

        return;
    }

    // Check whether the list has reached its limit
    if (swAccounts.length >= 3) {

        // Store the new account temporarily
        pendingSwitchUser = user;

        // Clear the previous options
        replaceAccountSelect.innerHTML =
            '<option value="">Choose an account</option>';

        // Add saved accounts to the selection
        swAccounts.forEach(function (account) {

            const option = document.createElement("option");

            option.value = account.email;
            option.textContent = account.name + " (" + account.email + ")";

            replaceAccountSelect.appendChild(option);

        });

        // Clear the previous message
        replaceAccountMessage.textContent = "";

        // Reset the login form
        swLoginForm.reset();

        // Open the replacement modal after the login modal closes
        swLoginModal.addEventListener("hidden.bs.modal", function () {

            bootstrap.Modal.getOrCreateInstance(replaceAccountModal).show();

        }, { once: true });

        // Close the login modal first
        swLoginCloseBtn.click();

        return;
    }

    // Add the new account if there is space
    swAccounts.push(user);

    // Save the updated switch account list
    localStorage.setItem("swAccList", JSON.stringify(swAccounts));

    // Make the new account active
    localStorage.setItem("currentUser", JSON.stringify(user));

    // Display success message
    swLoginMessage.textContent = "Account added successfully!";
    swLoginMessage.style.color = "green";

    // Clear the form
    swLoginForm.reset();

    setTimeout(function () {
        swLoginCloseBtn.click();
        window.location.reload();
    }, 1000);

});


// ==================== REPLACE SAVED ACCOUNT ====================

replaceAccountForm.addEventListener("submit", function (event) {

    event.preventDefault();

    // Get the selected account's email
    const replaceEmail = replaceAccountSelect.value;

    // Check whether an account was selected
    if (!replaceEmail || !pendingSwitchUser) {

        replaceAccountMessage.textContent = "Please select an account.";
        replaceAccountMessage.style.color = "red";

        return;
    }

    // Get saved switch accounts
    let swAccounts = JSON.parse(localStorage.getItem("swAccList")) || [];

    // Find the account that will be replaced
    const replaceIndex = swAccounts.findIndex(function (account) {
        return account.email === replaceEmail;
    });

    // Check whether the account exists
    if (replaceIndex === -1) {

        replaceAccountMessage.textContent = "Account not found. Please try again.";
        replaceAccountMessage.style.color = "red";

        return;
    }

    // Replace the selected account
    swAccounts[replaceIndex] = pendingSwitchUser;

    // Save the updated list
    localStorage.setItem("swAccList", JSON.stringify(swAccounts));

    // Make the new account active
    localStorage.setItem("currentUser", JSON.stringify(pendingSwitchUser));

    // Clear the temporary account
    pendingSwitchUser = null;

    // Reset the replacement form
    replaceAccountForm.reset();

    // Close the modal and refresh
    bootstrap.Modal.getOrCreateInstance(replaceAccountModal).hide();

    window.location.reload();

});

update_authentication();
