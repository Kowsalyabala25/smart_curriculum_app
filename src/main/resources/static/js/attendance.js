alert("JS WORKING");
document.addEventListener("DOMContentLoaded", function(){


    const modal = document.getElementById("attendanceModal");

    const openBtn = document.getElementById("openAttendanceModal");

    const closeBtn = document.getElementById("closeAttendanceModal");

    const form = document.getElementById("attendanceForm");


    let attendanceList =
    JSON.parse(localStorage.getItem("attendanceList")) || [];




    // ================= OPEN MODAL =================


    openBtn.onclick=function(){

        modal.style.display="flex";

    };




    // ================= CLOSE MODAL =================


    closeBtn.onclick=function(){

        modal.style.display="none";

    };





    // ================= SAVE ATTENDANCE =================


    form.addEventListener("submit",function(e){


        e.preventDefault();



        let attendance={


            rollNo:
            document.getElementById("rollNo").value,


            name:
            document.getElementById("studentName").value,


            department:
            document.getElementById("studentDepartment").value,


            date:
            document.getElementById("attendanceDate").value,


            status:
            document.getElementById("attendanceStatus").value


        };




        attendanceList.push(attendance);



        localStorage.setItem(
            "attendanceList",
            JSON.stringify(attendanceList)
        );



        loadAttendance();


        updateCards();



        form.reset();


        modal.style.display="none";



        alert("Attendance Saved Successfully");


    });






    // ================= DISPLAY TABLE =================


    function loadAttendance(){


        const tableBody =
        document.getElementById("attendanceTableBody");


        tableBody.innerHTML="";



        if(attendanceList.length===0){


            tableBody.innerHTML=`

            <tr>

            <td colspan="6" class="empty">

            No Attendance Added

            </td>

            </tr>

            `;


            return;

        }




        attendanceList.forEach((item,index)=>{


            let row=document.createElement("tr");



            row.innerHTML=`

            <td>${item.rollNo}</td>

            <td>${item.name}</td>

            <td>${item.department}</td>

            <td>${item.date}</td>


            <td>

            <span>

            ${item.status}

            </span>

            </td>


            <td>


            <button onclick="deleteAttendance(${index})">

            <i class="fa-solid fa-trash"></i>

            </button>


            </td>


            `;



            tableBody.appendChild(row);



        });



    }





    // ================= UPDATE CARDS =================


    function updateCards(){



        let total =
        attendanceList.length;



        let present =
        attendanceList.filter(
            a=>a.status==="Present"
        ).length;



        let absent =
        attendanceList.filter(
            a=>a.status==="Absent"
        ).length;



        let percentage=0;


        if(total>0){

            percentage =
            ((present/total)*100)
            .toFixed(1);

        }




        document.getElementById("totalStudents")
        .innerText=total;



        document.getElementById("presentCount")
        .innerText=present;



        document.getElementById("absentCount")
        .innerText=absent;



        document.getElementById("attendancePercentage")
        .innerText=
        percentage+"%";



    }





    // ================= DELETE =================


    window.deleteAttendance=function(index){



        if(confirm("Delete this attendance record?")){


            attendanceList.splice(index,1);



            localStorage.setItem(
                "attendanceList",
                JSON.stringify(attendanceList)
            );



            loadAttendance();

            updateCards();


        }


    };







    // ================= SEARCH =================


    document
    .getElementById("searchAttendance")
    .addEventListener("keyup",function(){


        let value=this.value.toLowerCase();



        let rows=document
        .querySelectorAll("#attendanceTableBody tr");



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







    // ================= FILTER STATUS =================


    document
    .getElementById("filterStatus")
    .addEventListener("change",function(){



        let value=this.value;



        let rows=document
        .querySelectorAll("#attendanceTableBody tr");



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







    // ================= EXPORT CSV =================


    document
    .getElementById("exportAttendanceBtn")
    .onclick=function(){


        let csv =
        "Roll No,Name,Department,Date,Status\n";



        attendanceList.forEach(a=>{


            csv +=
            `${a.rollNo},${a.name},${a.department},${a.date},${a.status}\n`;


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
        "attendance.csv";



        link.click();



    };






    loadAttendance();

    updateCards();



});