// ==============================
// Smart Curriculum ERP
// Students Module
// ==============================

let students = JSON.parse(localStorage.getItem("students")) || [];

const studentForm = document.getElementById("studentForm");
const studentTableBody = document.getElementById("studentTableBody");

const modal = document.getElementById("studentModal");
const openModal = document.getElementById("openModal");
const closeModal = document.getElementById("closeModal");

openModal.onclick = () => {

    modal.style.display = "flex";

};

closeModal.onclick = () => {

    modal.style.display = "none";

};

window.onclick = function(e){

    if(e.target === modal){

        modal.style.display = "none";

    }

};

// ==============================
// Save Student
// ==============================

studentForm.addEventListener("submit",function(e){

    e.preventDefault();

    const student={

        regNo:document.getElementById("regNo").value,

        name:document.getElementById("studentName").value,

        department:document.getElementById("department").value,

        year:document.getElementById("year").value,

        section:document.getElementById("section").value,

        gender:document.getElementById("gender").value,

        email:document.getElementById("email").value,

        phone:document.getElementById("phone").value,

        dob:document.getElementById("dob").value,

        bloodGroup:document.getElementById("bloodGroup").value,

        parentName:document.getElementById("parentName").value,

        parentPhone:document.getElementById("parentPhone").value,

        address:document.getElementById("address").value,

        attendance:document.getElementById("attendance").value,

        status:document.getElementById("status").value

    };

    students.push(student);

    localStorage.setItem("students",JSON.stringify(students));

    studentForm.reset();

    modal.style.display="none";

    loadStudents();

});
// ==============================
// Load Students
// ==============================

function loadStudents(){

    studentTableBody.innerHTML="";

    if(students.length===0){

        studentTableBody.innerHTML=`

        <tr>

        <td colspan="9" class="empty">

        No Students Available

        </td>

        </tr>

        `;

        updateDashboard();

        return;

    }

    students.forEach((student,index)=>{

        studentTableBody.innerHTML+=`

        <tr>

        <td>${student.regNo}</td>

        <td>${student.name}</td>

        <td>${student.department}</td>

        <td>${student.year}</td>

        <td>${student.section}</td>

        <td>${student.phone}</td>

        <td>${student.attendance}%</td>

        <td>

        <span class="status ${student.status==="Active"?"active":"inactive"}">

        ${student.status}

        </span>

        </td>

        <td>

        <div class="action-buttons">

        <button class="edit-btn" onclick="editStudent(${index})">

        <i class="fa-solid fa-pen"></i>

        </button>

        <button class="delete-btn" onclick="deleteStudent(${index})">

        <i class="fa-solid fa-trash"></i>

        </button>

        </div>

        </td>

        </tr>

        `;

    });

    updateDashboard();

}

// ==============================
// Dashboard Cards
// ==============================

function updateDashboard(){

    document.getElementById("totalStudents").innerText=students.length;

    let active=students.filter(s=>s.status==="Active").length;

    document.getElementById("activeStudents").innerText=active;

    let departments=[...new Set(students.map(s=>s.department))];

    document.getElementById("departmentCount").innerText=departments.length;

    let avg=0;

    if(students.length>0){

        let total=students.reduce((sum,s)=>sum+Number(s.attendance),0);

        avg=Math.round(total/students.length);

    }

    document.getElementById("averageAttendance").innerText=avg+"%";

}

// ==============================
// Initial Load
// ==============================

loadStudents();
// ==============================
// Delete Student
// ==============================

function deleteStudent(index){

    if(confirm("Are you sure you want to delete this student?")){

        students.splice(index,1);

        localStorage.setItem("students",JSON.stringify(students));

        loadStudents();

    }

}

// ==============================
// Edit Student
// ==============================

function editStudent(index){

    const student=students[index];

    document.getElementById("regNo").value=student.regNo;
    document.getElementById("studentName").value=student.name;
    document.getElementById("department").value=student.department;
    document.getElementById("year").value=student.year;
    document.getElementById("section").value=student.section;
    document.getElementById("gender").value=student.gender;
    document.getElementById("email").value=student.email;
    document.getElementById("phone").value=student.phone;
    document.getElementById("dob").value=student.dob;
    document.getElementById("bloodGroup").value=student.bloodGroup;
    document.getElementById("parentName").value=student.parentName;
    document.getElementById("parentPhone").value=student.parentPhone;
    document.getElementById("address").value=student.address;
    document.getElementById("attendance").value=student.attendance;
    document.getElementById("status").value=student.status;

    students.splice(index,1);

    localStorage.setItem("students",JSON.stringify(students));

    modal.style.display="flex";

}

// ==============================
// Live Search
// ==============================

document.getElementById("searchStudent").addEventListener("keyup",function(){

    const keyword=this.value.toLowerCase();

    const rows=document.querySelectorAll("#studentTableBody tr");

    rows.forEach(row=>{

        row.style.display=row.innerText.toLowerCase().includes(keyword)
        ? ""
        : "none";

    });

});

// ==============================
// Department Filter
// ==============================

document.getElementById("filterDepartment").addEventListener("change",filterStudents);
document.getElementById("filterYear").addEventListener("change",filterStudents);

function filterStudents(){

    const dept=document.getElementById("filterDepartment").value;
    const year=document.getElementById("filterYear").value;

    const rows=document.querySelectorAll("#studentTableBody tr");

    rows.forEach(row=>{

        const rowDept=row.cells[2]?.innerText;
        const rowYear=row.cells[3]?.innerText;

        const deptMatch=(dept==="") || (rowDept===dept);
        const yearMatch=(year==="") || (rowYear===year);

        row.style.display=(deptMatch && yearMatch) ? "" : "none";

    });

}

// ==============================
// Export CSV
// ==============================

document.getElementById("exportBtn").addEventListener("click",function(){

    if(students.length===0){

        alert("No students available.");

        return;

    }

    let csv="RegNo,Name,Department,Year,Section,Phone,Attendance,Status\n";

    students.forEach(s=>{

        csv+=`${s.regNo},${s.name},${s.department},${s.year},${s.section},${s.phone},${s.attendance},${s.status}\n`;

    });

    const blob=new Blob([csv],{type:"text/csv"});

    const url=URL.createObjectURL(blob);

    const a=document.createElement("a");

    a.href=url;

    a.download="students.csv";

    a.click();

    URL.revokeObjectURL(url);

});

// ==============================
// Sidebar Toggle
// ==============================

document.getElementById("menuBtn").addEventListener("click",function(){

    document.getElementById("sidebar").classList.toggle("show");

});

// ==============================
// Dashboard Sync
// ==============================

function syncDashboard(){

    localStorage.setItem("studentCount",students.length);

    localStorage.setItem("recentStudents",JSON.stringify(students.slice(-5)));

}

syncDashboard();

window.addEventListener("beforeunload",syncDashboard);