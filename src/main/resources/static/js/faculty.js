document.addEventListener("DOMContentLoaded", () => {


    const facultyForm = document.getElementById("facultyForm");
    const facultyModal = document.getElementById("facultyModal");

    const openModal = document.getElementById("openModal");
    const closeModal = document.getElementById("closeModal");


    let facultyList = JSON.parse(localStorage.getItem("facultyList")) || [];



    // OPEN MODAL

    openModal.addEventListener("click",()=>{

        facultyModal.style.display="flex";

    });



    // CLOSE MODAL

    closeModal.addEventListener("click",()=>{

        facultyModal.style.display="none";

    });



    // SAVE FACULTY

    facultyForm.addEventListener("submit",(e)=>{

        e.preventDefault();



        let faculty={

            id:document.getElementById("facultyId").value,

            name:document.getElementById("facultyName").value,

            department:document.getElementById("department").value,

            designation:document.getElementById("designation").value,

            qualification:document.getElementById("qualification").value,

            experience:document.getElementById("experience").value,

            email:document.getElementById("email").value,

            phone:document.getElementById("phone").value,

            subjects:document.getElementById("subjects").value,

            classes:document.getElementById("classes").value,

            status:document.getElementById("status").value,

            address:document.getElementById("address").value

        };



        facultyList.push(faculty);



        localStorage.setItem(
            "facultyList",
            JSON.stringify(facultyList)
        );



        loadFaculty();



        updateDashboard();



        facultyForm.reset();



        facultyModal.style.display="none";



        alert("Faculty Added Successfully");


    });





    function loadFaculty(){


        const body =
        document.getElementById("facultyTableBody");


        body.innerHTML="";



        if(facultyList.length===0){


            body.innerHTML=`

            <tr>

            <td colspan="8" class="empty">

            No Faculty Added

            </td>

            </tr>

            `;


            return;

        }





        facultyList.forEach((faculty,index)=>{


            let row=document.createElement("tr");



            row.innerHTML=`

            <td>${faculty.id}</td>

            <td>${faculty.name}</td>

            <td>${faculty.department}</td>

            <td>${faculty.designation}</td>

            <td>${faculty.subjects}</td>

            <td>${faculty.phone}</td>

            <td>

            <span>

            ${faculty.status}

            </span>

            </td>

            <td>

            <button onclick="removeFaculty(${index})">

            <i class="fa-solid fa-trash"></i>

            </button>


            </td>

            `;



            body.appendChild(row);


        });


    }






    function updateDashboard(){


        document.getElementById("totalFaculty").innerText =
        facultyList.length;



        document.getElementById("activeFaculty").innerText =

        facultyList.filter(
            f=>f.status==="Active"
        ).length;




        let dept=[

            ...new Set(
                facultyList.map(
                    f=>f.department
                )
            )

        ];


        document.getElementById("departmentTotal").innerText =
        dept.length;




        document.getElementById("subjectCount").innerText =
        facultyList.length;



    }






    window.removeFaculty=function(index){


        facultyList.splice(index,1);



        localStorage.setItem(
            "facultyList",
            JSON.stringify(facultyList)
        );



        loadFaculty();

        updateDashboard();


    };




    loadFaculty();

    updateDashboard();



});