// Get the login form
const loginForm = document.getElementById("loginForm");

loginForm.addEventListener("submit", function (event) {
    // Stop the form from refreshing the page
    event.preventDefault();

    // Get input values
    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    // Check if both fields are filled
    if (email !== "" && password !== "") {
        alert("✅ Logged in successfully!");
    } else {
        alert("❌ Please fill in all fields.");
    }
});











