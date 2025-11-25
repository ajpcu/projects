document.getElementById("loginForm").addEventListener("submit", function(e) {
    e.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = document.getElementById("password").value.trim();

    if (email && password) {
        alert("Login Successful!");
        window.location.href = "dashboard.html";
    } else {
        alert("Please fill all fields.");
    }
});

// Forgot Password
document.getElementById("forgotLink").addEventListener("click", function (e) {
    e.preventDefault();

    const userEmail = prompt("Enter your registered email:");

    if (userEmail) {
        alert("A password reset link has been sent to: " + userEmail);
    }
});
