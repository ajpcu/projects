document.getElementById("myForm").addEventListener("submit", function (e) {
    e.preventDefault();

    let name = document.getElementById("name").value.trim();
    let email = document.getElementById("email").value.trim();
    let pass = document.getElementById("password").value.trim();

    if (name.length < 3) {
        document.getElementById("msg").innerText = "Name must be at least 3 characters.";
        return;
    }

    if (!email.includes("@")) {
        document.getElementById("msg").innerText = "Enter a valid email.";
        return;
    }

    if (pass.length < 6) {
        document.getElementById("msg").innerText = "Password must be at least 6 characters.";
        return;
    }

    document.getElementById("msg").style.color = "green";
    document.getElementById("msg").innerText = "Form submitted successfully!";
});
