// ==========================================
// Smart Curriculum Activity & Attendance App
// Dashboard.js - Part 1
// ==========================================

document.addEventListener("DOMContentLoaded", () => {

    // ==========================================
    // Sidebar
    // ==========================================

    const menuBtn = document.getElementById("menuBtn");
    const sidebar = document.getElementById("sidebar");
    const overlay = document.getElementById("overlay");

    if (menuBtn && sidebar && overlay) {

        menuBtn.addEventListener("click", () => {

            sidebar.classList.toggle("show");
            overlay.classList.toggle("show");

        });

        overlay.addEventListener("click", () => {

            sidebar.classList.remove("show");
            overlay.classList.remove("show");

        });

    }

    // ==========================================
    // Sidebar Navigation
    // ==========================================

    const menuItems = document.querySelectorAll(".sidebar ul li");

    menuItems.forEach(item => {

        item.addEventListener("click", function () {

            menuItems.forEach(i => i.classList.remove("active"));

            this.classList.add("active");

            // Close sidebar on mobile
            if (window.innerWidth <= 768) {
                sidebar.classList.remove("show");
                overlay.classList.remove("show");
            }

        });

    });

    // ==========================================
    // Profile Click
    // ==========================================

    const profile = document.querySelector(".profile");

    if (profile) {

        profile.addEventListener("click", () => {

            alert(
                "Admin Profile\n\n" +
                "• My Profile\n" +
                "• Settings\n" +
                "• Change Password\n" +
                "• Logout"
            );

        });

    }

    // ==========================================
    // Notification
    // ==========================================

    const bell = document.querySelector(".icon");

    if (bell) {

        bell.addEventListener("click", () => {

            alert("No new notifications.");

        });

    }

    // ==========================================
    // Dashboard Counter Animation
    // ==========================================

    animateCounter("studentCount", 150);
    animateCounter("facultyCount", 25);
    animateCounter("parentCount", 140);
    animateCounter("attendanceRate", 96, "%");

});

// ==========================================
// Counter Animation Function
// ==========================================

function animateCounter(id, target, suffix = "") {

    const element = document.getElementById(id);

    if (!element) return;

    let count = 0;

    const speed = Math.max(1, Math.ceil(target / 40));

    const timer = setInterval(() => {

        count += speed;

        if (count >= target) {

            count = target;

            clearInterval(timer);

        }

        element.innerHTML = count + suffix;

    }, 30);

}

// ==========================================
// Logout
// ==========================================

function logout() {

    if (confirm("Do you really want to logout?")) {

        localStorage.clear();

        window.location.href = "login.html";

    }

}
// ==========================================
// Charts
// ==========================================

window.addEventListener("load", () => {

    // Attendance Chart

    const attendanceCanvas = document.getElementById("attendanceChart");

    if (attendanceCanvas && typeof Chart !== "undefined") {

        new Chart(attendanceCanvas, {

            type: "line",

            data: {

                labels: ["Mon","Tue","Wed","Thu","Fri","Sat"],

                datasets: [{

                    label: "Attendance %",

                    data: [95,96,94,97,98,96],

                    borderColor: "#2563eb",

                    backgroundColor: "rgba(37,99,235,.15)",

                    fill: true,

                    tension: 0.4

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false

            }

        });

    }

    // Department Chart

    const departmentCanvas = document.getElementById("departmentChart");

    if (departmentCanvas && typeof Chart !== "undefined") {

        new Chart(departmentCanvas, {

            type: "doughnut",

            data: {

                labels: [

                    "CSE",

                    "IT",

                    "ECE",

                    "EEE",

                    "MECH"

                ],

                datasets: [{

                    data: [280,190,170,120,90]

                }]

            },

            options: {

                responsive: true,

                maintainAspectRatio: false

            }

        });

    }

});

// ==========================================
// Search
// ==========================================

const search = document.querySelector("input[type='text']");

if (search) {

    search.addEventListener("keyup", function () {

        console.log("Searching :", this.value);

    });

}

// ==========================================
// Welcome Message
// ==========================================

const hour = new Date().getHours();

const title = document.querySelector(".content h1");

if (title) {

    if (hour < 12)
        title.innerHTML = "☀️ Good Morning";

    else if (hour < 17)
        title.innerHTML = "🌤 Good Afternoon";

    else
        title.innerHTML = "🌙 Good Evening";

}