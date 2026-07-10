document.addEventListener("DOMContentLoaded", function () {

    console.log("Faculty JS Loaded");


    const openBtn = document.getElementById("openModal");
    const closeBtn = document.getElementById("closeModal");
    const modal = document.getElementById("facultyModal");
    const form = document.getElementById("facultyForm");


    // Open button

    openBtn.onclick = function(){

        modal.style.display = "flex";

        console.log("Add button clicked");

    };



    // Close button

    closeBtn.onclick = function(){

        modal.style.display = "none";

    };




    // Save button

    form.onsubmit = function(e){

        e.preventDefault();


        alert("Faculty Saved Successfully");


        modal.style.display="none";


        form.reset();


    };


});