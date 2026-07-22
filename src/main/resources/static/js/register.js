document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");
    const message = document.getElementById("message");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const user = {
            name: document.getElementById("name").value.trim(),
            email: document.getElementById("email").value.trim(),
            phone: document.getElementById("phone").value.trim(),
            role: document.getElementById("role").value,
            username: document.getElementById("username").value.trim(),
            password: document.getElementById("password").value
        };

        const confirmPassword =
            document.getElementById("confirmPassword").value;

        if (user.name === "") {
            message.innerHTML = "Enter Full Name";
            return;
        }

        if (user.email === "") {
            message.innerHTML = "Enter Email";
            return;
        }

        if (user.phone === "") {
            message.innerHTML = "Enter Phone Number";
            return;
        }

        if (user.role === "") {
            message.innerHTML = "Select Role";
            return;
        }

        if (user.username === "") {
            message.innerHTML = "Enter Username";
            return;
        }

        if (user.password.length < 6) {
            message.innerHTML = "Password must contain at least 6 characters";
            return;
        }

        if (user.password !== confirmPassword) {
            message.innerHTML = "Passwords do not match";
            return;
        }

        fetch("/auth/register", {

            method: "POST",

            headers: {
                "Content-Type": "application/json"
            },

            body: JSON.stringify(user)

        })

        .then(response => response.json())

        .then(data => {

            if (data.status === "success") {

                message.style.color = "green";
                message.innerHTML = data.message;

                form.reset();

                setTimeout(() => {

                    window.location.href = "../login.html";

                }, 1000);

            } else {

                message.style.color = "red";
                message.innerHTML = data.message;

            }

        })

        .catch(error => {

            console.error(error);

            message.style.color = "red";
            message.innerHTML = "Server Error";

        });

    });

});