// =========================
// SMART CURRICULUM ERP
// app.js
// =========================

// ---------- Dropdown Menu ----------

document.querySelectorAll(".dropdown-title").forEach(menu => {

    menu.addEventListener("click", function () {

        this.parentElement.classList.toggle("open");

    });

});

// ---------- Load Modules ----------

function loadPage(page) {

    fetch("modules/" + page + ".html")

        .then(response => {

            if (!response.ok) {
                throw new Error("Page not found");
            }

            return response.text();

        })

        .then(html => {

            document.getElementById("content").innerHTML = html;

            if (page === "students") {

                loadStudents();

            }

        })

        .catch(error => {

            document.getElementById("content").innerHTML =
            "<h2 style='color:red;'>Module Not Available</h2>";

            console.log(error);

        });

}

// ---------- Dashboard ----------

function loadDashboard() {

    fetch("/students")

        .then(res => res.json())

        .then(data => {

            document.getElementById("studentCount").innerText = data.length;

            let present = 0;
            let absent = 0;

            let rows = "";

            data.forEach(student => {

                if (student.status === "Present")
                    present++;

                if (student.status === "Absent")
                    absent++;

                rows += `
                <tr>

                    <td>${student.rollNo}</td>

                    <td>${student.name}</td>

                    <td>${student.department}</td>

                    <td>${student.year}</td>

                    <td>${student.status}</td>

                </tr>
                `;

            });

            document.getElementById("presentCount").innerText = present;

            document.getElementById("absentCount").innerText = absent;

            let percent = 0;

            if (data.length > 0) {

                percent = ((present / data.length) * 100).toFixed(1);

            }

            document.getElementById("attendancePercent").innerText =
                percent + "%";

            document.getElementById("studentTable").innerHTML = rows;

        })

        .catch(error => console.log(error));

}

// ---------- Student Module ----------


function loadStudents(){

fetch("/students")

.then(r=>r.json())

.then(data=>{

let table=document.getElementById("studentsTable");

if(!table) return;

table.innerHTML="";

data.forEach(s=>{

table.innerHTML+=`

<tr>

<td>${s.rollNo}</td>

<td>${s.name}</td>

<td>${s.department}</td>

<td>${s.year}</td>

<td>${s.status}</td>

<td>

<button onclick="editStudent('${s.rollNo}')">
Edit
</button>

</td>

<td>

<button onclick="deleteStudent('${s.rollNo}')">
Delete
</button>

</td>

</tr>

`;

});

});

}
// ---------- Logout ----------

function logout() {

    localStorage.clear();

    window.location.href = "login.html";

}

// ---------- Load Dashboard Automatically ----------

window.onload = function () {

    loadDashboard();

};
function addStudent(){

    let student={

        rollNo:document.getElementById("rollNo").value,

        name:document.getElementById("name").value,

        department:document.getElementById("department").value,

        year:document.getElementById("year").value,

        status:document.getElementById("status").value

    };

    fetch("/students",{

        method:"POST",

        headers:{
            "Content-Type":"application/json"
        },

        body:JSON.stringify(student)

    })

    .then(res=>res.json())

    .then(data=>{

        alert("Student Added Successfully");

        loadStudents();

        loadDashboard();

        document.getElementById("rollNo").value="";
        document.getElementById("name").value="";
        document.getElementById("department").value="";
        document.getElementById("year").value="";

    });

}

function searchStudent(){

    let input=document.getElementById("searchStudent").value.toLowerCase();

    let table=document.getElementById("studentsTable");

    let rows=table.getElementsByTagName("tr");

    for(let i=0;i<rows.length;i++){

        let text=rows[i].innerText.toLowerCase();

        if(text.indexOf(input)>-1){

            rows[i].style.display="";

        }else{

            rows[i].style.display="none";

        }

    }

}
function deleteStudent(rollNo){

fetch("/students/"+rollNo,{

method:"DELETE"

})

.then(()=>{

loadStudents();

loadDashboard();

});

}

function editStudent(rollNo){

alert("Edit feature will be added in next step.\nSelected Student : "+rollNo);

}