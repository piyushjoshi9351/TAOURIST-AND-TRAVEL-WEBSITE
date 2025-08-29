document.getElementById("registrationForm").addEventListener("submit", function(event) {
    event.preventDefault(); 
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirm-password").value;
    if (validatePassword(password, confirmPassword)) {
        document.getElementById("successMessage").style.display = "block";
        setTimeout(() => {
            document.getElementById("successMessage").style.display = "none";
            this.reset();
        }, 3000);
    }
});
function validatePassword(password, confirmPassword) {
    if (password !== confirmPassword) {
        alert("Passwords do not match!");
        return false;
    }
    const passwordRegex = /^(?=.*[A-Z])(?=.*\W)(?=.{8,})/;
    if (!passwordRegex.test(password)) {
        alert("Password must be at least 8 characters long, contain one uppercase letter, and one special character.");
        return false;
    }
    return true;
}
