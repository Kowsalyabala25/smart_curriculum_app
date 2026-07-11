// =============================================
// SMART CURRICULUM ERP
// REGISTER PAGE
// =============================================

document.addEventListener("DOMContentLoaded", function () {

    const form = document.getElementById("registerForm");
    const message = document.getElementById("message");

    form.addEventListener("submit", function (e) {

        e.preventDefault();

        const name = document.getElementById("name").value.trim();
        const email = document.getElementById("email").value.trim();
        const phone = document.getElementById("phone").value.trim();
        const role = document.getElementById("role").value;
        const username = document.getElementById("username").value.trim();
        const password = document.getElementById("password").value;
        const confirmPassword = document.getElementById("confirmPassword").value;
        const terms = document.getElementById("terms").checked;

        message.innerHTML = "";
        message.style.color = "red";

        // ===========================
        // Validation
        // ===========================

        if(name===""){

            message.innerHTML="Enter Full Name";
            return;

        }

        if(email===""){

            message.innerHTML="Enter Email";
            return;

        }

        if(phone===""){

            message.innerHTML="Enter Phone Number";
            return;

        }

        if(role===""){

            message.innerHTML="Select Role";
            return;

        }

        if(username===""){

            message.innerHTML="Enter Username";
            return;

        }

        if(password.length<6){

            message.innerHTML="Password must contain at least 6 characters";
            return;

        }

        if(password!==confirmPassword){

            message.innerHTML="Passwords do not match";
            return;

        }

        if(!terms){

            message.innerHTML="Accept Terms & Conditions";
            return;

        }

        // ===========================
        // Local Storage
        // ===========================

        let users = JSON.parse(localStorage.getItem("users")) || [];

        let exists = users.find(u=>u.username===username);

        if(exists){

            message.innerHTML="Username already exists";
            return;

        }

        const user={

            name:name,
            email:email,
            phone:phone,
            role:role,
            username:username,
            password:password

        };

        users.push(user);

        localStorage.setItem("users",JSON.stringify(users));
                message.style.color = "#22c55e";
        message.innerHTML = "Registration Successful...";

        form.reset();

        setTimeout(function () {

            window.location.href = "../login.html";

        }, 1200);

    });

    // ===========================
    // Google Button (Optional)
    // ===========================

    const googleBtn = document.querySelector(".google-btn");

    if (googleBtn) {

        googleBtn.addEventListener("click", function () {

            alert("Google Sign-In Coming Soon");

        });

    }

});