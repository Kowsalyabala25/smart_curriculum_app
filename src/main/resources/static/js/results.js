document.addEventListener("DOMContentLoaded",()=>{


const resultForm =
document.getElementById("resultForm");


const resultModal =
document.getElementById("resultModal");


const openModal =
document.getElementById("openModal");


const closeModal =
document.getElementById("closeModal");



let resultList =
JSON.parse(localStorage.getItem("resultList")) || [];






// OPEN MODAL

openModal.addEventListener("click",()=>{

resultModal.style.display="flex";

});






// CLOSE MODAL

closeModal.addEventListener("click",()=>{

resultModal.style.display="none";

});








// SAVE RESULT


resultForm.addEventListener("submit",(e)=>{


e.preventDefault();





let marks =
Number(document.getElementById("marks").value);



let totalMarks =
Number(document.getElementById("totalMarks").value);





let percentage =
(marks / totalMarks) * 100;






let grade="";



if(percentage>=90){

grade="A+";

}

else if(percentage>=80){

grade="A";

}

else if(percentage>=70){

grade="B";

}

else if(percentage>=60){

grade="C";

}

else if(percentage>=50){

grade="D";

}

else{

grade="F";

}






let status =

percentage>=50

?

"Pass"

:

"Fail";









let result={



rollNo:
document.getElementById("rollNo").value,



name:
document.getElementById("studentName").value,



department:
document.getElementById("department").value,



semester:
document.getElementById("semester").value,



subject:
document.getElementById("subject").value,



marks:marks,



totalMarks:totalMarks,



percentage:
percentage.toFixed(2),



grade:grade,



status:status,



examType:
document.getElementById("examType").value



};








resultList.push(result);





localStorage.setItem(

"resultList",

JSON.stringify(resultList)

);






loadResults();


updateDashboard();





resultForm.reset();


resultModal.style.display="none";



alert(
"Result Added Successfully"
);



});









// LOAD RESULTS TABLE


function loadResults(){



let body =
document.getElementById(
"resultTableBody"
);



body.innerHTML="";






if(resultList.length===0){


body.innerHTML=`

<tr>

<td colspan="10" class="empty">

No Results Added

</td>

</tr>

`;


return;

}







resultList.forEach((result,index)=>{



let row=document.createElement("tr");





row.innerHTML=`


<td>${result.rollNo}</td>


<td>${result.name}</td>


<td>${result.department}</td>


<td>${result.semester}</td>


<td>${result.subject}</td>


<td>${result.marks}/${result.totalMarks}</td>


<td>${result.percentage}%</td>


<td>${result.grade}</td>


<td>${result.status}</td>



<td>


<button onclick="deleteResult(${index})">


<i class="fa-solid fa-trash"></i>


</button>


</td>



`;





body.appendChild(row);



});




}









// DELETE RESULT


window.deleteResult=function(index){



resultList.splice(index,1);



localStorage.setItem(

"resultList",

JSON.stringify(resultList)

);



loadResults();


updateDashboard();



};









// UPDATE DASHBOARD


function updateDashboard(){



document.getElementById(
"totalResults"
).innerText =
resultList.length;







document.getElementById(
"passCount"
).innerText =

resultList.filter(

r=>r.status==="Pass"

).length;







document.getElementById(
"failCount"
).innerText =

resultList.filter(

r=>r.status==="Fail"

).length;








let average=0;



if(resultList.length>0){


average =

resultList.reduce(

(sum,r)=>

sum+Number(r.percentage),

0

)

/ resultList.length;


}





document.getElementById(
"averagePercentage"
).innerText =

average.toFixed(1)+"%";



}









// SEARCH RESULT


document
.getElementById("searchResult")
.addEventListener("input",(e)=>{


let value =
e.target.value.toLowerCase();



let rows =
document.querySelectorAll(
"#resultTableBody tr"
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
"#resultTableBody tr"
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








loadResults();


updateDashboard();



});