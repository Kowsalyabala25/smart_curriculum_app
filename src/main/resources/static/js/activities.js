document.addEventListener("DOMContentLoaded",()=>{


const activityForm =
document.getElementById("activityForm");


const activityModal =
document.getElementById("activityModal");


const openModal =
document.getElementById("openModal");


const closeModal =
document.getElementById("closeModal");



let activityList =
JSON.parse(localStorage.getItem("activityList")) || [];






// OPEN MODAL

openModal.addEventListener("click",()=>{

activityModal.style.display="flex";

});






// CLOSE MODAL

closeModal.addEventListener("click",()=>{

activityModal.style.display="none";

});







// SAVE ACTIVITY


activityForm.addEventListener("submit",(e)=>{


e.preventDefault();




let activity={


id:
document.getElementById("activityId").value,


name:
document.getElementById("activityName").value,


category:
document.getElementById("category").value,


date:
document.getElementById("activityDate").value,


venue:
document.getElementById("venue").value,


coordinator:
document.getElementById("coordinator").value,


participants:
Number(document.getElementById("participants").value),


certificate:
document.getElementById("certificate").value,


description:
document.getElementById("description").value



};






activityList.push(activity);



localStorage.setItem(

"activityList",

JSON.stringify(activityList)

);





loadActivities();


updateDashboard();




activityForm.reset();



activityModal.style.display="none";



alert(
"Activity Added Successfully"
);



});









// LOAD ACTIVITY TABLE


function loadActivities(){


let body =
document.getElementById(
"activityTableBody"
);



body.innerHTML="";





if(activityList.length===0){


body.innerHTML=`

<tr>

<td colspan="9" class="empty">

No Activities Added

</td>

</tr>

`;


return;


}






activityList.forEach((activity,index)=>{


let row=document.createElement("tr");



row.innerHTML=`


<td>${activity.id}</td>


<td>${activity.name}</td>


<td>${activity.category}</td>


<td>${activity.date}</td>


<td>${activity.venue}</td>


<td>${activity.coordinator}</td>


<td>${activity.participants}</td>


<td>${activity.certificate}</td>



<td>


<button onclick="deleteActivity(${index})">


<i class="fa-solid fa-trash"></i>


</button>


</td>


`;



body.appendChild(row);



});



}









// DELETE ACTIVITY


window.deleteActivity=function(index){


activityList.splice(index,1);



localStorage.setItem(

"activityList",

JSON.stringify(activityList)

);



loadActivities();


updateDashboard();



};









// UPDATE DASHBOARD


function updateDashboard(){



document.getElementById(
"totalActivities"
).innerText =
activityList.length;







document.getElementById(
"technicalCount"
).innerText =

activityList.filter(

a=>a.category==="Technical"

).length;








let participants =

activityList.reduce(

(total,a)=>

total+a.participants,

0

);



document.getElementById(
"studentParticipation"
).innerText =
participants;








document.getElementById(
"certificateCount"
).innerText =

activityList.filter(

a=>a.certificate==="Issued"

).length;



}









// SEARCH ACTIVITY


document
.getElementById("searchActivity")
.addEventListener("input",(e)=>{


let value =
e.target.value.toLowerCase();



let rows =
document.querySelectorAll(
"#activityTableBody tr"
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









// CATEGORY FILTER


document
.getElementById("filterCategory")
.addEventListener("change",(e)=>{


let value =
e.target.value;



let rows =
document.querySelectorAll(
"#activityTableBody tr"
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







loadActivities();


updateDashboard();



});