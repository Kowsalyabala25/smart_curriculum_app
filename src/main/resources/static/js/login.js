// ============================================
// SMART CURRICULUM ERP LOGIN
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    // Show / Hide Password

    const password = document.getElementById("password");
    const toggle = document.getElementById("togglePassword");

    if (toggle) {

        toggle.addEventListener("click", function () {

            if (password.type === "password") {

                password.type = "text";

                toggle.classList.remove("fa-eye");
                toggle.classList.add("fa-eye-slash");

            } else {

                password.type = "password";

                toggle.classList.remove("fa-eye-slash");
                toggle.classList.add("fa-eye");

            }

        });

    }

    // Login Form

    const form = document.getElementById("loginForm");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value.trim();
        const role = document.getElementById("role").value;
        const remember = document.getElementById("remember").checked;

        const message = document.getElementById("message");

        message.innerHTML = "";
        message.style.color = "#FACC15";

        if (username === "") {

            message.innerHTML = "Enter Username";
            return;

        }

        if (password === "") {

            message.innerHTML = "Enter Password";
            return;

        }

        if (role === "") {

            message.innerHTML = "Select Role";
            return;

        }

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let user = users.find(function (u) {

            return (

                u.username === username &&
                u.password === password &&
                u.role === role

            );

        });

        if (!user) {

            message.style.color = "#ff4d4d";
            message.innerHTML = "Invalid Username, Password or Role";

            return;

        }

        // Save Current User

        localStorage.setItem("currentUser", JSON.stringify(user));

        if (remember) {

            localStorage.setItem("rememberUser", username);

        } else {

            localStorage.removeItem("rememberUser");

        }

        message.style.color = "#00ff99";
        message.innerHTML = "Login Successful...";

        setTimeout(function () {

            switch (role) {

                case "admin":
                    window.location.href = "dashboard.html";
                    break;

                case "student":
                    window.location.href = "modules/student.html";
                    break;

                case "faculty":
                    window.location.href = "modules/faculty.html";
                    break;

                case "parent":
                    window.location.href = "modules/parent.html";
                    break;

                default:
                    window.location.href = "dashboard.html";

            }

        }, 1000);

    });

    // Remember Username

    const savedUser = localStorage.getItem("rememberUser");

    if (savedUser) {

        document.getElementById("username").value = savedUser;
        document.getElementById("remember").checked = true;

    }

});