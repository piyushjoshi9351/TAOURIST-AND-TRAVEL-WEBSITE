// Function to check if the user is registered
function checkRegistration() {
    if (localStorage.getItem('registered') !== 'true') {
        // If not registered, redirect to the registration page
        window.location.href = 'registration.html';
    }
}

// Function to mark the user as registered
function registerUser(event) {
    event.preventDefault(); // Prevent form submission
    // Set the registered flag in localStorage
    localStorage.setItem('registered', 'true');
    // Redirect to the homepage or any other page after registration
    window.location.href = 'homepage.html'; // You can change this to any page you want the user to access after registration
}

// Check registration status on page load (except for the registration page itself)
window.onload = function() {
    if (window.location.pathname !== '/registration.html') {
        checkRegistration();
    }
};

// Add event listener for the registration form submission
const registrationForm = document.getElementById('registrationForm');
if (registrationForm) {
    registrationForm.addEventListener('submit', registerUser);
}
