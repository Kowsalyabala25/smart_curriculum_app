document.addEventListener("DOMContentLoaded",()=>{


// GET DATA FROM LOCAL STORAGE


let facultyList =
JSON.parse(localStorage.getItem("facultyList")) || [];



let studentList =
JSON.parse(localStorage.getItem("studentList")) || [];



let attendanceList =
JSON.parse(localStorage.getItem("attendanceList")) || [];



let activityList =
JSON.parse(localStorage.getItem("activityList")) || [];






// UPDATE SUMMARY CARDS


document.getElementById("facultyReport")
.innerText =
facultyList.length;



document.getElementById("studentReport")
.innerText =
studentList.length;



document.getElementById("activityReport")
.innerText =
activityList.length;






// ATTENDANCE PERCENTAGE


let attendancePercentage=0;


if(attendanceList.length>0){


let present =
attendanceList.filter(
a=>a.status==="Present"
).length;



attendancePercentage =
(present / attendanceList.length)*100;


}



document.getElementById(
"attendanceReport"
)
.innerText =
attendancePercentage.toFixed(1)+"%";









// ATTENDANCE CHART


let presentCount =
attendanceList.filter(
a=>a.status==="Present"
).length;



let absentCount =
attendanceList.filter(
a=>a.status==="Absent"
).length;



new Chart(

document.getElementById(
"attendanceChart"
),

{


type:"doughnut",


data:{


labels:[

"Present",

"Absent"

],



datasets:[{

data:[

presentCount,

absentCount

]


}]


},


options:{


responsive:true


}


}

);









// DEPARTMENT ANALYSIS


let departments={};




facultyList.forEach(f=>{


if(departments[f.department]){


departments[f.department]++;


}

else{


departments[f.department]=1;


}


});






new Chart(

document.getElementById(
"departmentChart"
),

{


type:"bar",



data:{


labels:Object.keys(departments),



datasets:[{


label:"Faculty Count",


data:Object.values(departments)


}]


},



options:{


responsive:true


}



}

);









// SUMMARY TABLE UPDATE


let table =
document.getElementById(
"reportTableBody"
);



table.innerHTML=`


<tr>

<td>Faculty</td>

<td>${facultyList.length}</td>

<td>Available</td>

</tr>



<tr>

<td>Students</td>

<td>${studentList.length}</td>

<td>Available</td>

</tr>



<tr>

<td>Attendance</td>

<td>${attendanceList.length}</td>

<td>Tracked</td>

</tr>




<tr>

<td>Activities</td>

<td>${activityList.length}</td>

<td>Available</td>

</tr>


`;









// EXPORT REPORT


document
.getElementById("exportReport")
.addEventListener("click",()=>{


let reportData = `

SMART ERP REPORT


Faculty Count:
${facultyList.length}


Student Count:
${studentList.length}


Attendance Percentage:
${attendancePercentage.toFixed(1)}%


Activities:
${activityList.length}


`;





let file =
new Blob(

[reportData],

{

type:"text/plain"

}

);




let link =
document.createElement("a");



link.href =
URL.createObjectURL(file);



link.download =
"SmartERP_Report.txt";



link.click();



});



});