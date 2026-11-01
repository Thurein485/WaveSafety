const mobileHome = document.getElementById("mobile_home");
const mobileUpd = document.getElementById("mobile_updates");
const mobileMore = document.getElementById("mobile_more");
const mobileSolution = document.getElementById("mobile_solution");
const mobileFloodRisk = document.getElementById("mobile_flood_risk");
const mobileNavButton = document.querySelectorAll(".mobile-nav-item");

const mobileLabels = [
    mobileHome,
    mobileUpd,
    mobileMore,
    mobileSolution,
    mobileFloodRisk
];

// Show Home by default
mobileLabels.forEach(function (label) {
    label.style.display = label === mobileHome ? "block" : "none";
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

        mobileHome.style.display = "block";
    });
});

// =================== Authentication ==============
const bfNavLink = document.getElementById("bf_sign_in")
const afNavLink = document.getElementById("af_sign_in")
const authLogin = document.querySelectorAll(".account_menu")
const authenticationButton = document.querySelectorAll(".authentication_button")
const displayName = document.getElementById("navbarUsername");
const navbarAvatar = document.getElementById("navbarAvatar");
const dropdownUsername = document.getElementById("dropdownUsername");
const dropdownEmail = document.getElementById("dropdownEmail");
const dropdownAvatar = document.getElementById("dropdownAvatar");

afNavLink.style.display = "none";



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
                loginCloseBtn.click()
                authenticationButton.forEach(function (button) {
                    button.style.display = "none";
                })
                authLogin.forEach(function (authLog) {
                    authLog.style.display = "";
                });
                bfNavLink.style.display = "none";
                afNavLink.style.display = "";
                window.location.reload();
            }, 1500)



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

        // Save the logged-in user's information
        localStorage.setItem("currentUser", JSON.stringify(user));

        // Display success message
        loginMessage.textContent = "Login successful! Welcome, " + user.name + "!";
        loginMessage.style.color = "green";

        // Clear the form
        loginForm.reset();

        setTimeout(function () {
            loginCloseBtn.click()
            authenticationButton.forEach(function (button) {
                button.style.display = "none";
            })
            authLogin.forEach(function (authLog) {
                authLog.style.display = "";
            });
            bfNavLink.style.display = "none";
            afNavLink.style.display = "";
            window.location.reload();
        }, 1500)
        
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


// ============= Update authentication =============

// Update the navigation based on login status
function update_authentication() {

    // Get the currently logged-in user
    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    // Check if a user is logged in
    if (currentUser) {

        // Display the user's name
        displayName.textContent = currentUser.name;
        dropdownUsername.textContent = currentUser.name;

        // Display the user's email
        dropdownEmail.textContent = currentUser.email;

        // Display the first letter of the user's name
        navbarAvatar.textContent = currentUser.name.charAt(0).toUpperCase();
        dropdownAvatar.textContent = currentUser.name.charAt(0).toUpperCase();

        // Hide authentication buttons
        authenticationButton.forEach(function (button) {
            button.style.display = "none";
        });

        // Show account menu
        authLogin.forEach(function (authLog) {
            authLog.style.display = "";
        });

        bfNavLink.style.display = "none";
        afNavLink.style.display = "";

    }

    else {

        // Show authentication buttons
        authenticationButton.forEach(function (button) {
            button.style.display = "";
        });

        // Hide account menu
        authLogin.forEach(function (authLog) {
            authLog.style.display = "none";
        });

        bfNavLink.style.display = "";
        afNavLink.style.display = "none";

    }

}




update_authentication();


