document.addEventListener("DOMContentLoaded", function(){


    const modal =
    document.getElementById("curriculumModal");


    const openBtn =
    document.getElementById("openCurriculumModal");


    const closeBtn =
    document.getElementById("closeCurriculumModal");


    const form =
    document.getElementById("curriculumForm");



    let curriculumList =
    JSON.parse(localStorage.getItem("curriculumList")) || [];




    // OPEN MODAL

    openBtn.onclick=function(){

        modal.style.display="flex";

    };





    // CLOSE MODAL

    closeBtn.onclick=function(){

        modal.style.display="none";

    };





    // SAVE SUBJECT

    form.addEventListener("submit",function(e){


        e.preventDefault();



        let subject={


            code:
            document.getElementById("subjectCode").value,


            name:
            document.getElementById("subjectName").value,


            department:
            document.getElementById("subjectDepartment").value,


            semester:
            document.getElementById("semester").value,


            faculty:
            document.getElementById("facultyName").value,


            credits:
            document.getElementById("credits").value,


            type:
            document.getElementById("subjectType").value,


            status:
            document.getElementById("subjectStatus").value


        };




        curriculumList.push(subject);



        localStorage.setItem(
            "curriculumList",
            JSON.stringify(curriculumList)
        );



        loadSubjects();


        updateCards();



        form.reset();



        modal.style.display="none";



        alert("Subject Added Successfully");



    });







    // DISPLAY TABLE


    function loadSubjects(){


        const table =
        document.getElementById("curriculumTableBody");



        table.innerHTML="";



        if(curriculumList.length===0){


            table.innerHTML=`

            <tr>

            <td colspan="8" class="empty">

            No Subjects Added

            </td>

            </tr>

            `;


            return;

        }




        curriculumList.forEach((subject,index)=>{


            let row=document.createElement("tr");



            row.innerHTML=`

            <td>${subject.code}</td>


            <td>${subject.name}</td>


            <td>${subject.department}</td>


            <td>${subject.semester}</td>


            <td>${subject.faculty}</td>


            <td>${subject.credits}</td>


            <td>${subject.status}</td>



            <td>


            <button onclick="deleteSubject(${index})">

            <i class="fa-solid fa-trash"></i>

            </button>


            </td>


            `;



            table.appendChild(row);



        });


    }







    // UPDATE CARDS


    function updateCards(){



        document.getElementById("totalSubjects")
        .innerText =
        curriculumList.length;





        document.getElementById("activeSubjects")
        .innerText =

        curriculumList.filter(

            s=>s.status==="Active"

        ).length;







        let departments =

        [

            ...new Set(

                curriculumList.map(

                    s=>s.department

                )

            )

        ];



        document.getElementById("departmentCount")
        .innerText =
        departments.length;







        let credits=0;



        curriculumList.forEach(s=>{


            credits += Number(s.credits);


        });



        document.getElementById("creditCount")
        .innerText =
        credits;



    }








    // DELETE SUBJECT


    window.deleteSubject=function(index){



        if(confirm("Delete this subject?")){


            curriculumList.splice(index,1);



            localStorage.setItem(

                "curriculumList",

                JSON.stringify(curriculumList)

            );



            loadSubjects();

            updateCards();


        }


    };








    // SEARCH


    document
    .getElementById("searchSubject")
    .addEventListener("keyup",function(){



        let value =
        this.value.toLowerCase();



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









    // DEPARTMENT FILTER


    document
    .getElementById("filterDepartment")
    .addEventListener("change",function(){



        let value=this.value;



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









    // EXPORT CSV


    document
    .getElementById("exportCurriculumBtn")
    .onclick=function(){



        let csv =

        "Code,Subject Name,Department,Semester,Faculty,Credits,Status\n";




        curriculumList.forEach(s=>{


            csv +=

            `${s.code},${s.name},${s.department},${s.semester},${s.faculty},${s.credits},${s.status}\n`;


        });





        let file =

        new Blob(

            [csv],

            {type:"text/csv"}

        );




        let link =
        document.createElement("a");



        link.href =
        URL.createObjectURL(file);



        link.download =
        "curriculum.csv";



        link.click();



    };






    loadSubjects();

    updateCards();



});