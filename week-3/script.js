// Registration form validation
function validateRegister() {
    var user = document.getElementById("username").value;
    var pass = document.getElementById("password").value;
    var confirm = document.getElementById("confirm").value;

    if (user === "" || user.length < 5) {
        alert("Username must be at least 5 characters");
        return false;
    }

    if (pass === "" || pass.length < 8) {
        alert("Password must be at least 8 characters");
        return false;
    }

    if (pass !== confirm) {
        alert("Passwords do not match");
        return false;
    }

    alert("Registration Successful");
    return true;
}

// Forgot password validation
function validateForgot() {
    var email = document.getElementById("email").value;
    var validEmail = "user@bookstore.com"; // dummy email

    var pattern = /^[^ ]+@[^ ]+\.[a-z]{2,3}$/;

    if (!email.match(pattern)) {
        alert("Enter a valid email address");
        return false;
    }

    if (email !== validEmail) {
        alert("Email not associated with any account");
        return false;
    }

    alert("Password reset link sent");
    return true;
}

// Dynamic book loading
function loadBook(book) {
    var content = "";

    if (book === "html") {
        content = "<h3>Learn HTML</h3><p>Author: John Doe<br>Price: ₹299</p>";
    } else if (book === "js") {
        content = "<h3>JavaScript Basics</h3><p>Author: Jane Smith<br>Price: ₹399</p>";
    } else if (book === "python") {
        content = "<h3>Python for Beginners</h3><p>Author: Mark Wilson<br>Price: ₹499</p>";
    }

    parent.frames["content"].document.body.innerHTML = content;
}
