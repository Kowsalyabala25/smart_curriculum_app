document.addEventListener("DOMContentLoaded",()=>{


const curriculumForm =
document.getElementById("curriculumForm");


const curriculumModal =
document.getElementById("curriculumModal");


const openModal =
document.getElementById("openModal");


const closeModal =
document.getElementById("closeModal");



let curriculumList =
JSON.parse(localStorage.getItem("curriculumList")) || [];




// OPEN MODAL

openModal.addEventListener("click",()=>{

curriculumModal.style.display="flex";

});




// CLOSE MODAL

closeModal.addEventListener("click",()=>{

curriculumModal.style.display="none";

});







// SAVE CURRICULUM


curriculumForm.addEventListener("submit",(e)=>{


e.preventDefault();



let subject={


code:
document.getElementById("subjectCode").value,


name:
document.getElementById("subjectName").value,


department:
document.getElementById("department").value,


semester:
document.getElementById("semester").value,


faculty:
document.getElementById("facultyName").value,


credits:
Number(document.getElementById("credits").value),


hours:
Number(document.getElementById("hours").value),


type:
document.getElementById("courseType").value,


description:
document.getElementById("description").value



};





curriculumList.push(subject);



localStorage.setItem(

"curriculumList",

JSON.stringify(curriculumList)

);





loadCurriculum();


updateDashboard();




curriculumForm.reset();



curriculumModal.style.display="none";



alert(
"Curriculum Added Successfully"
);



});









// LOAD TABLE


function loadCurriculum(){



let body =
document.getElementById(
"curriculumTableBody"
);



body.innerHTML="";




if(curriculumList.length===0){



body.innerHTML=`

<tr>

<td colspan="9" class="empty">

No Curriculum Added

</td>

</tr>

`;

return;


}





curriculumList.forEach((item,index)=>{



let row=document.createElement("tr");



row.innerHTML=`


<td>${item.code}</td>


<td>${item.name}</td>


<td>${item.department}</td>


<td>${item.semester}</td>


<td>${item.faculty}</td>


<td>${item.credits}</td>


<td>${item.hours}</td>


<td>${item.type}</td>



<td>


<button onclick="deleteCurriculum(${index})">


<i class="fa-solid fa-trash"></i>


</button>


</td>


`;



body.appendChild(row);



});



}









// DELETE CURRICULUM


window.deleteCurriculum=function(index){



curriculumList.splice(index,1);



localStorage.setItem(

"curriculumList",

JSON.stringify(curriculumList)

);



loadCurriculum();


updateDashboard();


};









// DASHBOARD UPDATE


function updateDashboard(){



document.getElementById(
"totalSubjects"
).innerText =
curriculumList.length;





let credits =
curriculumList.reduce(

(total,item)=>

total + item.credits,

0

);



document.getElementById(
"totalCredits"
).innerText =
credits;






let faculty = [

...new Set(

curriculumList.map(

item=>item.faculty

)

)

];



document.getElementById(
"totalFacultyAssigned"
).innerText =
faculty.length;







let dept=[

...new Set(

curriculumList.map(

item=>item.department

)

)

];



document.getElementById(
"totalDepartments"
).innerText =
dept.length;



}









// SEARCH SUBJECT


document
.getElementById("searchSubject")
.addEventListener("input",(e)=>{


let value =
e.target.value.toLowerCase();



let rows =
document.querySelectorAll(
"#curriculumTableBody tr"
);



rows.forEach(row=>{


row.style.display =
row.innerText
.toLowerCase()
.includes(value)

?

""

:

"none";


});



});








// FILTER DEPARTMENT


document
.getElementById("filterDepartment")
.addEventListener("change",(e)=>{


let value =
e.target.value;



let rows =
document.querySelectorAll(
"#curriculumTableBody tr"
);



rows.forEach(row=>{


if(value===""){

row.style.display="";

}

else{


row.style.display =
row.innerText.includes(value)

?

""

:

"none";


}



});


});







loadCurriculum();

updateDashboard();



});