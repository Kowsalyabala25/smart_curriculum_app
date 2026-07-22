document.addEventListener("DOMContentLoaded",()=>{


const video = document.getElementById("video");
const canvas = document.getElementById("canvas");

const startCamera =
document.getElementById("startCamera");

const captureFace =
document.getElementById("captureFace");

const markAttendance =
document.getElementById("markAttendance");


let registeredFaces =
JSON.parse(localStorage.getItem("registeredFaces")) || [];


let attendanceList =
JSON.parse(localStorage.getItem("attendanceList")) || [];




// LOAD FACE MODELS

async function loadModels(){

await faceapi.nets.tinyFaceDetector.loadFromUri(
"../models"
);


await faceapi.nets.faceLandmark68Net.loadFromUri(
"../models"
);


await faceapi.nets.faceRecognitionNet.loadFromUri(
"../models"
);


console.log("Face models loaded");

}


loadModels();






// START CAMERA


startCamera.addEventListener("click",async()=>{


try{


let stream =
await navigator.mediaDevices.getUserMedia({

video:true

});


video.srcObject=stream;


document.getElementById("recognitionStatus")
.innerHTML="Camera Started";


}

catch(error){


alert("Camera permission denied");


}


});







// REGISTER FACE


captureFace.addEventListener("click", async () => {

    

let studentId =
document.getElementById("studentId").value;


let studentName =
document.getElementById("studentName").value;



if(!studentId || !studentName){

alert("Enter student details");

return;

}



let detection =
await faceapi
.detectSingleFace(
video,
new faceapi.TinyFaceDetectorOptions()
)
.withFaceLandmarks()
.withFaceDescriptor();



if(!detection){


alert("Face not detected");

return;


}



let student={


id:studentId,

name:studentName,

department:
document.getElementById("studentDepartment").value,


descriptor:
Array.from(detection.descriptor)



};



registeredFaces.push(student);



localStorage.setItem(

"registeredFaces",

JSON.stringify(registeredFaces)

);



alert(
"Face Registered Successfully"
);



});








// VERIFY FACE AND MARK ATTENDANCE


markAttendance.addEventListener("click",async()=>{


let detection =
await faceapi
.detectSingleFace(
video,
new faceapi.TinyFaceDetectorOptions()
)
.withFaceLandmarks()
.withFaceDescriptor();



if(!detection){


alert("No face detected");


return;


}




let currentDescriptor =
detection.descriptor;



let matchStudent=null;



registeredFaces.forEach(student=>{


let distance =
faceapi.euclideanDistance(

currentDescriptor,

new Float32Array(student.descriptor)

);



if(distance < 0.6){

matchStudent=student;

}


});





if(matchStudent){



let today =
new Date()
.toLocaleDateString();



let record={


id:matchStudent.id,

name:matchStudent.name,

department:matchStudent.department,

date:today,

status:"Present",

time:
new Date()
.toLocaleTimeString()


};



attendanceList.push(record);



localStorage.setItem(

"attendanceList",

JSON.stringify(attendanceList)

);



alert(
matchStudent.name+
" Attendance Marked"
);



loadAttendance();



updateDashboard();



}

else{


alert(
"Face Not Recognized"
);


}



});









function loadAttendance(){


let body =
document.getElementById(
"attendanceTableBody"
);



body.innerHTML="";



if(attendanceList.length===0){


body.innerHTML=`

<tr>

<td colspan="7">

No Attendance Marked

</td>

</tr>

`;


return;


}



attendanceList.forEach(a=>{


let row=document.createElement("tr");


row.innerHTML=`

<td>${a.id}</td>

<td>${a.name}</td>

<td>${a.department}</td>

<td>III CSE A</td>

<td>${a.date}</td>

<td>${a.status}</td>

<td>${a.time}</td>

`;



body.appendChild(row);



});


}










function updateDashboard(){


document.getElementById(
"totalStudents"
).innerText =
registeredFaces.length;



document.getElementById(
"presentCount"
).innerText =
attendanceList.length;



document.getElementById(
"absentCount"
).innerText =
registeredFaces.length -
attendanceList.length;



let percentage=0;


if(registeredFaces.length>0){


percentage =
(
attendanceList.length /
registeredFaces.length
)*100;


}



document.getElementById(
"attendancePercentage"
).innerText =
percentage.toFixed(1)+"%";


}




loadAttendance();

updateDashboard();



});